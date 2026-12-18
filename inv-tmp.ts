import { blogPosts } from "@/lib/blogPosts";
import { countArticleWords } from "@/lib/blog/readTime";

const rows = blogPosts.map((p) => ({
  slug: p.slug,
  words: countArticleWords(p.content),
  author: p.author,
  date: p.date,
  updated: (p as any).updated ?? "",
  cat: p.category,
}));
rows.sort((a, b) => a.words - b.words);
console.log("TOTAL", rows.length, "AVG", Math.round(rows.reduce((s, r) => s + r.words, 0) / rows.length));
for (const r of rows) console.log(String(r.words).padStart(5), r.author.padEnd(18), r.date, r.updated.padEnd(11), r.slug);
