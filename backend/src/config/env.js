const path = require('node:path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

function getEnv() {
  const port = Number.parseInt(process.env.PORT || '3000', 10);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }
  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    port,
    databaseUrl: process.env.DATABASE_URL || '',
    dbSsl: process.env.DB_SSL === 'true',
    trustProxy: process.env.TRUST_PROXY === 'true',
    adminSessionSecret: process.env.ADMIN_SESSION_SECRET || ''
  };
}
module.exports = { getEnv };
