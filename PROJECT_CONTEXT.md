# PickDee Project Context

PickDee is a modular Thai affiliate product discovery website. Brand: “เลือกของดี ช้อปของคุ้ม”; orange `#F07832`, white, and dark gray. The project uses Node.js/Express, PostgreSQL, and a responsive vanilla HTML/CSS/JS frontend.

## Completed
- Phase 1: project foundation, database schema/migrations/seeds, basic server and health endpoint.
- Phase 2: public homepage/catalog, product and article detail pages, public APIs for products/categories/articles/search.
- Phase 3: admin login, dashboard, and CRUD for products/categories/articles; security setup and bootstrap guide.
- Phase 4: Affiliate redirect endpoint `/go/:slug`, click logging, and admin analytics (7-day/30-day totals, 14-day trend, top products).

## Important constraints
- Keep modules separated; do not collapse the backend into `server.js`.
- Use only authorized Shopee APIs/product feeds. Do not scrape.
- Start with manually entered product data and affiliate links.
- Never fabricate orders, commissions, reviews, or revenue.
- Never hard-code default admin credentials or secrets. Configure secrets in hosting environment settings.
- Product images and affiliate URLs currently use HTTPS URLs; upload handling is not implemented. Affiliate click counts are not confirmed orders or commissions.
- User primarily works from Android, so provide simple hosting/dashboard steps and avoid assuming a local terminal is available.

## Current admin setup
See `docs/ADMIN_GUIDE.md`. Required environment variables: `DATABASE_URL`, `ADMIN_SESSION_SECRET` (32+ chars), and temporary `ADMIN_EMAIL`, `ADMIN_PASSWORD` (12+ chars), `ADMIN_DISPLAY_NAME` for `npm run admin:create`. Remove the temporary admin bootstrap variables after account creation.


Phase 5 adds SEO endpoints and metadata. Set `SITE_URL` to the production HTTPS domain. Product/article metadata is client-rendered after API content loads; server-side rendering remains a future enhancement.
