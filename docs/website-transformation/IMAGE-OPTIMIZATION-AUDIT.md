# Phase 2.5 — Image Optimization Audit

**Date:** 2026-12-03 · **Baseline:** 194/194 tests passing

## Method

Grepped all `<img` occurrences across `src/` (48 tags in 22 files). For each, verified: `loading`, `decoding`, explicit `width`/`height`, meaningful `alt`, and whether it is an LCP candidate (above-the-fold hero imagery must NOT be lazy-loaded).

## Findings & Corrections Applied

| File | Image | Before | After |
|------|-------|--------|-------|
| `src/components/home/HeroSection.tsx` | Hero mountain background (LCP) | `loading="eager"` + `fetchPriority="high"` + width/height (Phase 2.5 initial pass) | Correct — intentionally NOT lazy-loaded |
| `src/components/home/ScaleSection.tsx` | Michelle headshot | No lazy/decoding/dimensions | `loading="lazy" decoding="async" width height` |
| `src/components/home/TeamSection.tsx` | 4 team headshots | No lazy/decoding/dimensions | Same treatment applied |
| `src/components/home/WhoWeServe.tsx` | 4 audience images | No lazy/decoding/dimensions | Same treatment applied |
| `src/pages/FractionalCOO.tsx` | Thania headshot | No lazy/decoding/dimensions | Same treatment applied |
| `src/pages/Technology.tsx` | Ashley headshot | No lazy/decoding/dimensions | Same treatment applied |
| `src/pages/Elevation.tsx` | AI dashboard image + video thumbnail | No lazy/decoding/dimensions | Same treatment applied |
| `src/components/home/ClientsBar.tsx` | 9 client logos | Already lazy + dimensions | No change needed |
| Blog/Insights/team profile pages | Article & profile imagery | Already lazy + dimensions | No change needed |

## Verified Correct (no action)

- Hero LCP image: eager + high priority — correct per "do not lazy-load the primary LCP image."
- All corrected images are below-the-fold on their pages, so lazy loading does not harm LCP.
- Explicit `width`/`height` on corrected images prevents CLS from late image load.

## Outstanding / Flagged

1. **Format:** Source images are served from `filesafe.space` / `ymbs.pro/assets` as JPEG/PNG/WebP as uploaded. No build-time image pipeline (e.g. `vite-imagetools`) is installed; adding one is a dependency decision requiring approval. WebP/AVIF conversion and responsive `srcset` remain **PENDING — requires dependency approval**.
2. **Compression:** Cannot re-compress brand-approved imagery without risking quality on approved assets; flagged for business-owner decision rather than applied.
3. **`srcset`/responsive sizing:** Not applied to corrected images because intrinsic display sizes are CSS-controlled and single-resolution sources are used; revisit if multi-resolution assets become available.

## Regression Evidence

- Full suite after corrections: **194/194 pass** (9 test files).
