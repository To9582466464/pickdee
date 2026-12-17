const { createApp } = require('./app');
const { getEnv } = require('./config/env');
const { pool } = require('./config/database');

const env = getEnv();
const app = createApp();
const server = app.listen(env.port, () => {
  console.log(`PickDee API listening on port ${env.port}`);
});

async function shutdown(signal) {
  console.log(`${signal} received; shutting down`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
