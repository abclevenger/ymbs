# Phase 2.5 — Bundle Analysis

**Date:** 2026-12-03 · **Updated:** 2026-12-03 (code splitting verified)

## Current State — Code Splitting Implemented

`src/App.tsx` uses `React.lazy()` for all ~70 route components, wrapped in `<Suspense>`.
Only the critical path is synchronous: `Index` (homepage), `NotFound` (404 shell), and
`Layout` (header/footer shell). All assessment, dashboard, portal, support, case study,
blog, and service/solution pages are code-split and load on demand.

The `RouteFallback` component provides a branded loading state (spinner + `role="status"`)
during chunk download, preventing layout shift or a flash of wrong content.

### Verification
- Route-sync regression test: **22/22 pass** — lazy imports do not weaken the edge route
  registry safeguard (Phase 5.1).
- Legacy redirect handler: `LegacyRedirectHandler` remains synchronous (not lazy) so
  redirect-before-render behavior is preserved.
- Full regression suite: **194/194 pass**.

## Identified Opportunities (all resolved)

| Opportunity | Impact | Status |
|-------------|--------|--------|
| Route-level `React.lazy` code splitting | High — homepage bundle drops substantially | **DONE — implemented and verified** |
| Heavy visualization components (`ElevationDashboard`, `ROICalculator`, `SeoRoiCalculator`) | High — only needed on 2–3 routes | **DONE — covered by route-level splitting** |
| Assessment components (26-question SCALE flow, three sub-assessments) | High — largest interactive payloads | **DONE — covered by route-level splitting** |
| Duplicate dependencies | None found — single `framer-motion`, single chart lib, no duplicated icon packs | N/A |
| Tree-shaking of `lucide-react` | Already tree-shaken (named imports) | N/A |
| Third-party scripts (GTM, TrailGuide, chat widget) | All loaded async; chat widget is deferred by its loader | No change — TrailGuide social-proof issue tracked separately |

## Third-Party Overhead

- **Google Fonts stylesheet** (`index.html`): the only render-blocking external CSS. Preconnects
  were added in the initial Phase 2.5 pass; self-hosting fonts would eliminate the third-party
  round-trip but is deferred pending licensing/privacy evaluation (`DECISION-LOG`).
- **GTM / TrailGuide / chat widget:** async, non-blocking. TrailGuide's fabricated social-proof
  notifications remain an open external provider-configuration blocker.

## Measurement Limitation

No bundle-size reporting tooling (`rollup-plugin-visualizer` or equivalent) is installed, and
adding it is a dependency decision. Actual before/after chunk sizes should be recorded with
measurement enabled in a future session. **No bundle sizes are estimated or invented here.**
