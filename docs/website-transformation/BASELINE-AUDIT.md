# YMBS Baseline Audit — Architecture, Stack, and Technical Debt

## 1. Application Architecture

### Technology Stack
| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | React | 18.3.1 |
| Build tool | Vite | 5.4.19 |
| Language | TypeScript | 5.8.3 |
| Styling | Tailwind CSS | 3.4.17 |
| Routing | react-router-dom | 6.30.1 |
| Animation | framer-motion | 12.38.0 |
| SEO/head | react-helmet-async | 3.0.0 |
| Forms | react-hook-form + zod | 7.61.1 / 3.25.76 |
| UI primitives | Radix UI + shadcn/ui | various |
| Charts | recharts | 2.15.4 |
| Testing | Vitest + Testing Library | 3.2.4 / 16.0.0 |

### Architecture Pattern
- **Single-page application (SPA)** with client-side routing via react-router-dom.
- **No SSR/SSG** — initial HTML is a bare shell (`<div id="root">`); all content renders client-side after JavaScript hydration.
- **Frontend-only** — no backend server, no database, no API routes in the application itself.
- **Edge routing** — `functions/_middleware.ts` (Cloudflare Pages Functions) mirrors `src/lib/routes.ts` for 301/404 handling, but **production hosting may not be executing it** (see ROUTE-INVENTORY.md).
- **Static fallback files** — `scripts/generate-static-routing.mjs` generates HTML files in `public/` for legacy URLs to provide redirect/404 hints when edge functions are inactive.

### Key Source Files
| File | Role |
|------|------|
| `src/App.tsx` | Route definitions, redirect resolution, SPA fallback |
| `src/lib/routes.ts` | **Single source of truth** for valid routes, redirects, noindex routes |
| `src/lib/redirects.ts` | Re-exports routes.ts + blog subdomain post-slug redirects |
| `src/lib/crm.ts` | Centralized CRM submission utility (Lead Connector) |
| `src/lib/analytics.ts` | GA4 event tracking, scroll depth, CTA exposure |
| `src/lib/attribution.ts` | UTM first/last-touch attribution payload builder |
| `src/lib/schema.ts` | Structured data (JSON-LD) generators |
| `src/lib/seo.ts` | SEO metadata helpers |
| `src/lib/verifiedProof.ts` | Verified-content gating for credibility claims |
| `src/components/SEOHead.tsx` | Per-page `<head>` management (title, description, canonical, OG, schema) |
| `functions/_middleware.ts` | Edge middleware for 301/404 (Cloudflare Pages Functions) |
| `cloudflare/edge-routing-worker.js` | Alternative Cloudflare Worker for edge routing |

## 2. Public and Authenticated Routes

### Public Routes (HTTP 200)
83 valid page routes + 16 insights articles (dynamic `/insights/:slug`) + 3 noindex utility routes. Full inventory in ROUTE-INVENTORY.md.

### Authenticated / Portal Routes
| Route | Purpose | Indexable? |
|-------|---------|-------------|
| `/elevation` | Elevation client portal login | Yes (in sitemap) — **review needed** |
| `/analytics-dashboard` | Internal analytics dashboard | No (noindex) |
| `/assessments/dashboard` | Assessment results dashboard | No (noindex) |
| `/assessments/results` | Assessment results page | No (noindex) |
| `/support` | Support/help center | Yes (in sitemap) |

### No External Authentication
- No login/auth system in the application code.
- Elevation portal (`/elevation`) links to an external platform (`https://elevation.ymbs.pro` or similar).
- No session management, JWT, or auth tokens in the codebase.

## 3. Integrations

### Lead Connector (CRM)
| Property | Value |
|----------|-------|
| Endpoint | `https://backend.leadconnectorhq.com/external-tracking/events` |
| Tracking ID | `tk_0c9cb01afb344d2cb49ff2c3af4fb9ba` |
| Location ID | `Qox9LgP4rnP1Zvis428l` |
| API Version | `2021-07-28` |
| Method | `external_form_submission` event type |

**Custom field status:**
- 7 SCALE™ fields: **REGISTERED** (confirmed field IDs)
- 2 assessment metadata fields (type, result): **REGISTERED**
- 1 system health score: **REGISTERED** (uses `contact.system_health_score`)
- 19 other custom fields: **REQUIRES_CRM_FIELD_CONFIRMATION** (cyber, SEO, technology scores, support metadata)

### Chat Widget
| Property | Value |
|----------|-------|
| Widget ID | `6aff684831ba0fcd4f6e11b0` |
| Location ID | `Qox9LgP4rnP1Zvis428l` |
| Core URL | `https://widgets.leadconnectorhq.com/chat-widget-core/core.esm.js` |
| Type | Email chat |

### Analytics
| Platform | Container | Status |
|----------|-----------|--------|
| Google Tag Manager | `GTM-TK4BLVG5` | Active (in index.html) |
| GA4 events | Via dataLayer/gtag | Active (analytics.ts) |
| TrailGuide/SearchAtlas | `seo.ymbs.pro/scripts/dynamic_optimization.js` | Active (UUID `b5246913...`) |

### IndexNow
- Key file at `/index-now-b5246913-dc40-4f3d-877d-be51133d3a77`
- Content matches filename (verified)

## 4. Environment Variables

**No environment variables are used.** All configuration is hardcoded:
- CRM credentials (tracking ID, location ID) are in `src/lib/crm.ts` — these are public browser-side tracking credentials, not secrets.
- No `.env` file exists.
- `VITE_*` env vars are not supported in this environment.

**Risk:** No environment-based configuration for dev/staging/prod differentiation. Analytics correctly filters by hostname at runtime.

## 5. Deployment Configuration

| Aspect | Detail |
|--------|--------|
| Platform | AI Studio (Vibe) publishing workflow |
| Build command | `vite build` |
| Output | Static files in `dist/` |
| Preview URL | `https://preview-1776094666446468637.vibepreview.com` |
| Published URL | `https://ymbs.vibepreview.com` |
| Custom domain | `https://ymbs.pro`, `https://www.ymbs.pro` |
| Edge functions | `functions/_middleware.ts` (Cloudflare Pages Functions format) |
| Redirects | `public/_redirects` (Netlify/Cloudflare format) — **may not be honored by host** |
| Static fallback | Generated HTML files in `public/` for legacy routes |

**Critical gap:** The actual production hosting layer's behavior for redirects and 404s does not match the codebase intent. See ROUTE-INVENTORY.md § "HTTP Routing Problem."

## 6. Existing Documentation

| Document | Status |
|----------|--------|
| `SEO_INDEXABILITY_AUDIT.md` | Complete — prior SEO/indexability audit |
| `FORM_AUDIT.md` | Complete — initial form inventory |
| `FORM_AUDIT_AFTER_FIX.md` | Complete — post-fix form audit |
| `CLAIM_REGISTRY.md` | Exists — credibility claim registry |
| `README.md` | Minimal project README |

## 7. Technical Debt

### High Priority
| ID | Debt | Impact | Recommendation |
|----|------|--------|----------------|
| TD-1 | Audit script sprawl — 15+ one-off `.mjs`/`.py` audit scripts in root and `app/` | Repo clutter, confusion | Consolidate or move to `scripts/audit/` after Phase 1 |
| TD-2 | Static fallback HTML files in `public/` (28+ files) | Maintenance burden, potential staleness | Regenerate after route changes; consider removing if edge routing is fixed |
| TD-3 | `public/_redirects` may be ignored by host | SEO redirect failures | Verify host capabilities; use Cloudflare Worker if needed |
| TD-4 | 19 CRM custom fields unconfirmed | Assessment data loss risk | Confirm/create fields in CRM (Phase 4) |

### Medium Priority
| ID | Debt | Impact | Recommendation |
|----|------|--------|----------------|
| TD-5 | No environment variable system | Can't differentiate dev/prod config | Acceptable for frontend-only; document clearly |
| TD-6 | Sitemap lastmod dates hardcoded | Stale signals to crawlers | Generate dynamically or update on deploy |
| TD-7 | Multiple SEO audit `.py` scripts | Unused in build pipeline | Archive after Phase 1 |
| TD-8 | `SocialProofToast.tsx` component exists but is injected by TrailGuide, not app code | Confusion | Document clearly; do not modify |

### Low Priority
| ID | Debt | Impact | Recommendation |
|----|------|--------|----------------|
| TD-9 | `src/App.css` exists alongside `src/index.css` | Minor duplication | Consolidate in Phase 2 |
| TD-10 | Unused/legacy components (e.g., `PillarsAndOutcomes`, `WhyYmbsSection`, `EngageSection`, `ProblemsSection`) | Bundle size, confusion | Remove in Phase 2 after verifying no imports |

## 8. Brand and Content Consistency

### Terminology Audit
| Term | Usage | Consistent? |
|------|-------|-------------|
| SCALE™ | Used consistently across homepage, service pages, assessment | ✅ |
| V.I.T.A.L.™ | Used in Communications, SCALE section, Michelle's page | ✅ |
| Living Technology Record | Used on Technology pages | ✅ — plain-language explanation added in Phase 5 |
| Mission Foundation™ | Used in navigation, dedicated page | ✅ |
| Compass 16 | Referenced on Leadership, Nestor's page, Team | ⚠️ — description incomplete, suppressed pending copy |
| Fractional | Used consistently as engagement model | ✅ |
| Integrated Advisory | Used as engagement model, not fifth pillar | ✅ |

### CTA Standardization
| CTA | Usage | Consistent? |
|-----|-------|-------------|
| Get Clarity | Primary CTA site-wide | ✅ (standardized in prior phase) |
| Take the SCALE™ Assessment | Secondary CTA | ✅ |
| 30 minutes • No obligation • Leave with clearer priorities | Microcopy | ✅ |

### Vendor Neutrality
- Technology pages position YMBS as vendor-neutral: "We represent you, not the vendors."
- No referral compensation disclosures found in the codebase.
- **Flag:** If YMBS receives referral fees from any technology vendor, a disclosure should be added. No evidence of undisclosed arrangements found, but this requires business-owner confirmation.

## 9. Duplicated / Obsolete Functionality

| Item | Status | Recommendation |
|------|--------|----------------|
| `src/pages/Technology.tsx` vs `src/pages/TechnologyHub.tsx` | TechnologyHub is canonical; Technology.tsx may be legacy | Verify imports; remove if orphaned |
| `src/pages/Blog.tsx` vs `src/pages/Insights.tsx` | Blog redirects to Insights; Blog.tsx may be unused | Verify route usage |
| `src/pages/BlogArticle.tsx` vs `src/pages/InsightsArticle.tsx` | Similar pattern | Verify |
| Unused home components (PillarsAndOutcomes, WhyYmbsSection, EngageSection, ProblemsSection) | Not imported in Index.tsx | Remove in Phase 2 |
| Multiple audit scripts in root | One-off, not part of build | Archive to `scripts/audit/` |

## 10. Performance Observations (Code-Level, Not Measured)

| Area | Observation | Risk |
|------|-------------|------|
| Images | Logo images loaded from external CDN (LeadConnector, filesafe) | External dependency; no local fallback |
| Fonts | Google Fonts (Playfair Display, Montserrat) loaded via `@import` in CSS | Render-blocking; could be optimized with `font-display: swap` |
| Animations | framer-motion used extensively (BusinessTransformationStory, ScaleSection) | Heavy on mobile; reduced-motion fallback exists |
| Bundle | 66 dependencies in package.json | Moderate; tree-shaking should be verified |
| TrailGuide script | External, loaded synchronously in `<head>` | Render-blocking; `async` not set on the script tag |

**Note:** No actual Lighthouse or RUM measurements taken in this phase. Performance testing is recommended in Phase 2/10 with real device measurement.

## Phase 1 Completion: 100% (documentation)

All Phase 1 audit tasks are complete. No production code changes were made. Proposed fixes are recorded in the respective audit documents for implementation in subsequent phases.
