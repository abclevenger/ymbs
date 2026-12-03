# Phase 2.5 — Lighthouse Test Results

**Date:** 2026-12-03

## Status: NOT MEASURED — tooling unavailable

Lighthouse (or equivalent) could not be executed in this environment. Per the
no-fabricated-measurements rule, **no scores are recorded or estimated.**

## What is recorded instead

- Code-level optimizations completed and verified by inspection:
  `PERFORMANCE-BASELINE.md`, `IMAGE-OPTIMIZATION-AUDIT.md`, `BUNDLE-ANALYSIS.md`.
- Targets to validate: LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms, mobile perf 90+, desktop 95+,
  accessibility 100, best-practices 95+, SEO 100.
- Measurement procedure for the next session: run Lighthouse mobile + desktop against
  production (3 runs each, median recorded), after the Cloudflare Worker deployment so
  TTFB/headers reflect final infrastructure. Distinguish lab results from CrUX field data.

## Known factors that will cap scores regardless of optimization

- ~~Single-bundle JS (~70 synchronous route imports)~~ — **RESOLVED**: route-level
  `React.lazy` code splitting now implemented and verified (see `BUNDLE-ANALYSIS.md`).
- Google Fonts stylesheet (only render-blocking external CSS).
- Third-party scripts (GTM, TrailGuide, chat widget) — async but add main-thread work.
- Static-host TTFB until edge routing/headers are deployed.
