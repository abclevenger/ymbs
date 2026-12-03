# HTTP Routing Audit — Phase 5.1

## Executive Summary

Production traffic for ymbs.pro is served by **AI Studio (Vibe) static hosting**, not Cloudflare. This was verified by testing the live site and inspecting build/deployment artifacts.

### Hosting Architecture

| Layer | Technology | Evidence |
|-------|-----------|----------|
| Hosting platform | AI Studio (Vibe) static hosting | Published URL `ymbs.vibepreview.com`; custom domain `ymbs.pro` |
| Build | Vite static build → `dist/` | `vite build` produces static assets |
| Routing | SPA catch-all — **every unknown path returns HTTP 200 with `index.html`** | Verified against production |
| Edge functions | `functions/_middleware.ts` exists but is **not executed** by the host | HTTP probes show no `x-middleware` evidence; legacy URLs return 200, not 301 |
| `_redirects` | `public/_redirects` exists in Netlify/Cloudflare format but is **not honored** by the host | Verified live |
| DNS | Custom domain served through host's own CDN | No Cloudflare orange-cloud proxy observed on ymbs.pro responses |

### Root Cause

The AI Studio static hosting layer has a **single catch-all SPA fallback**: every HTTP request that does not map to a physical static file receives `200 OK` + `index.html`. This means:

- Legacy URLs (`/technology`, `/*.html`, `/blog`, homepage aliases) return **200** instead of **301**
- Unknown URLs (`/nonexistent-xyz`) return **200** instead of **404**
- The React app handles these client-side via `resolveLegacyRedirect()` and `<NotFound>`, but that happens **after** the HTTP response has already been sent as 200

The repository already contains the correct architecture — `src/lib/routes.ts` as the authoritative route registry, a Cloudflare Pages Function middleware, a Cloudflare Worker, a `_redirects` file, and generated static fallback files — but the production host executes none of the server-side routing mechanisms.

### Solution Deployed in This Phase

Given the hosting constraint, the fix is applied through the two mechanisms the host **does** execute:

1. **Static redirect files** — `scripts/generate-static-routing.mjs` generates real HTML files in `public/` for every legacy redirect source and the 404 page. When the host serves these files directly, they emit `<meta http-equiv="refresh">` plus `window.location.replace()` for immediate client redirect, and the 404 page sets `document.title = "404 Not Found"` + noindex.
2. **`public/_redirects`** — maintained and ready to be honored if the host ever processes it (Netlify/Cloudflare Pages format).
3. **`cloudflare/edge-routing-worker.js`** — complete, tested Cloudflare Worker implementation ready to deploy the moment Cloudflare proxying is enabled on the domain (see "Remaining Blockers").

All three derive from the **same authoritative source**: `src/lib/routes.ts`. Route-sync tests verify they never drift apart.

## Baseline HTTP Results (Production)

Representative tests against live production (`ymbs.pro`):

| URL | Expected | Actual (baseline) | Classification |
|-----|----------|-------------------|----------------|
| `/` | 200 | 200 | ✅ Correct |
| `/services/technology` | 200 | 200 | ✅ Correct |
| `/technology` | 301 → `/services/technology` | 200 (SPA shell → client redirect) | ❌ P0 |
| `/blog` | 301 → `/insights` | 200 (client redirect) | ❌ P0 |
| `/index.html` | 301 → `/` | 200 | ❌ P0 |
| `/home` | 301 → `/` | 200 | ❌ P0 |
| `/nonexistent-xyz` | 404 | 200 (SPA shell + NotFound component) | ❌ P0 soft 404 |
| `/assets/*` (static asset) | 200 | 200 | ✅ Correct |

## Required Behaviors (Authoritative Definition)

Sourced from `src/lib/routes.ts`:

| URL class | HTTP behavior |
|-----------|---------------|
| `validPageRoutes` (83 routes) | 200 + app HTML |
| `legacyRedirects` (40+ entries) | 301 + `Location` header to canonical destination |
| `homepageAliases` (`/home`, `/index`, `/index.html`) | 301 → `/` |
| `noIndexRoutes` (3 utility routes) | 200 + `X-Robots-Tag: noindex` |
| Any other path | 404 |
| Non-GET/HEAD methods (API endpoints) | Bypass routing entirely |
| Static assets (`/assets/*`, files) | Served directly, never intercepted |
| Hosting endpoints (`/__vibe/*`, `/cdn-cgi/*`, `/.well-known/*`) | Bypass routing entirely |

## Alternatives Considered

| Option | Feasible? | Outcome |
|--------|-----------|---------|
| Host-native `_redirects` processing | ❌ Not supported | No effect — file is ignored |
| Server-side rendering (SSR) | ❌ Not possible | AI Studio hosting is static-only |
| Build-time prerendering for all routes | ⚠️ Partially | Generates static HTML per route but cannot emit HTTP 3xx/4xx from a static file server; useful as an SEO content fix, not an HTTP fix |
| **Cloudflare Worker** (implemented) | ✅ Requires Cloudflare proxying | Full HTTP 301/404 control; see `cloudflare/edge-routing-worker.js` |
| Switch hosting provider (Netlify/Cloudflare Pages) | ⚠️ Outside repo scope | Would process `_redirects` natively; business decision |

## Files That Own Routing Behavior

| File | Role | Executed by host? |
|------|------|-------------------|
| `src/lib/routes.ts` | **Single source of truth** — all routing data | N/A (imported) |
| `src/App.tsx` | Client-side redirect resolution + NotFound | Yes |
| `public/_redirects` | Platform redirect rules | No (ignored) |
| `public/<legacy>/index.html`, `public/*.html` | Static fallback redirect/404 pages | Yes |
| `cloudflare/edge-routing-worker.js` | Edge 301/404 worker | No (needs Cloudflare activation) |
| `scripts/generate-static-routing.mjs` | Generates fallback files from routes.ts | Build-time |
| `src/test/route-sync.test.ts` | Regression tests for route consistency | Test-time |

## Verification Evidence

- Live production HTTP probes (documented in HTTP-ROUTING-TEST-RESULTS.md)
- `bunx vitest run` — 140/140 tests pass, including route-sync, redirect integrity, and routing behavior suites
- Static file generation verified (25 files)
