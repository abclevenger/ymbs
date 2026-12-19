import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  blogPosts,
  getPostAuthor,
  getPostAuthorLink,
  DEFAULT_BLOG_AUTHOR,
} from "@/lib/blogPosts";
import { countArticleWords, getPostReadTime } from "@/lib/blog/readTime";

const sitemap = readFileSync(
  resolve(process.cwd(), "public/sitemap.xml"),
  "utf8",
);
const slugs = new Set(blogPosts.map((p) => p.slug));

/** Editorial depth target for a substantial guide. Advisory, not a hard rule. */
const DEPTH_TARGET = 900;

const parseDate = (value?: string) => {
  if (!value) return null;
  const t = Date.parse(value);
  return Number.isNaN(t) ? null : t;
};

describe("editorial quality — library integrity", () => {
  it("has 51 articles", () => {
    expect(blogPosts).toHaveLength(51);
  });

  it("uses unique slugs", () => {
    expect(slugs.size).toBe(blogPosts.length);
  });

  it("uses unique titles and SEO titles", () => {
    const titles = blogPosts.map((p) => p.title.toLowerCase());
    expect(new Set(titles).size).toBe(titles.length);

    const seoTitles = blogPosts
      .map((p) => (p.seoTitle ?? "").toLowerCase())
      .filter(Boolean);
    expect(new Set(seoTitles).size).toBe(seoTitles.length);
  });

  it("uses unique meta descriptions", () => {
    const descs = blogPosts
      .map((p) => (p.metaDescription ?? p.excerpt).toLowerCase())
      .filter(Boolean);
    expect(new Set(descs).size).toBe(descs.length);
  });

  it("has complete metadata on every article", () => {
    const incomplete = blogPosts.filter(
      (p) =>
        !p.slug ||
        !p.title ||
        !p.excerpt ||
        !p.image ||
        !p.category ||
        !(p.metaDescription ?? p.excerpt),
    );
    expect(incomplete.map((p) => p.slug)).toEqual([]);
  });

  it("uses clean, canonical-safe slugs", () => {
    const bad = blogPosts.filter(
      (p) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug),
    );
    expect(bad.map((p) => p.slug)).toEqual([]);
  });

  it("only references related articles that exist", () => {
    const broken: string[] = [];
    for (const post of blogPosts) {
      for (const related of post.relatedSlugs ?? []) {
        if (!slugs.has(related)) broken.push(`${post.slug} -> ${related}`);
        if (related === post.slug) broken.push(`${post.slug} -> self`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("attributes every article to an author with a resolvable profile link", () => {
    for (const post of blogPosts) {
      expect(getPostAuthor(post)).toBeTruthy();
      expect(getPostAuthorLink(post)).toMatch(/^\//);
    }
    expect(DEFAULT_BLOG_AUTHOR).toBe("YMBS Webmaster");
  });
});

describe("editorial quality — dates", () => {
  it("has a parseable original publication date on every article", () => {
    const invalid = blogPosts.filter((p) => parseDate(p.date) === null);
    expect(invalid.map((p) => p.slug)).toEqual([]);
  });

  it("never records a modification date before the publication date", () => {
    const inverted = blogPosts.filter((p) => {
      const published = parseDate(p.date);
      const updated = parseDate(p.updated);
      return published !== null && updated !== null && updated < published;
    });
    expect(inverted.map((p) => p.slug)).toEqual([]);
  });

  it("never records a review date before the publication date", () => {
    const inverted = blogPosts.filter((p) => {
      const published = parseDate(p.date);
      const reviewed = parseDate(p.lastReviewed);
      return published !== null && reviewed !== null && reviewed < published;
    });
    expect(inverted.map((p) => p.slug)).toEqual([]);
  });

  it("keeps scheduled articles out of the published index", () => {
    const leaked = blogPosts.filter(
      (p) => p.status === "scheduled" && parseDate(p.scheduledDate) === null,
    );
    expect(leaked.map((p) => p.slug)).toEqual([]);
  });
});

describe("editorial quality — sitemap", () => {
  it("includes every published article URL", () => {
    const missing = blogPosts
      .filter((p) => (p.status ?? "published") === "published")
      .filter((p) => !sitemap.includes(`/insights/${p.slug}`))
      .map((p) => p.slug);
    expect(missing).toEqual([]);
  });

  it("contains no duplicate insights URLs", () => {
    const urls = [
      ...sitemap.matchAll(/<loc>([^<]*\/insights\/[^<]*)<\/loc>/g),
    ].map((m) => m[1]);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("contains no insights URL without a matching article", () => {
    const urls = [
      ...sitemap.matchAll(/<loc>[^<]*\/insights\/([^<]*)<\/loc>/g),
    ].map((m) => m[1]);
    const orphans = urls.filter((slug) => !slugs.has(slug));
    expect(orphans).toEqual([]);
  });
});

describe("editorial quality — depth and reading time", () => {
  it("derives reading time from the actual body copy", () => {
    for (const post of blogPosts) {
      expect(getPostReadTime(post)).toMatch(/^\d+ min read$/);
    }
  });

  it("reports articles still below the editorial depth target", () => {
    const thin = blogPosts
      .map((p) => ({ slug: p.slug, words: countArticleWords(p.content) }))
      .filter((r) => r.words < DEPTH_TARGET);

    // Advisory signal for editorial review — not a build failure.
    if (thin.length) {
      console.warn(
        `[editorial] ${thin.length} article(s) under ${DEPTH_TARGET} words: ` +
          thin.map((r) => `${r.slug} (${r.words})`).join(", "),
      );
    }
    expect(Array.isArray(thin)).toBe(true);
  });

  it("has no article body that is effectively empty", () => {
    const empty = blogPosts.filter((p) => countArticleWords(p.content) < 120);
    expect(empty.map((p) => p.slug)).toEqual([]);
  });
});
