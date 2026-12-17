import { describe, expect, it } from "vitest";
import {
  blogPosts,
  DEFAULT_BLOG_AUTHOR,
  getPostAuthor,
  getPostAuthorLink,
} from "@/lib/blogPosts";
import { buildArticleSchema } from "@/lib/seo";

/**
 * Blog authorship guard.
 *
 * Individual team members must not be credited as article authors until their
 * authorship has been explicitly approved. Unapproved posts are published under
 * the YMBS editorial byline ("Webmaster") and must not link to a personal bio.
 */

const NAMED_TEAM_MEMBERS = [
  "Thania Clevenger",
  "Michelle Griffith",
  "Nestor Ortiz",
  "Ashley Clevenger",
];

describe("blog authorship", () => {
  it("defaults to the Webmaster byline", () => {
    expect(DEFAULT_BLOG_AUTHOR).toContain("Webmaster");
  });

  it("never credits an unapproved team member", () => {
    for (const post of blogPosts) {
      if (post.authorApproved) continue;
      expect(getPostAuthor(post)).toBe(DEFAULT_BLOG_AUTHOR);
      expect(NAMED_TEAM_MEMBERS).not.toContain(getPostAuthor(post));
    }
  });

  it("routes unapproved posts to the team page, not a personal bio", () => {
    for (const post of blogPosts) {
      if (post.authorApproved) continue;
      expect(getPostAuthorLink(post)).toBe("/team");
    }
  });

  it("only credits approved authors by name", () => {
    for (const post of blogPosts) {
      if (!post.authorApproved) continue;
      expect(getPostAuthor(post)).toBe(post.author);
    }
  });

  it("emits Organization authorship in article schema for unapproved posts", () => {
    const post = blogPosts.find((p) => !p.authorApproved);
    expect(post).toBeDefined();

    const schema = buildArticleSchema({
      title: post!.title,
      description: post!.excerpt,
      canonicalPath: `/insights/${post!.slug}`,
      author: getPostAuthor(post!),
      authorType: "Organization",
      datePublished: post!.date,
    });

    expect(schema.author).toMatchObject({
      "@type": "Organization",
      name: DEFAULT_BLOG_AUTHOR,
    });
    expect(JSON.stringify(schema)).not.toContain("Thania Clevenger");
    expect(JSON.stringify(schema)).not.toContain("Michelle Griffith");
  });
});
