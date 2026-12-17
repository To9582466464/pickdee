# PickDee

แพลตฟอร์มแนะนำสินค้า Affiliate — **เลือกของดี ช้อปของคุ้ม**

## Requirements
- Node.js 20+
- PostgreSQL 14+
- npm

## Local setup
1. Create a PostgreSQL database named `pickdee`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`.
3. Install: `npm install`
4. Migrate: `npm run db:migrate`
5. Seed categories: `npm run db:seed`
6. Test: `npm test`
7. Start: `npm start`
8. Open `http://localhost:3000`.

## Public pages
- `/` homepage
- `/product.html?slug=<product-slug>` product detail
- `/article.html?slug=<article-slug>` article detail

## API
- `GET /api` service identity
- `GET /api/health` database readiness
- `GET /api/products` published product listing; supports page, limit, sort, category, q
- `GET /api/products/:slug`
- `GET /api/categories`
- `GET /api/categories/:slug`
- `GET /api/categories/:slug/products`
- `GET /api/search?q=<term>`
- `GET /api/articles`
- `GET /api/articles/:slug`

## Render deployment
1. Push to a new Git repository.
2. Create Render PostgreSQL and a Web Service.
3. Build command: `npm install`; Start command: `npm start`.
4. Set `NODE_ENV=production`, `DATABASE_URL` to Render's internal URL, and `DB_SSL=false` for its private internal connection unless required otherwise.
5. Set `TRUST_PROXY=true` when deployed behind Render's proxy.
6. Run `npm run db:migrate` and `npm run db:seed` in Render Shell.
7. Verify `/api/health` and the homepage.

## Scope notes
Phase 2 implements public catalog pages and read-only APIs. Admin management is Phase 3. Affiliate redirects and click tracking are Phase 4. Sales and commission figures are never fabricated. Product/article images and content must be entered through future admin tools or trusted data sources.

See `docs/API_DOCUMENTATION.md` for endpoint parameters and response behavior.

## Admin (Phase 3)
- Open `/admin` to sign in and manage products, categories, and articles.
- Follow `docs/ADMIN_GUIDE.md` to configure `ADMIN_SESSION_SECRET` and create the first administrator using `npm run admin:create`.
- Never commit `.env` or share admin credentials in chat. Use your hosting provider's secret/environment settings.


## Phase 4 — Affiliate tracking
Product detail pages send shoppers through `/go/:slug`. The server records a click in PostgreSQL and redirects to the active HTTPS Affiliate URL configured for that published product. Admin users can view click analytics under **สถิติคลิก**. Click data is not order or commission data. See `docs/API_DOCUMENTATION.md` for endpoint behavior.

## Phase 5: SEO

Includes dynamic `robots.txt` and `sitemap.xml`, canonical URLs, Open Graph/Twitter metadata, and JSON-LD for the homepage, products, and articles. Configure `SITE_URL` in the deployment environment; see `docs/SEO_GUIDE.md`.
