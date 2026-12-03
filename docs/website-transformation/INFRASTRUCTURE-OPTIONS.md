# Infrastructure Options — Phase 1.2

## Context

YMBS.pro is currently served by **AI Studio static hosting** (Vibe). The build
produces a `dist/` folder served via a CDN with a single SPA catch-all: every
unmatched path returns `200 + index.html`. There is no server-side routing,
no edge function execution, and no `_redirects` processing at the host layer.

This architecture cannot produce genuine HTTP 301 redirects or HTTP 404
responses. It also cannot run secure server-side form processing.

## Option A — Existing hosting + Cloudflare proxy (RECOMMENDED)

| Criterion | Assessment |
|-----------|------------|
| Implementation complexity | Low — Worker already written (`cloudflare/edge-routing-worker.js`) |
| Monthly cost | $5 (Workers Paid) or $0 (Workers Free tier, 100k req/day) |
| Security capabilities | Strong — CSP/HSTS/X-Frame at edge, bot protection, WAF |
| SEO compatibility | Excellent — real 301/404, canonical normalization at edge |
| Performance | Excellent — Cloudflare CDN + cache |
| Maintainability | High — single route registry (`src/lib/routes.ts`) drives Worker |
| Scalability | High — Cloudflare global edge |
| Vendor lock-in | Low — Worker is portable JS, routes.ts is framework-agnostic |
| Integration compatibility | Full — CRM, analytics, chat widget all pass through |
| Rollback | Easy — disable Worker route, traffic returns to origin |

**Why recommended:** Lowest risk, lowest cost, fastest path to resolving the
P0 HTTP routing defect. The Worker is already written and tested (140/140
tests pass). No code migration, no DNS change beyond enabling the proxy.

## Option B — Vercel migration

| Criterion | Assessment |
|-----------|------------|
| Implementation complexity | Medium — `vercel.json` redirects, edge middleware, env config |
| Monthly cost | $20/mo (Pro) for commercial use |
| Security capabilities | Good — headers via `vercel.json`, edge middleware |
| SEO compatibility | Excellent — native 301/404, ISR/prerendering |
| Performance | Excellent — global edge |
| Maintainability | Medium — new deploy pipeline, new config surface |
| Scalability | High |
| Vendor lock-in | Medium — Vercel-specific config |
| Integration compatibility | Good — requires re-verifying all integrations |
| Rollback | Good — instant rollback |

**Why not now:** Requires a full hosting migration, new CI/CD pipeline,
re-verification of every integration, and does not solve problems that
Cloudflare already solves at lower cost and lower risk.

## Option C — Existing hosting + separate secure backend

| Criterion | Assessment |
|-----------|------------|
| Implementation complexity | High — new backend service, auth, deploy pipeline |
| Monthly cost | $20–50/mo (VPS or serverless) |
| Security capabilities | Strong — full server-side validation, rate limiting, storage |
| SEO compatibility | Neutral — does not fix HTTP routing (still need Cloudflare) |
| Performance | Good |
| Maintainability | Low — two systems to maintain |
| Scalability | Medium |
| Vendor lock-in | Low |
| Integration compatibility | Medium — proxy layer needed |
| Rollback | Medium |

**Why not now:** Does not resolve the P0 HTTP routing issue (still needs
Cloudflare). Adds operational complexity. Better suited as a future Phase 8/9
enhancement for the Living Technology Record and Elevation backend needs.

## Recommendation

**Option A** — Enable Cloudflare proxying on ymbs.pro and deploy the existing
edge routing Worker. This resolves the P0 routing defect, adds security
headers, and provides a foundation for bot protection — all without a hosting
migration. Option C (secure backend) can be revisited in Phase 8 when the
Living Technology Record requires server-side data persistence.
