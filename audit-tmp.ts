import { blogPosts } from "./src/lib/blogPosts";
import { countArticleWords } from "./src/lib/blog/readTime";
import { toIsoDate } from "./src/lib/blog/dates";

const rows = blogPosts.map((p) => ({
  slug: p.slug,
  words: countArticleWords(p.content),
  iso: toIsoDate(p.date),
  status: p.status ?? "published",
  h2: p.content.filter((l) => l.startsWith("## ")).length,
  faq: p.faq?.length ?? 0,
  tk: p.keyTakeaways?.length ?? 0,
}));
console.log("total", rows.length);
const sorted = [...rows].sort((a, b) => a.words - b.words);
console.log("min", sorted[0].words, "max", sorted[sorted.length - 1].words);
console.log("avg", Math.round(rows.reduce((s, r) => s + r.words, 0) / rows.length));
console.log("under500", rows.filter((r) => r.words < 500).length);
console.log("under900", rows.filter((r) => r.words < 900).length);
console.log("noH2", rows.filter((r) => r.h2 === 0).length);
const byDate: Record<string, number> = {};
rows.forEach((r) => {
  byDate[r.iso] = (byDate[r.iso] ?? 0) + 1;
});
console.log("dates", Object.entries(byDate).sort());
console.log(
  "statuses",
  rows.reduce(
    (a, r) => {
      a[r.status] = (a[r.status] ?? 0) + 1;
      return a;
    },
    {} as Record<string, number>,
  ),
);
console.log(
  "noFaq",
  rows.filter((r) => r.faq === 0).length,
  "noTakeaways",
  rows.filter((r) => r.tk === 0).length,
);
for (const r of sorted)
  console.log(
    String(r.words).padStart(5),
    r.iso,
    r.slug,
    "h2:" + r.h2,
    "faq:" + r.faq,
    "tk:" + r.tk,
  );
