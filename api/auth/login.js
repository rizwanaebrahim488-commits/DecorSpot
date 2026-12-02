const {
  SESSION_TTL_MS,
  sendJson,
  getAuthConfig,
  verifyPassword,
  createSessionToken,
  setSessionCookie,
  readJsonBody,
  getClientIp,
  isRateLimited,
  recordFailedAttempt,
  clearFailedAttempts
} = require('../_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, error: 'Method not allowed' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return sendJson(res, 429, {
      success: false,
      error: 'Too many login attempts. Please wait 15 minutes and try again.'
    });
  }

  const cfg = getAuthConfig();
  if (!cfg) {
    return sendJson(res, 503, {
      success: false,
      needsEnvSetup: true,
      error: 'Admin credentials are not configured in Vercel Environment Variables (ADMIN_EMAIL & ADMIN_PASSWORD).'
    });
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
    setSessionCookie(res, req, token, Math.floor(SESSION_TTL_MS / 1000));
    return sendJson(res, 200, { success: true });
  } catch (err) {
    return sendJson(res, 400, { success: false, error: 'Invalid login payload.' });
  }
};
