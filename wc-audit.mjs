import { blogPosts } from "./src/lib/blogPosts.ts";
import { countArticleWords } from "./src/lib/blog/readTime.ts";

const rows = blogPosts.map((p) => ({
  slug: p.slug,
  words: countArticleWords(p.content),
  date: p.date,
  cat: p.category,
}));
rows.sort((a, b) => a.words - b.words);
console.log("total", rows.length);
console.log("avg", Math.round(rows.reduce((s, r) => s + r.words, 0) / rows.length));
console.log("under500", rows.filter((r) => r.words < 500).length);
console.log("under900", rows.filter((r) => r.words < 900).length);
for (const r of rows) console.log(String(r.words).padStart(5), r.date, r.cat, r.slug);
