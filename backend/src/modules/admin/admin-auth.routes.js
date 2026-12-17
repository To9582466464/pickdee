const router = require('express').Router();
const crypto = require('node:crypto');
const { pool } = require('../../config/database');
const auth = require('../../utils/admin-auth');
const { requireAdmin, sameOrigin } = require('../../middleware/admin-auth');
const loginLimiter = require('express-rate-limit')({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false, message: { error: 'LOGIN_RATE_LIMITED' } });
function verifyPassword(password, stored) {
  const [kind, salt, hash] = String(stored || '').split('$');
  if (kind !== 'scrypt' || !salt || !hash) return false;
  try {
    const actual = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hash, 'hex');
    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  } catch { return false; }
}
router.post('/login', sameOrigin, loginLimiter, async (req, res, next) => {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!email || !password || email.length > 255 || password.length > 200) return res.status(400).json({ error: 'INVALID_CREDENTIALS' });
    const result = await pool.query('SELECT id,email,password_hash,display_name,role,is_active FROM users WHERE email=$1 LIMIT 1', [email]);
    const user = result.rows[0];
    if (!user || !user.is_active || !verifyPassword(password, user.password_hash)) return res.status(401).json({ error: 'INVALID_CREDENTIALS' });
    const iat = Math.floor(Date.now() / 1000);
    const iatMs = Date.now();
    const token = auth.sign({ sub: String(user.id), iat, iatMs, exp: iat + 28800 });
    auth.setCookie(res, token);
    res.json({ user: { id: user.id, email: user.email, display_name: user.display_name, role: user.role } });
  } catch (error) { next(error); }
});
router.post('/logout', sameOrigin, (_req, res) => { auth.clearCookie(res); res.json({ ok: true }); });
router.get('/me', requireAdmin, (req, res) => res.json({ user: req.admin }));
module.exports = router;
