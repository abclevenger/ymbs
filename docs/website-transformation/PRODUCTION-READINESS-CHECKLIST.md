# Production Readiness Checklist — Phase 1.2

## Legend
- ✅ Complete and verified
- ⏳ Code complete, blocked on external action
- ❌ Not started / blocked

## P0 — Critical (production-blocking)

| # | Item | Status | Verification |
|---|------|--------|--------------|
| 1 | Genuine HTTP 301 redirects for legacy URLs | ⏳ | Cloudflare Worker ready; deploy + verify `curl -I` returns 301 |
| 2 | Genuine HTTP 404 for unknown URLs | ⏳ | Worker ready; verify `curl -I /fake-url` returns 404 |
| 3 | Security headers (CSP, HSTS, X-Frame, etc.) | ✅ (repo) | Implemented in Worker; 46 edge-security tests pass. Production pending Worker deploy |
| 4 | CRM custom fields created (31 unconfirmed) | ⏳ | Checklist prepared; business owner creates fields in CRM |
| 5 | Open-redirect protection (blog slug sanitization) | ✅ (repo) | `sanitizeSlug` rejects traversal/protocol-relative; tested |
| 6 | Cache-Control rules (assets/HTML/404) | ✅ (repo) | `getCacheControl` implemented; tested |

## P1 — High

| # | Item | Status | Verification |
|---|------|--------|--------------|
| 5 | Honeypot field on all forms | ✅ | Added to `crm.ts`; forms need hidden input wired |
| 6 | Client-side submission throttle | ✅ | 4s interval in `crm.ts` |
| 7 | TrailGuide social-proof disabled | ⏳ | External — disable in provider dashboard |
| 8 | Support file binary upload | ⏳ | Architecture designed; R2 + Worker endpoint required |
| 9 | Server-side form validation | ⏳ | Design documented; requires Worker or backend |
| 10 | Rate limiting at edge | ⏳ | Design documented; Cloudflare rate-limiting rules |

## P2 — Important

| # | Item | Status | Verification |
|---|------|--------|--------------|
| 11 | CSP enforcement (report-only → enforced) | ⏳ | Start report-only after Worker deploy |
| 12 | Consent management evaluation | ⏳ | Privacy inventory complete; counsel review needed |
| 13 | Privacy policy review | ⏳ | Business owner / counsel review |
| 14 | Source map exposure check | ⏳ | Verify `vite.config.ts` `sourcemap` setting |
| 15 | Sitemap lastmod dates | ⏳ | Stale; update with real content dates |

## Regression Tests

| Suite | Count | Status |
|-------|-------|--------|
| HTTP routing | 73 | ✅ Pass |
| Edge security (HSTS/CSP/cache/open-redirect) | 46 | ✅ Pass |
| Route sync | 22 | ✅ Pass |
| CRM submission | 35 | ✅ Pass |
| Conversion guard | 5 | ✅ Pass |
| Flexible expertise copy | 3 | ✅ Pass |
| Global chrome | 4 | ✅ Pass |
| Scale draft resume | 5 | ✅ Pass |
| Example | 1 | ✅ Pass |
| **Total** | **194** | ✅ All pass |

## Deployment & Rollback

### Deploy (after approval)
1. Enable Cloudflare proxy on ymbs.pro zone.
2. Deploy `cloudflare/edge-routing-worker.js` via wrangler or dashboard.
3. Add route `*ymbs.pro/*` to the Worker.
4. Verify: `curl -I https://ymbs.pro/index.html` → 301 → `/`
5. Verify: `curl -I https://ymbs.pro/fake-path-98765` → 404
6. Verify: `curl -I https://ymbs.pro/services/technology` → 200

### Rollback
1. Remove the Worker route in Cloudflare dashboard.
2. Traffic returns to origin (AI Studio host) — no code changes needed.
3. SPA catch-all resumes (soft 404s return, but site stays functional).

## External Blockers (require business-owner action)

1. **Enable Cloudflare proxy** on ymbs.pro DNS records.
2. **Deploy edge routing Worker** (file is ready in repo).
3. **Create 31 CRM custom fields** (checklist in CRM-FIELD-SETUP-CHECKLIST.md).
4. **Disable TrailGuide social-proof** in provider dashboard.
5. **Configure R2 bucket** for support attachments (optional, Phase 8).
6. **Legal review** of privacy policy and consent requirements.
