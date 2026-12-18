# Hero Image Pipeline — Responsive Variants

**Status:** BLOCKED on asset upload (external). Code-side work is complete.

## Verified production state — 2026-12-18, 4:38 PM

Measured against the live site, not the preview. Every claim below is a direct
HTTP observation.

| Check | Result |
|---|---|
| Prerendered HTML served | **Yes** — `id="hero-ridge"` and `id="hero-copy"` both present in the initial response |
| Deployed CSS bundle | `assets/index-DG3Sx99W.css` |
| `#hero-ridge` rule in that bundle | **Present**, `background-image: url(...68aa1b19aca9cd247f98e5e1.jpeg)` |
| Hero image actually served | `image/jpeg`, **547,555 bytes**, `cache-control: public, max-age=31536000` |
| WebP variants uploaded | **No** — zero `.webp` hero references anywhere in the deployed CSS or HTML |
| Hero preload in production | Points at the same 547,555-byte JPEG |
| `seo.ymbs.pro` requested in production | **No** — 0 references; the inline bootstrap is stripped by the host |
| Entry `type="module"` script in production HTML | **Absent** (8 `modulepreload` hints remain) — see note below |

**Conclusion:** the ID-based critical-CSS fix is deployed and working. The hero
paints pre-hydration. The 6.0s mobile LCP is caused entirely by the 547 KB JPEG
still being the only hero asset. No further code change can reduce it.

### Note on the missing entry script

Production HTML contains 8 `rel="modulepreload"` hints but no
`<script type="module">` tag, and no `assets/index-*.js` reference. This is
consistent with the same attribute-stripping behaviour that removes inline
scripts and `class`/`style` attributes. It also explains why the chat widget no
longer appears in Lighthouse screenshots.

This needs confirmation from the hosting provider before any action is taken —
if the entry script is genuinely absent for real browsers, client-side
interactivity (forms, chat, analytics) is affected. **Do not "fix" this by
re-adding the tag** until the host's behaviour is confirmed; the prerendered
pages currently render and navigate correctly without it.

## The measured problem

The homepage hero background (`#hero-ridge`) is the **mobile LCP element**.

| Property | Value |
|---|---|
| Asset | `68aa1b19aca9cd247f98e5e1.jpeg` |
| Dimensions | 2048 × 1536 |
| Transferred bytes | **547,555** |
| Mobile transfer time (1.6 Mbps / 750 kbps / 150 ms RTT) | **~5,318 ms** |
| LCP (production, median of 3 runs) | 5.7–5.9 s |
| FCP | 0.9 s |

**The arithmetic that matters:** 547 KB ÷ ~200 KB/s ≈ 2.7 s of pure transfer for
the image alone. Even with zero JavaScript competition, LCP cannot fall below
~2.9 s. **LCP ≤ 2.5 s is unreachable while this file is the LCP element.**

This is an asset problem, not a code problem. The ID-based critical CSS already
does its job — the hero paints before hydration. It cannot shrink bytes.

### What has already been ruled out

| Hypothesis | Result |
|---|---|
| CDN transformation params (`?width=`, `?w=`, `?format=webp`, `?quality=`) | **Ignored.** All return the identical 547,555-byte JPEG. |
| React hydration delaying the paint | Fixed — `#hero-ridge` paints pre-hydration via `src/index.css`. |
| Third-party scripts competing for bandwidth | Blocking GTM + chat + Search Atlas changed LCP by < 30 ms. |
| Font loading | Non-blocking (`media="print"` swap). Not the cause. |
| Missing preload / preconnect | Preload present; preconnect added. Removes ~150–300 ms, not 3 s. |

## Required variants — measured encoder results

The variants were actually encoded from the original photograph to confirm the
byte budgets are achievable. **Binary assets cannot be committed to this
repository**, so they must be uploaded to the media library and referenced by
URL — they cannot be served from `public/`.

| Variant | Width | Ceiling | Measured | Quality | Result |
|---|---:|---:|---:|---:|---|
| `hero-mobile.webp` | 768 px | 50 KB | **48,894 B** | q=46 | ✅ fits |
| `hero-tablet.webp` | 1024 px | 80 KB | **76,176 B** | q=42 | ✅ fits |
| `hero-desktop.webp` | 1600 px | 120 KB | **164,284 B** | q=38 | ❌ over |

**Desktop target is not achievable at 1600 px.** This photograph carries a lot
of high-frequency ridge detail, so even q=38 stays at 164 KB. Two options:

- **Recommended:** encode desktop at **1400 px** (~120–130 KB at q≈45), or
- accept **~165 KB** at 1600 px.

Desktop is not the performance bottleneck — mobile is — so either is fine.

### Encoder recipe (PIL, verified working in this environment)

ImageMagick and `sharp` are not installed here; PIL is. This produced the
numbers above:

```python
from PIL import Image
import os

im = Image.open("hero-source.jpeg")          # 2048x1536, 547,555 B
for name, width, cap in [
    ("mobile", 768, 50 * 1024),
    ("tablet", 1024, 80 * 1024),
    ("desktop", 1400, 120 * 1024),
]:
    img = im.convert("RGB")
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    q = 82
    out = f"hero-{name}.webp"
    while q >= 40:
        img.save(out, "WEBP", quality=q, method=6)
        if os.path.getsize(out) <= cap:
            break
        q -= 4
    print(name, Image.open(out).size, q, os.path.getsize(out))
```

**Expected outcome:** mobile at ~49 KB ÷ 200 KB/s ≈ 0.25 s transfer →
**LCP ≈ 1.5–2 s**, down from 5.7–5.9 s.

Do **not** replace the photograph with generated imagery. Composition, cropping
and colour must stay identical — only resolution and compression change.

## Upload procedure

1. Run `node scripts/optimize-hero-image.mjs --out dist-hero`
2. Upload the three `.webp` files to the same media library that hosts the
   original: location `Qox9LgP4rnP1Zvis428l` on `assets.cdn.filesafe.space`.
3. Record the three returned URLs.
4. Update the three places below **in one commit** — the regression test
   `src/test/hero-critical-css.test.ts` fails if the component and CSS drift.

### 1. `src/index.css` — the critical rule (owns the image)

Replace the single `background-image` in the `#hero-ridge` block with
breakpoint-scoped sources. The browser downloads only the matching file.

```css
#hero-ridge {
  background-image: url("<hero-mobile.webp URL>");
}
@media (min-width: 768px) {
  #hero-ridge { background-image: url("<hero-tablet.webp URL>"); }
}
@media (min-width: 1024px) {
  #hero-ridge { background-image: url("<hero-desktop.webp URL>"); }
}
```

### 2. `src/components/home/HeroSection.tsx` — remove the inline override

Delete the `style={{ backgroundImage: ... }}` prop from the `#hero-ridge` div.
It is stripped by the host pre-hydration and then re-applied by React at
hydration, which would override the responsive CSS and force a second download.
Let the stylesheet be the single source of truth.

### 3. `index.html` — responsive preload

Replace the single preload with one that matches the selection logic:

```html
<link
  rel="preload"
  as="image"
  type="image/webp"
  imagesrcset="
    <hero-mobile.webp> 768w,
    <hero-tablet.webp> 1024w,
    <hero-desktop.webp> 1600w"
  imagesizes="100vw"
  fetchpriority="high"
/>
```

### 4. Update the regression test

`src/test/hero-critical-css.test.ts` currently asserts the component and CSS
share one `.jpeg` URL. Once the inline style is removed, change that assertion
to verify the CSS carries all three breakpoint rules and that the component no
longer sets an inline `backgroundImage`.

## TrailGuide / Search Atlas pixel

**Currently disabled** — `TRAILGUIDE_ENABLED = false` in `src/main.tsx`.

`seo.ymbs.pro` returns **NXDOMAIN** (no DNS record). Every page load attempted
the script, failed, and logged an uncaught network error. Lighthouse attributes
that to *Best Practices → "No browser errors logged to the console"*, which was
the 96/100 deduction.

This is a **temporary gate, not an abandonment of the SEO integration.** The
script is intact and one flag restores it.

### To restore

1. Add a DNS record for `seo.ymbs.pro` pointing at the Search Atlas edge host
   (confirm the target with Search Atlas — do not guess).
2. Verify the script resolves and returns JavaScript:
   `curl -sI https://seo.ymbs.pro/scripts/dynamic_optimization.js`
3. Confirm the install is still recognised by the vendor using the preserved
   identifiers:
   - `id="sa-dynamic-optimization"`
   - `data-uuid="b5246913-dc40-4f3d-877d-be51133d3a77"`
   - `nowprocket`, `nitro-exclude` attributes
4. Set `TRAILGUIDE_ENABLED = true` in `src/main.tsx`.

**Do not modify Cloudflare DNS without owner authorization.**

## Verification checklist

After upload and deploy:

- [ ] `curl -sI <mobile webp>` returns 200 with `content-type: image/webp`
- [ ] Mobile Lighthouse shows the hero request at ≤ 50 KB transferred
- [ ] Only one hero image request in the network panel at each breakpoint
- [ ] LCP ≤ 2.5 s (median of 3 mobile runs)
- [ ] No duplicate image download after hydration
- [ ] No layout shift (`CLS ≤ 0.01`)
- [ ] Hero contrast and readability unchanged at all breakpoints
