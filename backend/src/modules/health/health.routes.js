const express = require('express');
const router = express.Router();
const { pool } = require('../../config/database');

router.get('/', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      status: 'ok',
      service: 'pickdee-api',
      database: 'connected',
      timestamp: new Date().toISOString()
    });
  } catch (_error) {
    res.status(503).json({
      status: 'error',
      service: 'pickdee-api',
      database: 'unavailable',
      timestamp: new Date().toISOString()
    });
  }
});

module.exports = router;
