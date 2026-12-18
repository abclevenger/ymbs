import { it } from "vitest";
import { blogPosts } from "@/lib/blogPosts";
import { countArticleWords } from "@/lib/blog/readTime";
import { parseContentBlocks } from "@/lib/blog/contentBlocks";

it("word counts", () => {
  const rows = blogPosts.map((p) => {
    const w = countArticleWords(p.content);
    const h2 = parseContentBlocks(p.content).filter(
      (b) => b.type === "h2",
    ).length;
    return { slug: p.slug, w, h2, date: p.date, faq: (p.faq ?? []).length };
  });
  rows.sort((a, b) => a.w - b.w);
  for (const r of rows) {
    console.log(
      `${String(r.w).padStart(5)}  h2=${r.h2}  faq=${r.faq}  ${r.date}  ${r.slug}`,
    );
  }
  console.log(
    "TOTAL",
    rows.length,
    "AVG",
    Math.round(rows.reduce((s, r) => s + r.w, 0) / rows.length),
  );
});
