import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { noIndexRoutes } from "@/lib/routes";

/**
 * Guards the explicit robots directive and the intentionally non-indexable
 * routes.
 *
 * Background: the host serves a bare SPA shell (no <title>, no canonical) with
 * HTTP 200 for any path without a prerendered file. SEOHead therefore always
 * emits an explicit robots meta — `index, follow` by default — so a valid page
 * that ever falls back to the shell reasserts its indexability after hydration.
 *
 * The risk this test protects against is the inverse: that the always-on
 * directive silently makes a genuinely private route indexable. Every route in
 * `noIndexRoutes` must (a) render a page that passes `noIndex`, (b) be absent
 * from the sitemap, and (c) be wired in the router. And the shared shell must
 * never carry a global noindex, which would deindex all valid pages.
 */

const read = (p: string) => readFileSync(resolve(p), "utf8");

/** Route → the page component that must pass `noIndex`. */
const NO_INDEX_PAGE_MAP = new Map<string, string>([
  ["/analytics-dashboard", "src/pages/AnalyticsDashboard.tsx"],
  ["/assessments/dashboard", "src/pages/AssessmentDashboard.tsx"],
  ["/assessments/results", "src/pages/AssessmentResults.tsx"],
]);

describe("robots directive", () => {
  it("SEOHead always emits a robots meta with both branches", () => {
    const src = read("src/components/SEOHead.tsx");
    expect(src).toContain('name="robots"');
    expect(src).toContain('"noindex, nofollow"');
    expect(src).toContain('"index, follow"');
    // The directive must be unconditional — not nested inside `noIndex &&`.
    expect(src).not.toMatch(/\{\s*noIndex\s*&&\s*\(\s*<meta\s+name="robots"/);
  });

  it("the shared shell carries no global noindex", () => {
    const shell = read("index.html");
    expect(shell).not.toMatch(/<meta[^>]+name=.robots.[^>]*noindex/i);
  });

  it("every noindex route is wired in the router", () => {
    const app = read("src/App.tsx");
    for (const route of noIndexRoutes) {
      expect(app, `${route} missing from App.tsx`).toContain(`path="${route}"`);
    }
  });

  it("every noindex route renders a page that passes noIndex", () => {
    for (const route of noIndexRoutes) {
      const page = NO_INDEX_PAGE_MAP.get(route);
      expect(page, `no page mapped for ${route}`).toBeTruthy();
      const src = read(page);
      // `noIndex` must appear as a bare JSX prop, not as `noIndex={false}`.
      expect(src, `${page} does not pass noIndex`).toMatch(/^\s*noIndex\s*$/m);
    }
  });

  it("no noindex route appears in the sitemap", () => {
    const sitemap = read("public/sitemap.xml");
    for (const route of noIndexRoutes) {
      expect(sitemap, `${route} is in the sitemap`).not.toContain(
        `<loc>https://ymbs.pro${route}</loc>`,
      );
    }
  });

  it("the sitemap has no duplicate URLs", () => {
    const locs = [
      ...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g),
    ].map((m) => m[1]);
    expect(locs.length).toBeGreaterThan(100);
    expect(new Set(locs).size).toBe(locs.length);
  });
});
