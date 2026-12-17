const { pool } = require('../../config/database');

async function listProducts({ page = 1, limit = 12, category, sort = 'featured', q }) {
  const values = [];
  const where = ['p.is_published = TRUE'];
  if (category) { values.push(category); where.push(`c.slug = $${values.length}`); }
  if (q) { values.push(`%${q}%`); where.push(`(p.name ILIKE $${values.length} OR COALESCE(p.description, '') ILIKE $${values.length})`); }
  const order = ({ featured: 'p.is_featured DESC, p.sort_order ASC, p.created_at DESC', newest: 'p.created_at DESC', price_asc: 'p.price ASC NULLS LAST, p.created_at DESC', price_desc: 'p.price DESC NULLS LAST, p.created_at DESC' })[sort] || 'p.is_featured DESC, p.sort_order ASC, p.created_at DESC';
  const whereSql = where.join(' AND ');
  const count = await pool.query(`SELECT COUNT(*)::int AS total FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE ${whereSql}`, values);
  const offset = (page - 1) * limit;
  const rows = await pool.query(`SELECT p.id, p.name, p.slug, p.description, p.image_url, p.price, p.original_price, p.currency, p.is_featured, p.created_at, c.name AS category_name, c.slug AS category_slug FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE ${whereSql} ORDER BY ${order} LIMIT $${values.length + 1} OFFSET $${values.length + 2}`, [...values, limit, offset]);
  return { items: rows.rows, pagination: { page, limit, total: count.rows[0].total, pages: Math.ceil(count.rows[0].total / limit) } };
}
async function getProduct(slug) {
  const result = await pool.query(`SELECT p.id,p.name,p.slug,p.description,p.image_url,p.price,p.original_price,p.currency,p.is_featured,c.name AS category_name,c.slug AS category_slug,EXISTS(SELECT 1 FROM affiliate_links al WHERE al.product_id=p.id AND al.is_active=TRUE) AS has_affiliate_link FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE p.slug=$1 AND p.is_published=TRUE LIMIT 1`, [slug]);
  return result.rows[0] || null;
}
async function getAffiliateUrl(productId) {
  const result = await pool.query('SELECT target_url FROM affiliate_links WHERE product_id=$1 AND is_active=TRUE ORDER BY id ASC LIMIT 1', [productId]);
  return result.rows[0]?.target_url || null;
}
module.exports = { listProducts, getProduct, getAffiliateUrl };
