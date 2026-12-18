import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Guards the hero critical-CSS bridge.
 *
 * The hosting layer strips every class/style attribute from the prerendered
 * HTML, so the hero can only paint before hydration if index.html carries
 * id-based rules. Id selectors outrank Tailwind classes, which means the
 * duplicated values in index.html must stay identical to HeroSection.tsx —
 * otherwise the hero silently drifts from the design system.
 */
const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
const hero = readFileSync(
  resolve(process.cwd(), "src/components/home/HeroSection.tsx"),
  "utf8",
);

const ridgeUrl = (source: string) => {
  const match = source.match(
    /https:\/\/assets\.cdn\.filesafe\.space\/[^"')\s]+\.jpeg/,
  );
  return match?.[0];
};

describe("hero critical CSS", () => {
  it("gives the hero section and ridge an id that survives attribute stripping", () => {
    expect(hero).toContain('id="hero-section"');
    expect(hero).toContain('id="hero-ridge"');
  });

  it("styles both ids from index.html", () => {
    expect(html).toContain("#hero-section {");
    expect(html).toContain("#hero-ridge {");
  });

  it("uses the same ridge image URL in the component and the critical CSS", () => {
    const inComponent = ridgeUrl(hero);
    const inHtml = ridgeUrl(html);
    expect(inComponent).toBeTruthy();
    expect(inHtml).toBe(inComponent);
  });

  it("matches the component's mobile and desktop opacity", () => {
    expect(hero).toContain("opacity-35");
    expect(hero).toContain("md:opacity-55");
    expect(html).toContain("opacity: 0.35");
    expect(html).toContain("opacity: 0.55");
  });

  it("matches the component's section padding and background", () => {
    expect(hero).toContain("pt-28");
    expect(hero).toContain("pb-16");
    expect(hero).toContain("md:pt-32");
    expect(hero).toContain("md:pb-20");
    expect(html).toContain("padding: 7rem 1.5rem 4rem");
    expect(html).toContain("padding: 8rem 1.5rem 5rem");
    // bg-dark-section resolves to #0B1D33 in src/index.css
    expect(html).toContain("#0b1d33");
  });

  it("keeps the LCP image preloaded at high priority", () => {
    expect(html).toMatch(/rel="preload"[\s\S]{0,200}as="image"/);
    expect(html).toMatch(/fetchpriority="high"/);
  });
});
