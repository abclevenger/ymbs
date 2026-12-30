import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Guards the hero critical-CSS bridge.
 *
 * The hosting layer strips every `class`, `style` and inline <style> block from
 * the prerendered HTML, so the hero can only paint before hydration if its
 * rules arrive inside the render-blocking /assets/index-*.css bundle, keyed on
 * ids. Id selectors outrank Tailwind classes, which means the duplicated values
 * in src/index.css must stay identical to HeroSection.tsx — otherwise the hero
 * silently drifts from the design system.
 *
 * The photograph itself is owned by the <picture> element in the component, not
 * by CSS: a background-image cannot offer per-breakpoint files, so every device
 * would download the largest one. CSS owns layout and the scrims; the component
 * owns the six asset URLs.
 *
 * See docs/website-transformation/CRITICAL-CSS-CONVENTION.md.
 */
const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");
const hero = readFileSync(
  resolve(process.cwd(), "src/components/home/HeroSection.tsx"),
  "utf8",
);
const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

/**
 * Every match of `re` in `source`, as plain strings.
 *
 * `source.match(re) ?? []` types as `RegExpMatchArray | never[]`, and calling
 * `.filter()` on that union resolves to the `never[]` signature — so the
 * callback parameter is `never` and `.endsWith()` / `.includes()` stop
 * type-checking. `Array.from(matchAll(...))` is unambiguously `string[]`.
 */
const matches = (source: string, re: RegExp): string[] =>
  Array.from(source.matchAll(re), (m) => m[0]);

/** Every hero asset URL in a source file, in order. */
const heroUrls = (source: string): string[] =>
  matches(
    source,
    /https:\/\/files\.leadconnectorhq\.com\/file\/[a-f0-9]+\/[a-z0-9-]+\.(?:jpg|webp)/g,
  );

const webpUrls = heroUrls(hero).filter((url) => url.endsWith(".webp"));
const jpgUrls = heroUrls(hero).filter((url) => url.endsWith(".jpg"));

describe("hero critical CSS", () => {
  it("gives the hero section, picture, image and copy ids that survive attribute stripping", () => {
    expect(hero).toContain('id="hero-section"');
    expect(hero).toContain('id="hero-picture"');
    expect(hero).toContain('id="hero-image"');
    expect(hero).toContain('id="hero-copy"');
  });

  it("styles every hero id from the bundled stylesheet", () => {
    for (const id of [
      "#hero-section {",
      "#hero-picture {",
      "#hero-image {",
      "#hero-overlay {",
      "#hero-scrim {",
      "#hero-copy {",
      "#hero-heading {",
    ]) {
      expect(css).toContain(id);
    }
  });

  it("does not rely on an inline <style> block, which the host strips", () => {
    // Strip comments first: the explanatory note in index.html mentions the
    // tag by name, and that mention must not count as a real style block.
    const markup = html.replace(/<!--[\s\S]*?-->/g, "");
    expect(markup).not.toContain("<style");
  });

  it("lets the <picture> element own the photograph, not CSS", () => {
    // A CSS background-image would force every device to fetch one file.
    // The component must carry the sources; the stylesheet must not.
    expect(webpUrls.length).toBe(3);
    expect(jpgUrls.length).toBe(3);
    expect(css).not.toMatch(/#hero-(?:ridge|image)[\s\S]{0,200}url\(/);

    // Strip comments first: HeroSection.tsx documents *why* it carries no
    // inline backgroundImage, and that prose mentions the prop by name.
    const markup = hero.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
    expect(markup).not.toContain("backgroundImage");
  });

  it("offers WebP first and a JPEG fallback at every breakpoint", () => {
    const sources = matches(hero, /<source[\s\S]*?\/>/g);
    // Mobile and tablet each declare a WebP and a JPEG source. Desktop needs
    // only the WebP source: the <img src> below is the desktop JPEG fallback
    // and the default for any browser that matches no media query.
    expect(sources.length).toBe(5);
    for (const media of [
      "(max-width: 640px)",
      "(min-width: 641px) and (max-width: 1024px)",
    ]) {
      expect(sources.filter((s) => s.includes(media)).length).toBe(2);
    }
    expect(
      sources.filter((s) => s.includes("(min-width: 1025px)")).length,
    ).toBe(1);
    expect(hero).toContain("src={HERO_DESKTOP_JPG}");
    // WebP must precede its JPEG fallback within each breakpoint.
    const firstJpg = hero.indexOf(".jpg");
    const firstWebp = hero.indexOf(".webp");
    expect(firstWebp).toBeGreaterThan(-1);
    expect(firstWebp).toBeLessThan(firstJpg);
  });

  it("keeps the LCP image eager, high priority and sized to prevent layout shift", () => {
    expect(hero).toContain('loading="eager"');
    expect(hero).toContain("width={1920}");
    expect(hero).toContain("height={1080}");
    // Lazy loading the LCP element would delay it by definition.
    expect(hero).not.toContain('loading="lazy"');

    // React 18 warns about the camelCase prop and its types reject the
    // lowercase one, so the hint is applied to the node in an effect. The
    // authoritative priority signal is the matching preload in index.html.
    expect(hero).toContain('setAttribute("fetchpriority", "high")');
    expect(hero).toContain("ref={heroImgRef}");
    expect(hero).not.toContain("fetchPriority=");
  });

  it("uses the approved alt text", () => {
    expect(hero).toContain(
      "Sunrise over autumn mountain ridges with red foliage and morning mist.",
    );
  });

  it("matches the component's section height and alignment", () => {
    // The hero fills the viewport while it is pinned, so the sunrise can play
    // out without sliding the photograph away.
    expect(css).toContain("height: 100svh");
    expect(css).toContain("height: 100vh");
    expect(css).toContain("min-height: 640px");
    expect(css).toContain("object-fit: cover");
    expect(css).toContain("object-position: center center");
    expect(css).toContain("object-position: center 40%");
  });

  it("keeps the copy above the absolutely positioned image", () => {
    const start = css.indexOf("#hero-copy {");
    const block = css.slice(start, start + 220);
    expect(block).toContain("position: relative");
    expect(block).toContain("z-index: 10");
  });

  it("keeps the headline text-shadow", () => {
    expect(css).toContain("text-shadow: 0 2px 12px rgba(0, 0, 0, 0.4)");
  });

  it("preloads exactly the file each breakpoint selects", () => {
    const preloads = matches(html, /<link[^>]*rel="preload"[^>]*>/g);
    const imagePreloads = preloads.filter((tag) => tag.includes('as="image"'));
    expect(imagePreloads.length).toBe(3);

    // Every preloaded WebP must be a file the <picture> can actually select,
    // and every breakpoint's WebP must be preloaded. A preload for a file the
    // component never picks is a wasted request; a picked file that was never
    // preloaded is a late LCP.
    for (const tag of imagePreloads) {
      const href = tag.match(/href="([^"]+)"/)?.[1] ?? "";
      expect(webpUrls).toContain(href);
      expect(tag).toContain('type="image/webp"');
      expect(tag).toContain('fetchpriority="high"');
      expect(tag).toContain("media=");
    }
    for (const url of webpUrls) {
      expect(html).toContain(url);
    }
  });

  it("preconnects to the hero image host before the preload", () => {
    // Without this the browser pays DNS + TCP + TLS to the asset host before
    // the preloaded image can start, which measured ~150-300ms of LCP delay on
    // mobile. The preconnect must come first to be useful.
    const preconnect = html.indexOf(
      'rel="preconnect" href="https://files.leadconnectorhq.com"',
    );
    const preload = html.indexOf('rel="preload"');
    expect(preconnect).toBeGreaterThan(-1);
    expect(preload).toBeGreaterThan(preconnect);
  });
});

/**
 * The photograph ships without a sun. The sunrise is painted by two decorative
 * layers plus a scroll effect, so these assertions guard the pieces that would
 * silently break the illusion: layer order, the z-index stack that keeps the
 * copy readable, the per-crop sun coordinates, and reduced-motion behaviour.
 */
describe("hero sunrise effect", () => {
  const block = (selector: string) => {
    const start = css.indexOf(`${selector} {`);
    expect(start).toBeGreaterThan(-1);
    return css.slice(start, css.indexOf("}", start));
  };

  it("renders the sun and dawn layers as decorative siblings of the photograph", () => {
    for (const cls of ["sunset", "sunset-clip", "sunset-sun", "sunset-dusk"]) {
      expect(hero).toContain(`className="${cls}"`);
    }
    expect(hero).toContain('aria-hidden="true"');
    // Above the photograph, below the copy.
    expect(hero.indexOf("</picture>")).toBeLessThan(
      hero.indexOf('className="sunset"'),
    );
    expect(hero.indexOf('className="sunset"')).toBeLessThan(
      hero.indexOf('id="hero-copy"'),
    );
  });

  it("styles the sunrise layers from the bundled stylesheet", () => {
    expect(block(".sunset")).toContain("z-index: 1");
    expect(block(".sunset")).toContain("pointer-events: none");
    expect(block(".sunset-clip")).toContain("overflow: hidden");
    expect(block(".sunset-sun")).toContain("border-radius: 50%");
    // The page opens in deep pre-dawn blue, so the resting value is 0.85 —
    // the first paint is already tinted before the script runs.
    expect(block(".sunset-dusk")).toContain("opacity: 0.85");
  });

  it("pins the hero so the sunrise has scroll distance", () => {
    expect(block("#sunrise-pin")).toContain("height: 200vh");
    expect(block("#hero-section")).toContain("position: sticky");
    expect(block("#hero-section")).toContain("top: 0");
    // Mobile gets a shorter pin so the effect does not cost extra scrolling.
    expect(css).toContain("height: 170svh");
    // Reduced motion removes the pin entirely.
    const reduced = css.slice(css.lastIndexOf("prefers-reduced-motion"));
    expect(reduced).toContain("#sunrise-pin");
    expect(reduced).toContain("height: auto");
  });

  it("spreads a warm glow from the sun and shows a scroll cue", () => {
    expect(hero).toContain('className="sunrise-glow"');
    expect(hero).toContain('className="sunrise-cue"');
    expect(block(".sunrise-glow")).toContain("mix-blend-mode: screen");
    expect(block(".sunrise-glow")).toContain("var(--sx");
    expect(block(".sunrise-glow")).toContain("var(--sy");
    expect(block(".sunrise-cue")).toContain("animation:");
    // The cue is decorative and must not be announced.
    expect(hero).toMatch(
      /className="sunrise-cue"[\s\S]{0,120}aria-hidden="true"/,
    );
  });

  it("drives progress from the pin, not the hero", () => {
    expect(hero).toContain("pin.offsetHeight - hero.offsetHeight");
    expect(hero).toContain("pin.getBoundingClientRect().top");
    // One rAF per scroll event, and no filter on the photograph itself.
    expect(hero).toContain("if (ticking) return;");
    expect(hero).toContain("requestAnimationFrame(draw)");
    expect(hero).not.toMatch(/hero\.style\.filter/);
  });

  it("keeps the readability overlay above the sun and the copy above both", () => {
    expect(block("#hero-overlay")).toContain("z-index: 2");
    expect(block("#hero-scrim")).toContain("z-index: 2");
    expect(block("#hero-copy")).toContain("z-index: 10");
    expect(block("#hero-heading")).toContain(
      "text-shadow: 0 2px 12px rgba(0, 0, 0, 0.4)",
    );
  });

  it("carries the sun position table for all three crops", () => {
    expect(hero).toMatch(
      /desktop: \{ w: 1920, h: 1080, x: 1381, y: 226, hz: 252/,
    );
    expect(hero).toMatch(
      /tablet: \{ w: 1152, h: 1536, x: 713, y: 491, hz: 521/,
    );
    expect(hero).toMatch(/mobile: \{ w: 864, h: 1536, x: 463, y: 491, hz: 521/);
  });

  it("honours reduced motion and cleans up its listeners", () => {
    expect(hero).toContain("prefers-reduced-motion: reduce");
    expect(hero).toContain("const t = reduce ? 1 :");
    expect(hero).toContain('removeEventListener("scroll", request');
    expect(hero).toContain("cancelAnimationFrame");
  });
});
