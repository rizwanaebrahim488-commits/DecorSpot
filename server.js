const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.resolve(__dirname);
const AUTH_FILE = path.join(PUBLIC_DIR, '.admin-auth.json');
const SESSION_COOKIE = 'decorspot_admin_session';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const MAX_AUTH_ATTEMPTS = 10;
const AUTH_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32).toString('hex');
const loginAttempts = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp'
};

function securityHeaders(extra = {}) {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    ...extra
  };
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return { salt, hash };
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

function loadAuthConfig() {
  const envEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const envHashSpec = (process.env.ADMIN_PASSWORD_HASH || '').trim();
  const envPlain = process.env.ADMIN_PASSWORD || '';
  const envSecret = (process.env.SESSION_SECRET || '').trim();

  if (envEmail && envHashSpec && envHashSpec.includes(':')) {
    const [salt, passwordHash] = envHashSpec.split(':');
    return {
      source: 'env',
      email: envEmail,
      salt,
      passwordHash,
      sessionSecret: envSecret || EPHEMERAL_SESSION_SECRET
    };
  }

  if (envEmail && envPlain) {
    const { salt, hash } = hashPassword(envPlain, 'env-runtime-' + EPHEMERAL_SESSION_SECRET.slice(0, 16));
    return {
      source: 'env',
      email: envEmail,
      salt,
      passwordHash: hash,
      sessionSecret: envSecret || EPHEMERAL_SESSION_SECRET
    };
  }

  if (fs.existsSync(AUTH_FILE)) {
    try {
      const saved = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
      if (saved && saved.email && saved.salt && saved.passwordHash) {
        return {
          source: 'file',
          email: String(saved.email).trim().toLowerCase(),
          salt: saved.salt,
          passwordHash: saved.passwordHash,
          sessionSecret: saved.sessionSecret || envSecret || EPHEMERAL_SESSION_SECRET
        };
      }
    } catch (e) {
      console.error('Failed to read auth config:', e.message);
    }
  }

  return null;
}

function saveAuthFile(cfg) {
  fs.writeFileSync(AUTH_FILE, JSON.stringify({
    email: cfg.email,
    salt: cfg.salt,
    passwordHash: cfg.passwordHash,
    sessionSecret: cfg.sessionSecret,
    updatedAt: new Date().toISOString()
  }, null, 2), { encoding: 'utf8', mode: 0o600 });
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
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
  const cfg = loadAuthConfig();
  if (!cfg) return { authenticated: false, needsSetup: true, email: null };

  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE];
  if (!token || !token.includes('.')) {
    return { authenticated: false, needsSetup: false, email: null };
  }

  const [payloadB64, sigB64] = token.split('.');
  try {
    const expectedSig = crypto.createHmac('sha256', cfg.sessionSecret).update(payloadB64).digest('base64url');
    const a = Buffer.from(sigB64);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { authenticated: false, needsSetup: false, email: null };
    }
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!payload || !payload.exp || Date.now() > payload.exp || payload.email !== cfg.email) {
      return { authenticated: false, needsSetup: false, email: null };
    }
    return { authenticated: true, needsSetup: false, email: payload.email };
  } catch (e) {
    return { authenticated: false, needsSetup: false, email: null };
  }
}

function buildSessionCookieHeader(token, req, maxAgeSeconds) {
  const isHttps = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https';
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

function readJsonBody(req, maxBytes = 1024 * 1024) {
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

function sendJson(res, statusCode, data, extraHeaders = {}) {
  res.writeHead(statusCode, securityHeaders({
    'Content-Type': 'application/json; charset=UTF-8',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    ...extraHeaders
  }));
  res.end(JSON.stringify(data));
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) return false;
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

function isForbiddenStaticPath(reqPath) {
  const normalized = reqPath.replace(/\\/g, '/').toLowerCase();
  const segments = normalized.split('/').filter(Boolean);
  if (segments.some(seg => seg.startsWith('.'))) return true;
  const base = path.basename(normalized);
  const blockedFiles = new Set([
    'server.js',
    'optimize_photos.ps1',
    'readme.md',
    'package.json',
    'package-lock.json',
    'data.json'
  ]);
  if (blockedFiles.has(base)) return true;
  if (/\.(log|bak|backup|tmp|env|ps1|key|pem)$/i.test(base)) return true;
  return false;
}

const server = http.createServer(async (req, res) => {
  const reqPath = decodeURI((req.url || '/').split('?')[0]);

  // Reject cross-site preflight on protected endpoints
  if (req.method === 'OPTIONS') {
    res.writeHead(204, securityHeaders());
    return res.end();
  }

  // Authentication Endpoints
  if (reqPath === '/api/auth/status' && req.method === 'GET') {
    const sess = verifySession(req);
    return sendJson(res, 200, {
      authenticated: sess.authenticated,
      needsSetup: sess.needsSetup
    });
  }

  if (reqPath === '/api/auth/setup' && req.method === 'POST') {
    if (loadAuthConfig() !== null) {
      return sendJson(res, 403, { success: false, error: 'Admin account is already configured.' });
    }
    try {
      const { email, password } = await readJsonBody(req, 16 * 1024);
      const cleanEmail = String(email || '').trim().toLowerCase();
      const pwd = String(password || '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return sendJson(res, 400, { success: false, error: 'Please enter a valid admin email address.' });
      }
      if (pwd.length < 6) {
        return sendJson(res, 400, { success: false, error: 'Password must be at least 6 characters long.' });
      }
      const { salt, hash } = hashPassword(pwd);
      const sessionSecret = crypto.randomBytes(32).toString('hex');
      saveAuthFile({ email: cleanEmail, salt, passwordHash: hash, sessionSecret });
      const token = createSessionToken(cleanEmail, sessionSecret);
      return sendJson(res, 200, { success: true }, {
        'Set-Cookie': buildSessionCookieHeader(token, req, Math.floor(SESSION_TTL_MS / 1000))
      });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: 'Invalid setup request.' });
    }
  }

  if (reqPath === '/api/auth/login' && req.method === 'POST') {
    const clientIp = req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      return sendJson(res, 429, { success: false, error: 'Too many login attempts. Please wait 15 minutes and try again.' });
    }
    const cfg = loadAuthConfig();
    if (!cfg) {
      return sendJson(res, 400, { success: false, needsSetup: true, error: 'Admin setup required.' });
    }
    try {
      const { email, password } = await readJsonBody(req, 16 * 1024);
      const cleanEmail = String(email || '').trim().toLowerCase();
      const pwd = String(password || '');
      const emailOk = cleanEmail === cfg.email;
      const pwdOk = verifyPassword(pwd, cfg.salt, cfg.passwordHash);
      if (!emailOk || !pwdOk) {
        recordFailedAttempt(clientIp);
        return sendJson(res, 401, { success: false, error: 'Invalid email or password.' });
      }
      clearFailedAttempts(clientIp);
      const token = createSessionToken(cfg.email, cfg.sessionSecret);
      return sendJson(res, 200, { success: true }, {
        'Set-Cookie': buildSessionCookieHeader(token, req, Math.floor(SESSION_TTL_MS / 1000))
      });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: 'Invalid login payload.' });
    }
  }

  if (reqPath === '/api/auth/logout' && req.method === 'POST') {
    return sendJson(res, 200, { success: true }, {
      'Set-Cookie': buildSessionCookieHeader('', req, 0)
    });
  }

  if (reqPath === '/api/auth/change-password' && req.method === 'POST') {
    const sess = verifySession(req);
    if (!sess.authenticated) {
      return sendJson(res, 401, { success: false, error: 'Authentication required.' });
    }
    const cfg = loadAuthConfig();
    if (!cfg) {
      return sendJson(res, 400, { success: false, error: 'Admin account not configured.' });
    }
    if (cfg.source === 'env') {
      return sendJson(res, 400, { success: false, error: 'Credentials are managed via server environment variables.' });
    }
    try {
      const { currentPassword, newPassword } = await readJsonBody(req, 16 * 1024);
      const curr = String(currentPassword || '');
      const next = String(newPassword || '');
      if (!verifyPassword(curr, cfg.salt, cfg.passwordHash)) {
        return sendJson(res, 401, { success: false, error: 'Current password is incorrect.' });
      }
      if (next.length < 6) {
        return sendJson(res, 400, { success: false, error: 'New password must be at least 6 characters long.' });
      }
      const { salt, hash } = hashPassword(next);
      saveAuthFile({
        email: cfg.email,
        salt,
        passwordHash: hash,
        sessionSecret: cfg.sessionSecret
      });
      const token = createSessionToken(cfg.email, cfg.sessionSecret);
      return sendJson(res, 200, { success: true }, {
        'Set-Cookie': buildSessionCookieHeader(token, req, Math.floor(SESSION_TTL_MS / 1000))
      });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: 'Invalid request payload.' });
    }
  }

  // API endpoints for live data persistence across devices & browsers
  if (reqPath === '/api/data') {
    const dataFile = path.join(PUBLIC_DIR, 'data.json');
    if (req.method === 'GET') {
      if (fs.existsSync(dataFile)) {
        res.writeHead(200, securityHeaders({
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        }));
        return fs.createReadStream(dataFile).pipe(res);
      } else {
        return sendJson(res, 404, { error: 'data.json not found' });
      }
    } else if (req.method === 'POST') {
      const sess = verifySession(req);
      if (!sess.authenticated) {
        return sendJson(res, 401, { success: false, error: 'Unauthorized. Please sign in to save changes.' });
      }
      try {
        const parsed = await readJsonBody(req, 20 * 1024 * 1024);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return sendJson(res, 400, { success: false, error: 'Invalid data format' });
        }
        fs.writeFileSync(dataFile, JSON.stringify(parsed, null, 2), 'utf8');
        return sendJson(res, 200, { success: true, message: 'Saved to live server disk' });
      } catch (err) {
        const code = err.message === 'Payload too large' ? 413 : 400;
        return sendJson(res, code, { success: false, error: 'Invalid JSON payload' });
      }
    }
  }

  // Redirect clean paths to root .html files so browser base URL stays at root
  if (reqPath === '/services' || reqPath === '/services/') {
    res.writeHead(302, securityHeaders({ Location: '/services.html' }));
    return res.end();
  }
  if (reqPath === '/gallery' || reqPath === '/gallery/') {
    res.writeHead(302, securityHeaders({ Location: '/gallery.html' }));
    return res.end();
  }
  if (reqPath === '/packages' || reqPath === '/packages/') {
    res.writeHead(302, securityHeaders({ Location: '/packages.html' }));
    return res.end();
  }
  // Redirect legacy story, faq, and contact routes to home page sections
  if (reqPath === '/contact' || reqPath === '/contact/' || reqPath === '/contact.html') {
    res.writeHead(301, securityHeaders({ Location: '/#enquire' }));
    return res.end();
  }
  if (reqPath === '/story' || reqPath === '/story/' || reqPath === '/story.html') {
    res.writeHead(301, securityHeaders({ Location: '/#story' }));
    return res.end();
  }
  if (reqPath === '/faq' || reqPath === '/faq/' || reqPath === '/faq.html') {
    res.writeHead(301, securityHeaders({ Location: '/#faq' }));
    return res.end();
  }

  const effectivePath = (reqPath === '/' || reqPath === '') ? '/index.html' : reqPath;

  // Block sensitive internal files, dotfiles, scripts, and direct raw data access
  if (isForbiddenStaticPath(effectivePath)) {
    res.writeHead(403, securityHeaders({ 'Content-Type': 'text/plain; charset=UTF-8' }));
    return res.end('403 Forbidden');
  }

  let filePath = path.resolve(PUBLIC_DIR, effectivePath.replace(/^\/+/, ''));

  // Security: prevent directory traversal outside PUBLIC_DIR
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    res.writeHead(403, securityHeaders({ 'Content-Type': 'text/plain; charset=UTF-8' }));
    res.end('403 Forbidden');
    return;
  }

  // Fallback: If requesting an asset (CSS, JS, images, fonts) under a subpath like /services/style.css,
  // serve it from root directory (still respecting forbidden file checks)
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const baseName = path.basename(effectivePath);
    if (baseName && !isForbiddenStaticPath('/' + baseName)) {
      const rootAsset = path.join(PUBLIC_DIR, baseName);
      if (fs.existsSync(rootAsset) && fs.statSync(rootAsset).isFile()) {
        filePath = rootAsset;
      }
    }
  }

  // Check if matching .html file exists first (e.g. /services -> services.html)
  const cleanRoute = effectivePath.replace(/\/$/, '');
  const directHtml = cleanRoute !== '' ? path.resolve(PUBLIC_DIR, cleanRoute.replace(/^\/+/, '') + '.html') : null;
  if (directHtml && directHtml.startsWith(PUBLIC_DIR + path.sep) && fs.existsSync(directHtml) && fs.statSync(directHtml).isFile()) {
    filePath = directHtml;
  } else if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, securityHeaders({ 'Content-Type': 'text/html; charset=UTF-8' }));
      res.end('<h1>404 Not Found</h1><p><a href="/">Return to Home</a></p>');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, securityHeaders({
      'Content-Type': contentType,
      'Cache-Control': 'no-cache, no-store, must-revalidate'
    }));

    const readStream = fs.createReadStream(filePath);
    readStream.pipe(res);
  });
});

function getLocalIP() {
  const ifaces = require('os').networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const net of ifaces[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

const LOCAL_IP = getLocalIP();

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n==================================================================`);
  console.log(`🚀 DecorSpot 2.0 Server is RUNNING for PC & Mobile Testing!`);
  console.log(`💻 PC / Localhost:  http://localhost:${PORT}/`);
  console.log(`📱 Phone (Wi-Fi):   http://${LOCAL_IP}:${PORT}/`);
  console.log(`🔑 Admin on Phone:  http://${LOCAL_IP}:${PORT}/admin.html`);
  console.log(`==================================================================\n`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const nextPort = Number(PORT) + 1;
    console.warn(`Port ${PORT} in use, trying port ${nextPort}...`);
    server.listen(nextPort, '0.0.0.0');
  } else {
    console.error('Server error:', err);
  }
});
