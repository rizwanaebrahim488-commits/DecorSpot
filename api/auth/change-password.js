const { sendJson, verifySession } = require('../_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, error: 'Method not allowed' });
  }
  const sess = verifySession(req);
  if (!sess.authenticated) {
    return sendJson(res, 401, { success: false, error: 'Authentication required.' });
  }
  return sendJson(res, 400, {
    success: false,
    error: 'On Vercel, update ADMIN_PASSWORD in Vercel Dashboard -> Project Settings -> Environment Variables and redeploy.'
  });
};
