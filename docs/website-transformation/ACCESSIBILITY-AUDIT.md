# Phase 2.5 — Accessibility Audit (WCAG 2.2 AA)

**Date:** 2026-12-03 · Method: automated static analysis of all `src/**/*.tsx` + manual
inspection of global chrome. **No full WCAG conformance claim is made** — automated
results alone cannot establish conformance.

## Verified passing

| Check | Result |
|-------|--------|
| Skip navigation | `Layout.tsx` renders a skip link to `#main-content`; `<main id="main-content">` landmark present. |
| Image alt text | **0 images missing `alt`** across all 48 `<img>` occurrences (regex-verified). Decorative hero image uses `alt=""`. |
| Form control labeling | **0 unlabeled inputs found.** All form inputs are wrapped in shadcn `Label`/`FormField` or carry `aria-label`. The 4 regex hits were false positives: `HoneypotField` (intentionally `aria-hidden` bot trap), `ui/input.tsx` + `ui/textarea.tsx` (primitives labeled by consumers), `SupportAttachments` (file input with visible instruction text). |
| Reduced motion | Global `prefers-reduced-motion` block in `index.css` neutralizes all animations/transitions; marquee falls back to a static grid; story section renders the final coordinated state immediately. |
| Heading hierarchy | Homepage uses single H1 (hero) → H2 per section → H3 cards; no skipped levels found in audited sections. |
| Focus visibility | shadcn base components ship `focus-visible:ring-2 ring-ring` defaults; `--ring` is brand gold. |
| Landmarks | `header` / `main` / `footer` / `nav` present sitewide via Layout. |
| Keyboard nav | Mobile nav, SCALE cards, helix nodes, and story chapter dots are buttons/links with Enter/Space activation (verified in earlier phases). |

## Outstanding (requires browser/manual verification)

- Screen-reader pass (NVDA/VoiceOver) of assessments and the transformation story.
- Color-contrast measurement of muted text over imagery (tooling unavailable; tokens were
  chosen for AA contrast but ratios are unmeasured).
- Focus management audit of modal flows (ScalePreviewModal, chat widget).
- Full WCAG 2.2 AA conformance review — **not claimed**.

No accessibility code defects requiring correction were identified in this pass.
