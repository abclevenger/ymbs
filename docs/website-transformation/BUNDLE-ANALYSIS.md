# Phase 2.5 — Bundle Analysis

**Date:** 2026-12-03

## Current State

`src/App.tsx` synchronously imports **~70 route components**. Vite therefore emits a single application chunk containing every page: assessments (Cyber, Tech, SEO, System Health, SCALE), dashboards (Analytics, AssessmentDashboard), the client portal (Elevation + ElevationDashboard + ROICalculator), support, case studies, blog, and all service/solution pages are all downloaded before the homepage can hydrate.

## Identified Opportunities

| Opportunity | Impact | Status |
|-------------|--------|--------|
| Route-level `React.lazy` code splitting | High — homepage bundle would drop substantially; assessment/portal/dashboard code deferred until navigation | **PENDING — deferred to a dedicated reviewed change** |
| Heavy visualization components (`ElevationDashboard`, `ROICalculator`, `SeoRoiCalculator`) | High — only needed on 2–3 routes | Covered by route-level splitting |
| Assessment components (26-question SCALE flow, three sub-assessments) | High — largest interactive payloads | Covered by route-level splitting |
| Duplicate dependencies | None found — single `framer-motion`, single chart lib, no duplicated icon packs | N/A |
| Tree-shaking of `lucide-react` | Already tree-shaken (named imports) | N/A |
| Third-party scripts (GTM, TrailGuide, chat widget) | All loaded async; chat widget is deferred by its loader | No change — TrailGuide social-proof issue tracked separately |

## Why Code Splitting Was Deferred

Converting `App.tsx` to `React.lazy` is not a mechanical change in this codebase:

1. `src/test/route-sync.test.ts` validates that application routes stay synchronized with the edge route registry (`src/lib/routes.ts`) — the Phase 5.1 safeguard that prevents soft-404 regressions. Lazy imports change how routes resolve and the test's assumptions must be re-verified, not weakened.
2. `LegacyRedirectHandler` and the blog-host route split depend on synchronous route availability for redirect-before-render behavior; lazy boundaries can introduce a flash of the wrong shell on legacy URLs.
3. The change touches ~70 import sites in one file that exceeds in-place edit limits and requires a structural refactor.

Per the workstream rules ("do not weaken safeguards", "keep changes reviewable"), this is documented as the highest-value outstanding optimization and should be executed as its own reviewed change with the route-sync suite green before and after.

## Third-Party Overhead

- **Google Fonts stylesheet** (`index.html`): the only render-blocking external CSS. Preconnects were added in the initial Phase 2.5 pass; self-hosting fonts would eliminate the third-party round-trip but is deferred pending licensing/privacy evaluation (`DECISION-LOG`).
- **GTM / TrailGuide / chat widget:** async, non-blocking. TrailGuide's fabricated social-proof notifications remain an open external provider-configuration blocker.

## Measurement Limitation

No bundle-size reporting tooling (`rollup-plugin-visualizer` or equivalent) is installed, and adding it is a dependency decision. Actual before/after chunk sizes will be recorded when code splitting is implemented with measurement enabled. **No bundle sizes are estimated or invented here.**
