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
 * See docs/website-transformation/CRITICAL-CSS-CONVENTION.md.
 */
const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");
const hero = readFileSync(
  resolve(process.cwd(), "src/components/home/HeroSection.tsx"),
  "utf8",
);
const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

const ridgeUrl = (source: string) => {
  const match = source.match(
    /https:\/\/assets\.cdn\.filesafe\.space\/[^"')\s]+\.jpeg/,
  );
  return match?.[0];
};

describe("hero critical CSS", () => {
  it("gives the hero section, ridge and copy ids that survive attribute stripping", () => {
    expect(hero).toContain('id="hero-section"');
    expect(hero).toContain('id="hero-ridge"');
    expect(hero).toContain('id="hero-copy"');
  });

  it("styles all three ids from the bundled stylesheet", () => {
    expect(css).toContain("#hero-section {");
    expect(css).toContain("#hero-ridge {");
    expect(css).toContain("#hero-copy {");
  });

  it("does not rely on an inline <style> block, which the host strips", () => {
    // Strip comments first: the explanatory note in index.html mentions the
    // tag by name, and that mention must not count as a real style block.
    const markup = html.replace(/<!--[\s\S]*?-->/g, "");
    expect(markup).not.toContain("<style");
  });

  it("uses the same ridge image URL in the component and the critical CSS", () => {
    const inComponent = ridgeUrl(hero);
    const inCss = ridgeUrl(css);
    expect(inComponent).toBeTruthy();
    expect(inCss).toBe(inComponent);
  });

  it("matches the component's mobile and desktop opacity", () => {
    expect(hero).toContain("opacity-35");
    expect(hero).toContain("md:opacity-55");
    expect(css).toContain("opacity: 0.35");
    expect(css).toContain("opacity: 0.55");
  });

  it("matches the component's section padding and background", () => {
    expect(hero).toContain("pt-28");
    expect(hero).toContain("pb-16");
    expect(hero).toContain("md:pt-32");
    expect(hero).toContain("md:pb-20");
    expect(css).toContain("padding: 7rem 1.5rem 4rem");
    expect(css).toContain("padding: 8rem 1.5rem 5rem");
    // bg-dark-section resolves to #0B1D33
    expect(css).toContain("#0b1d33");
  });

  it("keeps the copy above the absolutely positioned ridge", () => {
    const start = css.indexOf("#hero-copy {");
    const block = css.slice(start, start + 220);
    expect(block).toContain("position: relative");
    expect(block).toContain("z-index: 10");
  });

  it("keeps the LCP image preloaded at high priority", () => {
    expect(html).toMatch(/rel="preload"[\s\S]{0,200}as="image"/);
    expect(html).toMatch(/fetchpriority="high"/);
  });

  it("preconnects to the hero image host before the preload", () => {
    // Without this the browser pays DNS + TCP + TLS to the asset host before
    // the preloaded image can start, which measured ~150-300ms of LCP delay on
    // mobile. The preconnect must come first to be useful.
    const preconnect = html.indexOf(
      'rel="preconnect" href="https://assets.cdn.filesafe.space"',
    );
    const preload = html.indexOf('rel="preload"');
    expect(preconnect).toBeGreaterThan(-1);
    expect(preload).toBeGreaterThan(preconnect);
  });
});
