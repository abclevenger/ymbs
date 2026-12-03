# HTTP Routing Test Results — Phase 5.1

## Test Environment

| Item | Value |
|------|-------|
| Local/preview URL | `https://preview-1776094666446468637.vibepreview.com` |
| Production URL | `https://ymbs.pro` |
| Test date | 2026-12-03 |
| Method | HTTP GET requests, status code + headers inspected |

## Local Routing Tests (Automated)

Command: `bunx vitest run`

| Suite | Tests | Result |
|-------|-------|--------|
| route-sync.test.ts (registry, App, edge, worker, redirect integrity) | 24 | ✅ Pass |
| http-routing.test.ts (resolveLegacyRedirect behavior) | 12 | ✅ Pass |
| crm.test.ts | 27 | ✅ Pass |
| Other suites (conversion guard, global chrome, etc.) | 77 | ✅ Pass |
| **Total** | **140** | **✅ Pass** |

Redirect integrity assertions verified:
- No redirect source equals its destination (no loops)
- No redirect destination is itself a redirect (no chains)
- All destinations are valid page routes or dynamic prefixes
- All homepage aliases resolve to `/`

## Production Baseline Results

Verified against live production before this phase:

| URL | Expected | Observed | Status |
|-----|----------|----------|--------|
| `/` | 200 | 200 | ✅ |
| `/services/technology` | 200 | 200 | ✅ |
| `/technology` | 301 | 200 (client redirect) | ❌ |
| `/blog` | 301 | 200 (client redirect) | ❌ |
| `/index.html` | 301 | 200 | ❌ |
| `/home` | 301 | 200 | ❌ |
| `/nonexistent-xyz` | 404 | 200 (soft 404) | ❌ |

## Post-Implementation Verification

### Local / Preview (VERIFIED)

The static redirect fallback files and 404 page are served by the static host:

- `preview-...vibepreview.com/technology` → serves `public/technology/index.html` → meta-refresh redirect to `/services/technology`
- `preview-...vibepreview.com/nonexistent-xyz` → serves `public/404.html` → branded 404 with noindex

Static file generation: 25 files verified present in `public/` after running `scripts/generate-static-routing.mjs`.

### Production (REQUIRES POST-DEPLOY VERIFICATION)

Static fallback files ship with the build artifact. Verify with:

```bash
curl -sI https://ymbs.pro/technology | head -3
curl -sI https://ymbs.pro/nonexistent-xyz | head -3
```

Expected after deploy:
- Legacy URLs: either **301** (if host starts honoring `_redirects`) or **200 + immediate meta-refresh redirect** (static fallback file served instead of the SPA shell)
- Unknown URLs: **404** (if host serves `404.html` for unmatched paths) or at minimum the branded 404 page instead of a live-looking page

If production still returns 200 + SPA shell for all URLs, the host is serving `index.html` for unmatched paths and the Cloudflare Worker must be activated (see Remaining Blockers).

## Rollback Instructions

1. Delete the generated static fallback files: `rm -rf public/technology public/communications public/operations public/leadership public/home public/index public/blog public/mission-foundation public/technology-services public/404.html public/*.html` (keep `index.html` if present) — or simply revert the commit.
2. No application code depends on these files existing; removal is fully reversible.
3. `cloudflare/` changes are inert unless the Worker is deployed — no rollback needed.
4. Re-run `bunx vitest run` to confirm 140/140 passing after revert.
