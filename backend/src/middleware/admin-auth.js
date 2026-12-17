const { pool } = require('../config/database');
const auth = require('../utils/admin-auth');
async function requireAdmin(req, res, next) {
  try {
    const payload = auth.verify(auth.readCookie(req));
    if (!payload) return res.status(401).json({ error: 'AUTH_REQUIRED' });
    const result = await pool.query('SELECT id,email,display_name,role,is_active,updated_at FROM users WHERE id=$1 LIMIT 1', [payload.sub]);
    const user = result.rows[0];
    if (!user || !user.is_active || new Date(user.updated_at).getTime() > (payload.iatMs || payload.iat * 1000) + 1000) {
      auth.clearCookie(res);
      return res.status(401).json({ error: 'SESSION_EXPIRED' });
    }
    req.admin = user;
    next();
  } catch (error) { next(error); }
}
function sameOrigin(req, res, next) {
  const origin = req.get('origin');
  if (origin) {
    try {
      const parsed = new URL(origin);
      if (parsed.host !== req.get('host')) return res.status(403).json({ error: 'ORIGIN_NOT_ALLOWED' });
    } catch { return res.status(403).json({ error: 'ORIGIN_NOT_ALLOWED' }); }
  }
  next();
}
module.exports = { requireAdmin, sameOrigin };
