const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../backend/src/app');

test('root serves the PickDee frontend', async (t) => {
  const app = createApp(); const server = app.listen(0); t.after(() => server.close());
  const response = await fetch(`http://127.0.0.1:${server.address().port}/`);
  assert.equal(response.status, 200); assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(await response.text(), /PickDee/);
});
test('API identity endpoint returns service metadata', async (t) => {
  const app = createApp(); const server = app.listen(0); t.after(() => server.close());
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api`);
  assert.equal(response.status, 200); assert.deepEqual(await response.json(), { name: 'PickDee API', version: '1.0.0' });
});
test('unknown route returns JSON 404', async (t) => {
  const app = createApp(); const server = app.listen(0); t.after(() => server.close());
  const response = await fetch(`http://127.0.0.1:${server.address().port}/not-a-route`);
  assert.equal(response.status, 404); assert.deepEqual(await response.json(), { error: 'NOT_FOUND' });
});
