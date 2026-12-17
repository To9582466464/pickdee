const router = require('express').Router();
const { pool } = require('../../config/database');

const { xmlEscape } = require('./seo.utils');
function getSiteUrl(req) {
  const configured = process.env.SITE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return `${req.protocol}://${req.get('host')}`;
}
router.get('/robots.txt', (req, res) => {
  const base = getSiteUrl(req);
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /go/\nSitemap: ${base}/sitemap.xml\n`);
});
router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const base = getSiteUrl(req);
    const [products, articles] = await Promise.all([
      pool.query('SELECT slug, updated_at FROM products WHERE is_published=TRUE ORDER BY updated_at DESC'),
      pool.query("SELECT slug, COALESCE(updated_at,published_at) AS updated_at FROM articles WHERE status='published' AND published_at<=NOW() ORDER BY published_at DESC")
    ]);
    const urls = [{ loc: `${base}/`, changefreq: 'daily', priority: '1.0' },
      ...products.rows.map((row) => ({ loc: `${base}/product.html?slug=${encodeURIComponent(row.slug)}`, lastmod: row.updated_at, changefreq: 'weekly', priority: '0.8' })),
      ...articles.rows.map((row) => ({ loc: `${base}/article.html?slug=${encodeURIComponent(row.slug)}`, lastmod: row.updated_at, changefreq: 'monthly', priority: '0.7' }))];
    const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((item) => `<url><loc>${xmlEscape(item.loc)}</loc>${item.lastmod ? `<lastmod>${new Date(item.lastmod).toISOString()}</lastmod>` : ''}<changefreq>${item.changefreq}</changefreq><priority>${item.priority}</priority></url>`).join('')}</urlset>`;
    res.set('Cache-Control', 'public, max-age=300').type('application/xml').send(body);
  } catch (error) { next(error); }
});
module.exports = router;
