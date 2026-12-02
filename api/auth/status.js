const { sendJson, verifySession } = require('../_auth');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }
  const sess = verifySession(req);
  return sendJson(res, 200, {
    authenticated: sess.authenticated,
    needsSetup: false,
    needsEnvSetup: !!sess.needsEnvSetup,
    platform: 'vercel'
  });
};
