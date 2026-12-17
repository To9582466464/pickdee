const fs = require('node:fs');
const path = require('node:path');
const { pool } = require('../config/database');

async function migrate() {
  const dir = path.join(__dirname, 'migrations');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
  const client = await pool.connect();
  try {
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      id BIGSERIAL PRIMARY KEY,
      filename TEXT NOT NULL UNIQUE,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`);
    for (const filename of files) {
      const already = await client.query(
        'SELECT 1 FROM schema_migrations WHERE filename = $1', [filename]
      );
      if (already.rowCount) continue;
      const sql = fs.readFileSync(path.join(dir, filename), 'utf8');
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query(
          'INSERT INTO schema_migrations (filename) VALUES ($1)', [filename]
        );
        await client.query('COMMIT');
        console.log(`Applied migration: ${filename}`);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }
  } finally {
    client.release();
    await pool.end();
  }
}
migrate().catch((error) => {
  console.error('Migration failed:', error.message);
  process.exitCode = 1;
});
