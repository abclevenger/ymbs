import { blogPosts } from "./src/lib/blogPosts";
import { contentToPlainText } from "./src/lib/blog/contentBlocks";

const rows = blogPosts.map((p) => {
  const words = contentToPlainText(p.content).split(/\s+/).filter(Boolean).length;
  return { slug: p.slug, words, date: p.date };
});
rows.sort((a, b) => a.words - b.words);
const total = rows.reduce((s, r) => s + r.words, 0);
console.log("articles:", rows.length, "total words:", total, "avg:", Math.round(total / rows.length));
for (const r of rows) console.log(String(r.words).padStart(5), r.slug);
