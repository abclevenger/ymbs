# Critical CSS Convention — Prerendered HTML on This Host

**Status:** Active. Read this before changing `index.html`, `src/index.css`, or the homepage hero.

## The hosting limitation

The published site is prerendered: the initial HTML response already contains the
full page markup, so crawlers and first paint do not wait for JavaScript. However,
the hosting layer **rewrites the prerendered HTML on the way out** and strips:

- every `class` attribute
- every `style` attribute
- every inline `<style>` block
- every inline `<script>` block

Verified against the published response: 0 occurrences of `class=`, 0 occurrences
of `style=`, and a single `<script>` tag (the JSON-LD block, which is
`type="application/ld+json"` and therefore not executable).

**`id` attributes survive.** So do `<link>` tags in `<head>`.

## Why this matters

Tailwind classes live in `class` attributes. If above-the-fold styling depends
only on Tailwind, the browser receives unstyled markup and cannot paint the hero
until React downloads, hydrates, and re-applies the classes. Measured on the
published site in December 2026: FCP 0.9s, LCP 5.7s — the entire 4.8s gap was
element render delay, not network.

## The convention

Above-the-fold styling that must paint before hydration is expressed **twice**:

1. **Tailwind classes** in the React component (the source of truth for the
   hydrated app, and for local development where nothing is stripped).
2. **Id-keyed rules** in `src/index.css`, which Vite bundles into the
   render-blocking `/assets/index-*.css` file. That file is a `<link>` in
   `<head>`, so it survives the rewrite and applies at HTML parse time.

Id selectors (specificity 1-0-0) outrank Tailwind utility classes (0-1-0), so the
duplicated values must stay **identical** or the hero silently drifts from the
design system. `src/test/hero-critical-css.test.ts` enforces the match.

### Rules

- **Stable ids only.** Never rename `#hero-section`, `#hero-ridge`, or
  `#hero-copy` without updating `src/index.css` and the regression test.
- **Do not put critical CSS in `index.html`.** Inline `<style>` blocks are
  stripped. This was the original implementation and it silently failed in
  production while passing every local test.
- **Scope narrowly.** Only above-the-fold elements that measurably block first
  paint get id-keyed rules. Do not duplicate the stylesheet or convert the app to
  id-based styling.
- **Keep responsive breakpoints in sync.** The `@media (min-width: 768px)` block
  in `src/index.css` mirrors the component's `md:` variants.
- **Keep theme behaviour out of it.** These rules use literal brand values
  (navy `#0b1d33`, white text) because the hero is a fixed dark section in both
  themes. Do not add `dark:` equivalents.
- **Hydration consistency.** The component must render the same values the
  critical CSS applies, so React's first paint matches the pre-hydration paint.
  No `opacity: 0` entry animations on the LCP element — a fade-in makes the
  browser record LCP only when the fade completes.
- **No duplicate image downloads.** The hero photo is a CSS `background-image`
  referenced by the same URL in both places; the `<link rel="preload">` in
  `index.html` warms it once.

## Local tests cannot prove this

`npm run test` and `npm run build` run against an unstripped HTML file, so they
pass even when the production rewrite breaks the page. Any change to the hero or
to `index.html` must be verified against the **published** response:

```bash
curl -s https://ymbs.pro/ | grep -c 'class='
curl -s https://ymbs.pro/ | grep -o '<style' | wc -l
curl -s https://ymbs.pro/ | grep -o 'assets/index-[^"]*\.css'
```

Expected: `0`, `0`, and one stylesheet path. Then confirm the hero renders with
JavaScript disabled.

## Sitewide exposure

The same stripping affects every prerendered route, but only the homepage hero
has a measured first-paint dependency. Other routes paint their text content from
the prerendered markup (text does not need CSS to be present in the DOM) and
their layout settles on hydration. Do not add critical CSS elsewhere without a
measured LCP or FCP regression to justify it.

## If the host stops stripping attributes

Remove the id-keyed rules from `src/index.css`, delete
`src/test/hero-critical-css.test.ts`, and keep the ids (they are harmless and
useful as test hooks). Re-measure before assuming the change is safe.
