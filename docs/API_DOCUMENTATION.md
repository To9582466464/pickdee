# PickDee Public API — Phase 2

All responses are JSON unless the request is for a static frontend page. Public listing endpoints expose published records only.

## Products
`GET /api/products?page=1&limit=12&sort=featured&category=home-living&q=lamp`

- `page`: positive integer, default 1.
- `limit`: 1–48, default 12.
- `sort`: `featured`, `newest`, `price_asc`, `price_desc`.
- `category`: category slug (optional).
- `q`: case-insensitive search in product name and description (optional).
- Response: `{ items, pagination: { page, limit, total, pages } }`.

`GET /api/products/:slug` returns `{ item }`, or 404 `PRODUCT_NOT_FOUND`.

## Categories
- `GET /api/categories` returns active categories and published product counts.
- `GET /api/categories/:slug` returns one active category.
- `GET /api/categories/:slug/products?page=1&limit=12` returns category and paginated published products.

## Search
`GET /api/search?q=<term>&page=1&limit=12`. A missing/empty query returns 400 `SEARCH_QUERY_REQUIRED`.

## Articles
- `GET /api/articles?page=1&limit=10` returns published articles whose `published_at` is not in the future.
- `GET /api/articles/:slug` returns one published article or 404 `ARTICLE_NOT_FOUND`.

## System
- `GET /api` returns service identity.
- `GET /api/health` checks API/database readiness.

Errors use a JSON `{ error: "CODE" }` shape. Query values are parameterized; sort values are selected from a fixed allowlist.


## Affiliate redirect and click tracking — Phase 4
`GET /go/:slug` looks up the first active affiliate link for a published product, records one click in `click_logs`, then responds with HTTP 302 to the administrator-configured HTTPS destination.

- Returns 404 when the product is not published or has no active affiliate link.
- Click logging is attempted before redirect. If analytics storage is temporarily unavailable, the redirect still proceeds and the server logs the failure.
- The referrer is stored as its origin only; the user-agent is length-limited.
- The endpoint does not verify orders, sales, or commissions. Click totals must not be represented as those metrics.

`GET /api/admin/analytics/summary` (admin session required) returns click totals for 7 and 30 days, daily clicks for the latest 14 days, and the 10 products with the most clicks in the latest 30 days.
