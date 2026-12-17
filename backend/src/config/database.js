const { Pool } = require('pg');
const { getEnv } = require('./env');

const env = getEnv();
const pool = new Pool({
  connectionString: env.databaseUrl || undefined,
  ssl: env.dbSsl ? { rejectUnauthorized: true } : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});
pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error.message);
});
module.exports = { pool };
