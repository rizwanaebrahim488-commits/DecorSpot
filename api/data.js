const { sendJson, verifySession, readJsonBody } = require('./_auth');

const DATA_KEY = 'decorspot_site_data';

function getKvConfig() {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/\/+$/, '');
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '').trim();
  if (!url || !token) return null;
  return { url, token };
}

module.exports = async (req, res) => {
  const kv = getKvConfig();

  if (req.method === 'GET') {
    if (!kv) {
      return sendJson(res, 404, { error: 'Cloud storage not configured; using built-in site defaults.' });
    }
    try {
      const resp = await fetch(`${kv.url}/get/${encodeURIComponent(DATA_KEY)}`, {
        headers: { Authorization: `Bearer ${kv.token}` }
      });
      if (!resp.ok) {
        return sendJson(res, 404, { error: 'No saved site data yet.' });
      }
      const data = await resp.json();
      if (!data || data.result === null || data.result === undefined) {
        return sendJson(res, 404, { error: 'No saved site data yet.' });
      }
      const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
      return sendJson(res, 200, parsed);
    } catch (err) {
      return sendJson(res, 500, { error: 'Failed to load site data.' });
    }
  }

  if (req.method === 'POST') {
    const sess = verifySession(req);
    if (!sess.authenticated) {
      return sendJson(res, 401, { success: false, error: 'Unauthorized. Please sign in to save changes.' });
    }
    if (!kv) {
      return sendJson(res, 503, {
        success: false,
        needsCloudStorage: true,
        error: 'Cloud database env vars (KV_REST_API_URL & KV_REST_API_TOKEN) are not set on Vercel yet.'
      });
    }
    try {
      const parsed = await readJsonBody(req, 4 * 1024 * 1024);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return sendJson(res, 400, { success: false, error: 'Invalid data format.' });
      }
      const resp = await fetch(`${kv.url}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${kv.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(['SET', DATA_KEY, JSON.stringify(parsed)])
      });
      if (!resp.ok) {
        return sendJson(res, 502, { success: false, error: 'Cloud database write failed.' });
      }
      return sendJson(res, 200, { success: true, message: 'Saved to Vercel cloud storage.' });
    } catch (err) {
      return sendJson(res, 400, { success: false, error: 'Invalid JSON payload.' });
    }
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
};
