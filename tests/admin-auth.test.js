const test = require('node:test');
const assert = require('node:assert/strict');
process.env.ADMIN_SESSION_SECRET = 'test_secret_for_pickdee_admin_auth_which_is_long_enough';
const auth = require('../backend/src/utils/admin-auth');
test('admin token verifies before expiry', () => {
  const now = Math.floor(Date.now() / 1000);
  const token = auth.sign({ sub: '7', iat: now, exp: now + 60 });
  assert.equal(auth.verify(token).sub, '7');
});
test('admin token rejects tampering and malformed input', () => {
  const now = Math.floor(Date.now() / 1000);
  const token = auth.sign({ sub: '7', iat: now, exp: now + 60 });
  assert.equal(auth.verify(`${token}x`), null);
  assert.equal(auth.verify('not-a-token'), null);
  assert.equal(auth.verify(''), null);
});
test('admin token rejects expired payload', () => {
  const token = auth.sign({ sub: '7', iat: 1, exp: 1 });
  assert.equal(auth.verify(token), null);
});
