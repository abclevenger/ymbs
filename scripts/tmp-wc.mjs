import { blogPosts } from "../src/lib/blogPosts.ts";

const rows = blogPosts.map((p) => {
  const words = p.content.join(" ").split(/\s+/).filter(Boolean).length;
  return {
    slug: p.slug,
    words,
    date: p.date,
    h2: p.content.filter((l) => l.startsWith("## ")).length,
    hasTakeaways: !!p.keyTakeaways,
    hasFaq: !!p.faq,
    readTime: p.readTime ?? null,
  };
});

rows.sort((a, b) => a.words - b.words);
console.log("total:", rows.length, "avg:", Math.round(rows.reduce((s, r) => s + r.words, 0) / rows.length));
console.log(
  "under500:", rows.filter((r) => r.words < 500).length,
  "over800:", rows.filter((r) => r.words > 800).length,
  "noH2:", rows.filter((r) => r.h2 === 0).length,
  "noTakeaways:", rows.filter((r) => !r.hasTakeaways).length,
  "noFaq:", rows.filter((r) => !r.hasFaq).length,
  "manualReadTime:", rows.filter((r) => r.readTime).length,
);
const dates = {};
rows.forEach((r) => (dates[r.date] = (dates[r.date] || 0) + 1));
console.log(JSON.stringify(dates));
console.log(rows.map((r) => `${r.words}\t${r.h2}\t${r.date}\t${r.slug}`).join("\n"));
