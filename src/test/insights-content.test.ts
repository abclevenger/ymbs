import { describe, expect, it } from "vitest";
import { blogPosts } from "@/lib/blogPosts";
import {
  parseContentBlocks,
  contentToPlainText,
} from "@/lib/blog/contentBlocks";

/**
 * Insights content pipeline guard.
 *
 * Article bodies are stored as plain strings with lightweight markers
 * ("## ", "### ", "- ", "1. "). These tests ensure the renderer receives
 * structured blocks instead of literal marker text, and that the December 2026
 * SEO expansion articles are wired into the registry, sitemap-eligible paths and
 * internal linking.
 */

const NEW_SLUGS = [
  "small-business-website-rebuild-checklist",
  "crm-implementation-checklist-small-business",
  "fractional-coo-cost-and-scope",
  "strategic-messaging-framework-for-small-business",
];

describe("content block parser", () => {
  it("converts ## and ### markers into headings", () => {
    const blocks = parseContentBlocks(["## Section", "### Subsection"]);
    expect(blocks).toEqual([
      { type: "h2", text: "Section" },
      { type: "h3", text: "Subsection" },
    ]);
  });

  it("groups consecutive bullet items into a single list", () => {
    const blocks = parseContentBlocks(["Intro", "- one", "- two", "Outro"]);
    expect(blocks).toEqual([
      { type: "p", text: "Intro" },
      { type: "ul", items: ["one", "two"] },
      { type: "p", text: "Outro" },
    ]);
  });

  it("groups consecutive numbered items into a single ordered list", () => {
    const blocks = parseContentBlocks(["1. first", "2. second"]);
    expect(blocks).toEqual([{ type: "ol", items: ["first", "second"] }]);
  });

  it("starts a new list when the list type changes", () => {
    const blocks = parseContentBlocks(["- bullet", "1. number"]);
    expect(blocks.map((b) => b.type)).toEqual(["ul", "ol"]);
  });

  it("never emits literal markers in rendered text", () => {
    const blocks = parseContentBlocks(["## Heading", "- item", "1. step"]);
    for (const block of blocks) {
      const text =
        block.type === "ul" || block.type === "ol"
          ? block.items.join(" ")
          : block.type === "table"
            ? [block.head, ...block.rows].flat().join(" ")
            : block.text;
      expect(text).not.toMatch(/^#/);
      expect(text).not.toMatch(/^-\s/);
      expect(text).not.toMatch(/^\d+\.\s/);
    }
  });

  it("drops blank lines", () => {
    expect(parseContentBlocks(["", "   ", "text"])).toEqual([
      { type: "p", text: "text" },
    ]);
  });

  it("projects plain text for word counts", () => {
    const text = contentToPlainText(["## A", "- b"]);
    expect(text).toBe("A b");
  });
});

describe("December 2026 SEO articles", () => {
  it("registers all four articles", () => {
    for (const slug of NEW_SLUGS) {
      expect(blogPosts.some((p) => p.slug === slug)).toBe(true);
    }
  });

  it("publishes them under the editorial byline", () => {
    for (const slug of NEW_SLUGS) {
      const post = blogPosts.find((p) => p.slug === slug)!;
      expect(post.author).toBe("YMBS Webmaster");
      expect(post.authorApproved).toBe(true);
    }
  });

  it("gives each article unique SEO metadata", () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const slug of NEW_SLUGS) {
      const post = blogPosts.find((p) => p.slug === slug)!;
      expect(post.seoTitle).toBeTruthy();
      expect(post.metaDescription).toBeTruthy();
      expect(post.imageAlt).toBeTruthy();
      titles.add(post.seoTitle!);
      descriptions.add(post.metaDescription!);
    }
    expect(titles.size).toBe(NEW_SLUGS.length);
    expect(descriptions.size).toBe(NEW_SLUGS.length);
  });

  it("links every article to an internal service destination", () => {
    for (const slug of NEW_SLUGS) {
      const post = blogPosts.find((p) => p.slug === slug)!;
      expect(post.cta?.link).toMatch(/^\//);
    }
  });

  it("only references related slugs that exist", () => {
    for (const post of blogPosts) {
      for (const related of post.relatedSlugs ?? []) {
        expect(
          blogPosts.some((p) => p.slug === related),
          `${post.slug} references missing slug ${related}`,
        ).toBe(true);
      }
    }
  });

  it("renders structured blocks rather than raw markers", () => {
    for (const slug of NEW_SLUGS) {
      const post = blogPosts.find((p) => p.slug === slug)!;
      const blocks = parseContentBlocks(post.content);
      expect(blocks.some((b) => b.type === "h2")).toBe(true);
      expect(blocks.some((b) => b.type === "ul")).toBe(true);
    }
  });
});
