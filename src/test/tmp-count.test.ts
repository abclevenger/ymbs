import { test } from "vitest";
import { blogPosts } from "@/lib/blogPosts";
import { countArticleWords } from "@/lib/blog/readTime";

test("counts", () => {
  const rows = blogPosts.map((p) => ({ slug: p.slug, w: countArticleWords(p.content) }));
  rows.sort((a, b) => a.w - b.w);
  const total = rows.reduce((s, r) => s + r.w, 0);
  console.log("ARTICLES", rows.length, "TOTAL", total, "AVG", Math.round(total / rows.length));
  console.log("UNDER900", rows.filter((r) => r.w < 900).length, "UNDER800", rows.filter((r) => r.w < 800).length);
  console.log("SHORTEST", JSON.stringify(rows.slice(0, 8)));
});
