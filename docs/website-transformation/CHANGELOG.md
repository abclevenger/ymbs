# YMBS Website Transformation — Changelog

## Phase 2.2 — Navigation, IA & Customer Journey (2026-12-03)
- Added SEO Assessment to navigation (assessmentLinks array) — was a real route but missing from nav
- Created NAVIGATION-AUDIT.md, INFORMATION-ARCHITECTURE.md, CUSTOMER-JOURNEY-MAP.md, CTA-REGISTRY.md, NAVIGATION-TEST-RESULTS.md
- Verified CTA hierarchy: "Get Clarity" is sole primary CTA; "Take the SCALE™ Assessment" is sole secondary
- Verified prospective vs existing customer separation (utility bar vs main nav)
- 194/194 regression tests pass; build clean

## Phase 2.1 — Homepage & Conversion Redesign (2026-12-03)

## Phase 1 — Technical Foundation (Documentation Only)

### 2026-12-03
- Created `docs/website-transformation/` directory structure
- Created `README.md` — documentation index
- Created `MASTER-PLAN.md` — 10-phase roadmap with task tracking
- Created `BASELINE-AUDIT.md` — architecture, stack, integrations, technical debt
- Created `ROUTE-INVENTORY.md` — 83 routes, redirects, HTTP routing problem
- Created `SEO-AUDIT.md` — metadata, sitemap, schema, AI search readiness
- Created `CONVERSION-AUDIT.md` — CTA hierarchy, 9 forms, CRM integration
- Created `SECURITY-AUDIT.md` — headers, auth, privacy, dependencies
- Created `CHANGELOG.md` — this file
- Created `DECISION-LOG.md` — key decisions

### Key Findings
- **P0:** Edge routing not enforced (200 for all URLs including 404s and redirects)
- **P0:** 19 CRM custom fields unconfirmed (assessment score data loss risk)
- **P0:** No security headers (CSP, X-Frame-Options, etc.)
- **P1:** blog.ymbs.pro not consolidated
- **P1:** TrailGuide social-proof injection cannot be controlled from repo
- **P1:** No prerendering — initial HTML is empty shell

### No Production Changes
Phase 1 is documentation-only. No code, routes, redirects, metadata, or configuration were modified.

## Phase 4.1 — CRM Data Integrity & Lead Capture Reliability

### 2026-12-03
- Audited all 9 website forms against centralized CRM utility (`src/lib/crm.ts`)
- Confirmed all forms route through `submitLead` — no silent failures, no false success
- Built complete CRM field registry: 10 confirmed (registered IDs), 31 unconfirmed (`REQUIRES_CRM_FIELD_CONFIRMATION`)
- Verified SCALE assessment submits 7 registered custom fields (overall + 5 pillars + answers)
- Verified Cyber/SEO/Technology score fields are coded but require CRM field creation
- Verified Executive Readiness booking wired to CRM (fixed in prior phase)
- Verified Support file uploads capture metadata (binary upload blocked until storage configured)
- Verified Support dynamic fields use discrete custom fields (not flattened)
- Verified lead attribution utility captures first/latest touch UTMs
- Created CRM-INTEGRATION-AUDIT.md, CRM-FIELD-REGISTRY.md, CRM-FIELD-SETUP-CHECKLIST.md, FORM-INTEGRITY-TEST-RESULTS.md, LEAD-ATTRIBUTION-PLAN.md
- Test suite: 140/140 pass (27 CRM tests)

## Phase 5.1 — HTTP Routing and Indexability

### 2026-12-03
- Established hosting architecture: AI Studio (Vibe) static hosting, not Cloudflare
- Confirmed root cause: SPA catch-all returns 200 for all paths; `_redirects` and `_middleware.ts` are not executed by the host
- Regenerated static routing fallback files (25 files in `public/`) from authoritative `src/lib/routes.ts`
- Verified `cloudflare/edge-routing-worker.js` stays in sync with routes.ts (route-sync test extended)
- Created `HTTP-ROUTING-AUDIT.md` and `HTTP-ROUTING-TEST-RESULTS.md`
- Ran full test suite: 140/140 pass
- Production HTTP 301/404 enforcement remains blocked until Cloudflare proxying is enabled on the domain (documented as external action)

## Phase 1.2.2 — Edge Security & Production Readiness

### 2026-12-03
- Hardened `cloudflare/edge-routing-worker.js`:
  - Fixed HSTS from aggressive (`includeSubDomains; preload`) to conservative (`max-age=31536000` only)
  - Added `frame-ancestors 'self'` and `form-action 'self' https://backend.leadconnectorhq.com` to CSP
  - Added open-redirect protection: `sanitizeSlug()` rejects protocol-relative, path-traversal, null-byte, and oversized slugs for dynamic `/blog/:slug` routes
  - Added same-origin guard on all redirect destinations (defense in depth)
  - Added `getCacheControl()`: immutable for fingerprinted static assets, `must-revalidate` + CDN `s-maxage` for HTML, brief `max-age=300` for 404s, null for 301s
  - Exported pure helper functions for regression testing
- Created `src/test/edge-security.test.ts` — 46 tests covering HSTS, CSP, frame protection, open-redirect protection, slug sanitization, and cache-control rules
- Updated `SECURITY-HEADER-REGISTRY.md`, `PRODUCTION-READINESS-CHECKLIST.md`, `MASTER-PLAN.md`
- Full test suite: 194/194 pass (148 existing + 46 new edge-security)
- Production pending: Cloudflare Worker deployment + DNS proxy activation
