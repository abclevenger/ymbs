# Phase 2.5 — Performance Baseline

**Date:** 2026-12-03 · **Updated:** 2026-12-03 (code splitting verified) · **Baseline:** current implementation (no historical field data exists)

## Measurement limitation (recorded, not estimated)

No Lighthouse, CrUX, or RUM tooling is available in this environment. **No performance
scores are invented.** The items below are code-level facts verified by inspection; all
numeric targets remain unmeasured until browser tooling or production field data
(CrUX / GSC Core Web Vitals) is available.

## Verified code-level facts

| Area | Status | Evidence |
|------|--------|----------|
| Font loading | Improved | CSS `@import` removed; `preconnect` + stylesheet in `index.html` (fonts discovered at parse time). Google Fonts stylesheet remains the only render-blocking external CSS. |
| LCP image | Improved | Hero background: `loading="eager"` + `fetchPriority="high"` + explicit `width`/`height`. |
| Below-fold images | Improved | 7 images converted to `loading="lazy" decoding="async"` with explicit dimensions (see IMAGE-OPTIMIZATION-AUDIT.md). |
| Code splitting | **Implemented & verified** | `App.tsx` uses `React.lazy()` for all ~70 routes + `<Suspense>`; only Index/NotFound/Layout synchronous. Route-sync test 22/22 pass. Homepage no longer ships assessment/dashboard/portal code. |
| Third-party scripts | Async | GTM, TrailGuide pixel, LeadConnector chat widget all load async; not render-blocking. |
| CLS risk | Low | Explicit dimensions on hero + lazy images; marquee uses fixed card widths inside `overflow-hidden`. |

## Targets (unmeasured — goals, not results)

LCP ≤ 2.5s · CLS ≤ 0.1 · INP ≤ 200ms · Lighthouse mobile 90+ / desktop 95+ / a11y 100 / SEO 100.

## Next measurement step

Run Lighthouse (mobile + desktop, 3 runs each) against production after the Cloudflare
Worker deployment, and record CrUX field data once available. Update
LIGHTHOUSE-TEST-RESULTS.md with actual numbers only.
