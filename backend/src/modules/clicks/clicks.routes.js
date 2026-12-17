'use strict';

const router = require('express').Router();
const { pool } = require('../../config/database');

// Public redirect endpoint: the slug identifies a published product, while
// the destination is read only from an active, administrator-managed link.
router.get('/:slug', async (req, res, next) => {
  try {
    const slug = typeof req.params.slug === 'string' ? req.params.slug.slice(0, 280) : '';
    const result = await pool.query(
      `SELECT p.id AS product_id, l.id AS affiliate_link_id, l.target_url
       FROM products p
       JOIN affiliate_links l ON l.product_id = p.id AND l.is_active = TRUE
       WHERE p.slug = $1 AND p.is_published = TRUE
       ORDER BY l.id ASC LIMIT 1`,
      [slug]
    );
    const link = result.rows[0];
    if (!link) return res.status(404).send('ไม่พบลิงก์สินค้านี้');
    let destination;
    try { destination = new URL(link.target_url); } catch { return res.status(404).send('ไม่พบลิงก์สินค้านี้'); }
    if (destination.protocol !== 'https:' || !destination.hostname || destination.username || destination.password) {
      return res.status(404).send('ไม่พบลิงก์สินค้านี้');
    }

    // Store only the referrer's origin (not its full path/query) and a bounded UA.
    let referrer = null;
    try {
      if (req.get('referer')) referrer = new URL(req.get('referer')).origin.slice(0, 500);
    } catch { /* Ignore malformed referrer values. */ }

    try {
      await pool.query(
        `INSERT INTO click_logs(product_id, affiliate_link_id, referrer, user_agent)
         VALUES ($1, $2, $3, $4)`,
        [link.product_id, link.affiliate_link_id, referrer, String(req.get('user-agent') || '').slice(0, 1000) || null]
      );
    } catch (logError) {
      // A temporary analytics write failure must not prevent the shopper leaving.
      console.error('Affiliate click could not be recorded:', logError.message);
    }

    res.set('Cache-Control', 'no-store');
    return res.redirect(302, destination.toString());
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
