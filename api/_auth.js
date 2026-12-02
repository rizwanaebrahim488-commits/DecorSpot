const crypto = require('crypto');

const SESSION_COOKIE = 'decorspot_admin_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const MAX_AUTH_ATTEMPTS = 10;
const AUTH_WINDOW_MS = 15 * 60 * 1000;
const loginAttempts = new Map();

function securityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
}

function sendJson(res, statusCode, payload) {
  securityHeaders(res);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  res.end(JSON.stringify(payload));
}

function getAuthConfig() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const hashSpec = (process.env.ADMIN_PASSWORD_HASH || '').trim();
  const plainPwd = process.env.ADMIN_PASSWORD || '';
  const sessionSecret = (process.env.SESSION_SECRET || '').trim();

  if (!email || (!hashSpec && !plainPwd)) {
    return null;
  }

  // Derive a deterministic HMAC key if SESSION_SECRET wasn't explicitly set
  const derivedSecret = sessionSecret || crypto
    .createHash('sha256')
    .update(`decorspot-vercel:${email}:${hashSpec || plainPwd}`)
    .digest('hex');

  if (hashSpec && hashSpec.includes(':')) {
    const [salt, passwordHash] = hashSpec.split(':');
    return { mode: 'hash', email, salt, passwordHash, sessionSecret: derivedSecret };
  }

  const runtimeSalt = crypto.createHash('sha256').update(derivedSecret).digest('hex').slice(0, 32);
  const passwordHash = crypto.scryptSync(String(plainPwd), runtimeSalt, 64).toString('hex');
  return { mode: 'env-plain', email, salt: runtimeSalt, passwordHash, sessionSecret: derivedSecret };
}

function verifyPassword(password, salt, expectedHex) {
  if (!password || !salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(String(password), salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch (e) {
    return false;
  }
}

function parseCookies(req) {
  const header = (req.headers && req.headers.cookie) || '';
  const out = {};
  header.split(';').forEach(pair => {
    const idx = pair.indexOf('=');
    if (idx > 0) {
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      try {
        out[k] = decodeURIComponent(v);
      } catch (e) {
        out[k] = v;
      }
    }
  });
  return out;
}

function createSessionToken(email, secret) {
  const payload = Buffer.from(JSON.stringify({
    email,
    exp: Date.now() + SESSION_TTL_MS
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySession(req) {
  const cfg = getAuthConfig();
  if (!cfg) return { authenticated: false, needsEnvSetup: true, email: null };

  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE];
  if (!token || !token.includes('.')) {
    return { authenticated: false, needsEnvSetup: false, email: null };
  }

  const [payloadB64, sigB64] = token.split('.');
  try {
    const expectedSig = crypto.createHmac('sha256', cfg.sessionSecret).update(payloadB64).digest('base64url');
    const a = Buffer.from(sigB64);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { authenticated: false, needsEnvSetup: false, email: null };
    }
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!payload || !payload.exp || Date.now() > payload.exp || payload.email !== cfg.email) {
      return { authenticated: false, needsEnvSetup: false, email: null };
    }
    return { authenticated: true, needsEnvSetup: false, email: payload.email };
  } catch (e) {
    return { authenticated: false, needsEnvSetup: false, email: null };
  }
}

function setSessionCookie(res, req, token, maxAgeSeconds) {
  const proto = (req.headers && req.headers['x-forwarded-proto']) || '';
  const isHttps = proto === 'https' || (req.socket && req.socket.encrypted);
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (isHttps) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

async function readJsonBody(req, maxBytes = 1024 * 1024) {
  if (req.body !== undefined) {
    if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString('utf8') || '{}');
    if (typeof req.body === 'object' && req.body !== null) return req.body;
    if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  }
  return new Promise((resolve, reject) => {
    let body = '';
    let aborted = false;
    req.on('data', chunk => {
      if (aborted) return;
      body += chunk;
      if (body.length > maxBytes) {
        aborted = true;
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (aborted) return;
      try {
        resolve(JSON.parse(body || '{}'));
      } catch (e) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function getClientIp(req) {
  const fwd = req.headers && req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) return fwd.split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function isRateLimited(ip) {
  const entry = loginAttempts.get(ip);
  if (!entry || Date.now() > entry.resetAt) return false;
  return entry.count >= MAX_AUTH_ATTEMPTS;
}

function recordFailedAttempt(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + AUTH_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailedAttempts(ip) {
  loginAttempts.delete(ip);
}

module.exports = {
  SESSION_TTL_MS,
  sendJson,
  getAuthConfig,
  verifyPassword,
  createSessionToken,
  verifySession,
  setSessionCookie,
  readJsonBody,
  getClientIp,
  isRateLimited,
  recordFailedAttempt,
  clearFailedAttempts
};
