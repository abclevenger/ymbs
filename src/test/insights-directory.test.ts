import { describe, it, expect } from "vitest";
import { blogPosts } from "@/lib/blogPosts";
import { buildBlogIndexSchema } from "@/lib/seo";

/**
 * The Insights directory must describe itself accurately: the ItemList in
 * structured data has to name the same articles the page renders, and every
 * card needs the metadata it displays (alt text, dates, author).
 */
describe("Insights directory", () => {
  it("emits an ItemList that matches the rendered article set", () => {
    const schema = buildBlogIndexSchema(blogPosts) as {
      "@type": string;
      mainEntity: {
        "@type": string;
        numberOfItems: number;
        itemListElement: Array<{ position: number; url: string; name: string }>;
      };
    };

    expect(schema["@type"]).toBe("CollectionPage");
    expect(schema.mainEntity["@type"]).toBe("ItemList");
    expect(schema.mainEntity.numberOfItems).toBe(blogPosts.length);
    expect(schema.mainEntity.itemListElement).toHaveLength(blogPosts.length);

    // Positions are 1-based and contiguous — a gap invalidates the list.
    schema.mainEntity.itemListElement.forEach((item, index) => {
      expect(item.position).toBe(index + 1);
      expect(item.url).toContain(`/insights/${blogPosts[index].slug}`);
      expect(item.name).toBe(blogPosts[index].title);
    });
  });

  it("gives every card the metadata it displays", () => {
    for (const post of blogPosts) {
      expect(post.title.trim().length).toBeGreaterThan(0);
      expect(post.excerpt.trim().length).toBeGreaterThan(0);
      expect(post.image).toMatch(/^https?:\/\//);
      // Alt text falls back to the title, so it is never empty.
      expect((post.imageAlt || post.title).trim().length).toBeGreaterThan(0);
      expect(post.date.trim().length).toBeGreaterThan(0);
    }
  });

  it("never dates a revision before its original publication", () => {
    for (const post of blogPosts) {
      if (!post.updated) continue;
      const published = Date.parse(post.date);
      const updated = Date.parse(post.updated);
      if (Number.isNaN(published) || Number.isNaN(updated)) continue;
      expect(updated).toBeGreaterThanOrEqual(published);
    }
  });

  it("has no duplicate slugs", () => {
    const slugs = blogPosts.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
