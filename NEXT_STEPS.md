# PickDee — Next Steps

1. Configure PostgreSQL and apply migrations (`npm run db:migrate`), then seed categories (`npm run db:seed`).
2. Configure `ADMIN_SESSION_SECRET` and create the first admin using `docs/ADMIN_GUIDE.md`.
3. Deploy and verify `/api/health`, `/admin` login, product/category/article CRUD, and `/go/:slug` with a test product and a real HTTPS Affiliate destination.
4. Check Admin → สถิติคลิก and confirm click totals update. These are outbound click counts only, not confirmed orders or commissions.
5. Later: integrate only authorized Shopee product feeds/APIs, add image storage, password reset and user/role management, and improve SEO/performance.

Do not claim production readiness until dependencies install, automated tests, and PostgreSQL integration tests pass in the target hosting environment. Do not fabricate order, sales, review, or commission metrics.


## Next: Phase 6 — launch readiness
1. Install dependencies and run the complete test suite.
2. Verify PostgreSQL migrations and create the first admin securely.
3. Test admin CRUD, product redirect/click tracking, robots.txt, and sitemap.xml on staging.
4. Configure production `SITE_URL`, HTTPS, database backups, and monitoring.
5. Perform mobile and desktop QA before launch.
