# Phase 2.5 — Performance Budget

**Date:** 2026-12-03

Budgets below are **thresholds to enforce**, derived from the Phase 1 targets (LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms) and the current architecture. They are intentionally conservative until first measurement; they are NOT claimed measurements.

| Budget | Threshold | Rationale | Enforcement |
|--------|-----------|-----------|-------------|
| Initial JS (route-shared chunk) | ≤ 300 KB gzipped | Homepage must hydrate fast on mid-range mobile | Check at code-splitting implementation |
| Total JS (all chunks) | ≤ 1.2 MB gzipped | ~70 routes currently in one chunk; budget applies post-split | Bundle report |
| Critical CSS | ≤ 75 KB gzipped | Tailwind output + design tokens | Build report |
| Homepage image payload (initial viewport) | ≤ 500 KB | Hero LCP image + above-fold imagery | Network trace |
| Font requests | ≤ 2 families, ≤ 8 weights total | Playfair Display + Montserrat currently at 13 weight variants — candidate for trimming | Network trace |
| Third-party requests (homepage) | ≤ 6 (GTM, TrailGuide, chat widget, fonts ×2) | Each additional script taxes INP | Network trace |
| Route-level chunk | ≤ 250 KB gzipped each | Keeps lazy navigation snappy | Bundle report |
| CLS | ≤ 0.1 | Explicit width/height now on corrected images | Lighthouse |
| LCP | ≤ 2.5s | Hero image is eager + high priority | Lighthouse |

## Known Constraint

Static hosting without edge headers means third-party scripts (TrailGuide, chat widget) cannot be deferred conditionally by route without code changes; the chat widget loader is already deferred by its own bootstrap. TrailGuide social-proof remains an external blocker.

## Enforcement

No CI performance gate exists in this environment; budgets are enforced at review time using the bundle report and network traces recorded in `LIGHTHOUSE-TEST-RESULTS.md` once measurement tooling is available. **No performance scores are claimed without measurement.**
