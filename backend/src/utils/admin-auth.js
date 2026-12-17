const crypto = require('node:crypto');
const COOKIE = 'pickdee_admin';
function secret() {
  const value = process.env.ADMIN_SESSION_SECRET || '';
  if (value.length < 32) throw new Error('ADMIN_SESSION_SECRET must contain at least 32 characters');
  return value;
}
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret()).update(body).digest('base64url');
  return `${body}.${sig}`;
}
function verify(token) {
  if (!token || typeof token !== 'string' || token.length > 2048) return null;
  const [body, signature] = token.split('.');
  if (!body || !signature) return null;
  let expected;
  try { expected = crypto.createHmac('sha256', secret()).update(body).digest(); } catch { return null; }
  let actual;
  try { actual = Buffer.from(signature, 'base64url'); } catch { return null; }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!Number.isInteger(data.exp) || data.exp <= Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch { return null; }
}
function cookieOptions() {
  const secure = process.env.NODE_ENV === 'production';
  return `Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=28800${secure ? '; Secure' : ''}`;
}
function setCookie(res, token) { res.setHeader('Set-Cookie', `${COOKIE}=${token}; ${cookieOptions()}`); }
function clearCookie(res) { const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''; res.setHeader('Set-Cookie', `${COOKIE}=; Path=/api/admin; HttpOnly; SameSite=Strict; Max-Age=0${secure}`); }
function readCookie(req) {
  const raw = req.headers.cookie || '';
  const item = raw.split(';').map(v => v.trim()).find(v => v.startsWith(`${COOKIE}=`));
  return item ? decodeURIComponent(item.slice(COOKIE.length + 1)) : '';
}
module.exports = { sign, verify, setCookie, clearCookie, readCookie };
