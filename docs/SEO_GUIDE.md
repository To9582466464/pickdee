# PickDee SEO Guide (Phase 5)

## Included
- `GET /robots.txt`: allows public pages and disallows `/admin`, `/api/`, and `/go/`.
- `GET /sitemap.xml`: builds a sitemap from published products and published articles.
- Product and article pages update title, description, canonical URL, Open Graph, Twitter Card, and JSON-LD after content loads.
- Homepage includes WebSite structured data.

## Deployment configuration
Set `SITE_URL` to the exact public HTTPS origin, without a trailing slash, for example `https://pickdee.example`. Replace the example with the domain actually assigned to the deployment. If unset, sitemap URLs use the incoming request host and protocol. Enable HTTPS at the hosting provider.

## Google Search Console
1. Verify ownership of the production domain.
2. Submit `https://YOUR-DOMAIN/sitemap.xml`.
3. Check `https://YOUR-DOMAIN/robots.txt`.
4. Use URL Inspection for the homepage, a product page, and an article page.
5. Ensure products are published and articles have status `published` with a publication date not in the future.

## Important limitations
- Search engines may need to render JavaScript to see metadata on product/article pages. For stronger SEO, a later server-side rendering or pre-rendering phase is recommended.
- Sitemap entries use the current query-string page URLs (`product.html?slug=...` and `article.html?slug=...`). A later routing phase can move these to clean path URLs.
- Structured data is descriptive metadata, not a guarantee of rich results or ranking. Prices must be kept current by the site operator.
- Do not add fake reviews, ratings, availability, or prices.
