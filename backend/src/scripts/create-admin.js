const crypto = require('node:crypto');
const { pool } = require('../config/database');
async function main() {
  const email = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || '');
  const displayName = String(process.env.ADMIN_DISPLAY_NAME || 'PickDee Admin').trim();
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) throw new Error('Set a valid ADMIN_EMAIL environment variable.');
  if (password.length < 12 || password.length > 200) throw new Error('ADMIN_PASSWORD must be 12-200 characters.');
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  const passwordHash = `scrypt$${salt}$${hash}`;
  const result = await pool.query(`INSERT INTO users(email,password_hash,display_name,role,is_active) VALUES($1,$2,$3,'admin',TRUE) ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash,display_name=EXCLUDED.display_name,role='admin',is_active=TRUE,updated_at=NOW() RETURNING id,email`, [email,passwordHash,displayName]);
  console.log(`Admin account ready: ${result.rows[0].email} (id ${result.rows[0].id})`);
}
main().catch(e=>{console.error(`Admin creation failed: ${e.message}`);process.exitCode=1;}).finally(()=>pool.end());
