import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { blogPosts } from "@/lib/blogPosts";

/**
 * Guards the /insights/ sitemap against drift. A sitemap entry without a
 * published article is a soft 404; a published article without an entry is
 * invisible to crawlers. Both are caught here.
 */
const sitemap = readFileSync("public/sitemap.xml", "utf8");

const sitemapInsights = [
  ...sitemap.matchAll(/<loc>https:\/\/ymbs\.pro\/insights\/([^<]+)<\/loc>/g),
].map((m) => m[1]);

const publishedSlugs = blogPosts.map((p) => p.slug);

describe("insights sitemap parity", () => {
  it("lists every published article", () => {
    const missing = publishedSlugs.filter((s) => !sitemapInsights.includes(s));
    expect(missing).toEqual([]);
  });

  it("only lists articles that are actually published", () => {
    const orphans = sitemapInsights.filter((s) => !publishedSlugs.includes(s));
    expect(orphans).toEqual([]);
  });

  it("does not repeat a URL", () => {
    expect(new Set(sitemapInsights).size).toBe(sitemapInsights.length);
  });

  it("uses absolute https canonical URLs on the primary host", () => {
    for (const slug of sitemapInsights) {
      expect(slug).not.toMatch(/^https?:|^\/|\.html$/);
      expect(slug).not.toMatch(/\s/);
    }
  });

  it("keeps the library at the 50-article target", () => {
    expect(publishedSlugs.length).toBeGreaterThanOrEqual(50);
  });
});
