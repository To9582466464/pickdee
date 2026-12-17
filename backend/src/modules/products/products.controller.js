const service = require('./products.service');
function parseList(req, res, next) {
  try {
    const page = Number(req.query.page || 1), limit = Number(req.query.limit || 12);
    if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 48) return res.status(400).json({ error: 'INVALID_PAGINATION' });
    const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : undefined;
    const category = typeof req.query.category === 'string' ? req.query.category.trim().slice(0, 140) : undefined;
    const sort = typeof req.query.sort === 'string' ? req.query.sort : 'featured';
    req.listOptions = { page, limit, q, category, sort }; next();
  } catch (error) { next(error); }
}
async function list(req, res, next) { try { res.json(await service.listProducts(req.listOptions)); } catch (e) { next(e); } }
async function detail(req, res, next) { try { const item = await service.getProduct(req.params.slug); if (!item) return res.status(404).json({ error: 'PRODUCT_NOT_FOUND' }); res.json({ item }); } catch (e) { next(e); } }
module.exports = { parseList, list, detail };
