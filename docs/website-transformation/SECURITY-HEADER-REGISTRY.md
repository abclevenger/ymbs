# Security Header Registry — Phase 1.2

## Implementation Target

Cloudflare Worker (`cloudflare/edge-routing-worker.js`) — add a `headers`
block to all responses. These cannot be set at the AI Studio host layer.

## Header Configuration

### Strict-Transport-Security (HSTS)
```
Strict-Transport-Security: max-age=31536000
```
- **NOT** using `includeSubDomains` until `blog.ymbs.pro` is verified.
- **NOT** using `preload` until all subdomains confirmed compatible.
- **IMPLEMENTED** in `cloudflare/edge-routing-worker.js` (conservative, verified by `src/test/edge-security.test.ts`).

### Content-Security-Policy (report-only initially)
```
Content-Security-Policy-Report-Only:
  default-src 'self';
  script-src 'self' 'unsafe-inline'
    https://seo.ymbs.pro
    https://widgets.leadconnectorhq.com
    https://backend.leadconnectorhq.com
    https://www.googletagmanager.com
    https://www.google-analytics.com
    https://cdn.jsdelivr.net;
  style-src 'self' 'unsafe-inline'
    https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com data:;
  img-src 'self' data: https: blob:;
  connect-src 'self'
    https://backend.leadconnectorhq.com
    https://seo.ymbs.pro
    https://www.google-analytics.com
    https://region1.google-analytics.com;
  frame-src 'self'
    https://widgets.leadconnectorhq.com;
  frame-ancestors 'self';
  base-uri 'self';
  form-action 'self' https://backend.leadconnectorhq.com;
  report-uri /__vibe/csp-report;
```
- Start in **report-only** mode to catch violations without breaking functionality.
- Remove `'unsafe-inline'` from `script-src` once inline scripts are eliminated
  (TrailGuide, analytics). This is a P2 follow-up.
- **IMPLEMENTED** in `cloudflare/edge-routing-worker.js` with `frame-ancestors 'self'`
  and `form-action 'self' https://backend.leadconnectorhq.com`. Verified by
  `src/test/edge-security.test.ts`.

### X-Content-Type-Options
```
X-Content-Type-Options: nosniff
```

### Referrer-Policy
```
Referrer-Policy: strict-origin-when-cross-origin
```

### Permissions-Policy
```
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

### X-Frame-Options (fallback for non-CSP browsers)
```
X-Frame-Options: SAMEORIGIN
```

## Legitimate Third-Party Origins (CSP allowlist)

| Origin | Purpose | Type |
|--------|---------|------|
| `seo.ymbs.pro` | TrailGuide dynamic optimization | script, connect |
| `widgets.leadconnectorhq.com` | Chat widget, embedded forms | script, frame |
| `backend.leadconnectorhq.com` | CRM form submission | connect, form-action |
| `www.googletagmanager.com` | GTM container | script |
| `www.google-analytics.com` | GA4 analytics | script, connect, img |
| `region1.google-analytics.com` | GA4 data collection | connect |
| `fonts.googleapis.com` | Web fonts | style |
| `fonts.gstatic.com` | Web font files | font |
| `cdn.jsdelivr.net` | (verify if used) | script |

## Cache-Control for sensitive content
```
Cache-Control: no-store
```
Applied to: API responses, CRM submission responses, assessment results pages.
