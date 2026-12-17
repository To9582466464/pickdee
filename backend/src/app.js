const path = require('node:path');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { getEnv } = require('./config/env');
const healthRoutes = require('./modules/health/health.routes');
const productRoutes = require('./modules/products/products.routes');
const categoryRoutes = require('./modules/categories/categories.routes');
const articleRoutes = require('./modules/articles/articles.routes');
const searchRoutes = require('./modules/search/search.routes');
const adminAuthRoutes = require('./modules/admin/admin-auth.routes');
const adminRoutes = require('./modules/admin/admin.routes');
const clickRoutes = require('./modules/clicks/clicks.routes');
const seoRoutes = require('./modules/seo/seo.routes');

function createApp() {
  const app = express();
  const env = getEnv();
  app.disable('x-powered-by');
  if (env.trustProxy) app.set('trust proxy', 1);
  app.use(helmet({ contentSecurityPolicy: { directives: { ...helmet.contentSecurityPolicy.getDefaultDirectives(), "img-src": ["'self'", 'data:', 'https:'] } } }));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));
  app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false }));
  app.get('/api', (_req, res) => res.json({ name: 'PickDee API', version: '1.0.0' }));
  app.use('/', seoRoutes);
  app.use('/api/health', healthRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/categories', categoryRoutes);
  app.use('/api/articles', articleRoutes);
  app.use('/api/search', searchRoutes);
  app.use('/go', clickRoutes);
  app.use('/api/admin/auth', adminAuthRoutes);
  app.use('/api/admin', adminRoutes);
  app.use(express.static(path.resolve(process.cwd(), 'frontend'), { extensions: ['html'], maxAge: env.nodeEnv === 'production' ? '1h' : 0 }));
  app.get('/', (_req, res) => res.sendFile(path.resolve(process.cwd(), 'frontend/index.html')));
  app.use('/admin', express.static(path.resolve(process.cwd(), 'admin'), { extensions: ['html'] }));
  app.use((_req, res) => res.status(404).json({ error: 'NOT_FOUND' }));
  app.use((error, _req, res, _next) => {
    if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ error: 'INVALID_JSON' });
    console.error(error);
    return res.status(500).json({ error: 'INTERNAL_SERVER_ERROR' });
  });
  return app;
}
module.exports = { createApp };
