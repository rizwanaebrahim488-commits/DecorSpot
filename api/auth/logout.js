const { sendJson, setSessionCookie } = require('../_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { success: false, error: 'Method not allowed' });
  }
  setSessionCookie(res, req, '', 0);
  return sendJson(res, 200, { success: true });
};
