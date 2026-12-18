import { readdirSync, readFileSync } from "node:fs";

const dir = "src/lib/blog";
const files = [
  ["src/lib/blogPosts.ts", readFileSync("src/lib/blogPosts.ts", "utf8")],
  ...readdirSync(dir)
    .filter((f) => f.startsWith("posts-"))
    .sort()
    .map((f) => [`${dir}/${f}`, readFileSync(`${dir}/${f}`, "utf8")]),
];

const rows = [];
for (const [file, src] of files) {
  const parts = src.split(/\n\s*\{\s*\n?\s*slug:/).slice(1);
  for (const p of parts) {
    const slug = (p.match(/^\s*"([^"]+)"/) || [])[1];
    const date = (p.match(/^\s*date:\s*"([^"]+)"/m) || [])[1];
    const updated = (p.match(/^\s*updated:\s*"([^"]+)"/m) || [])[1];
    const cat = (p.match(/^\s*category:\s*"([^"]+)"/m) || [])[1];
    const contentStart = p.indexOf("content: [");
    let words = 0;
    let h2 = 0;
    if (contentStart > -1) {
      let depth = 0;
      let i = contentStart + 9;
      let end = -1;
      for (; i < p.length; i++) {
        if (p[i] === "[") depth++;
        else if (p[i] === "]") {
          if (depth === 0) {
            end = i;
            break;
          }
          depth--;
        }
      }
      const body = p.slice(contentStart, end);
      const strings = [...body.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
      for (const s of strings) {
        if (/^##\s/.test(s)) h2++;
        words += s.replace(/^#+\s/, "").split(/\s+/).filter(Boolean).length;
      }
    }
    rows.push({ file: file.split("/").pop(), slug, date, updated, cat, words, h2 });
  }
}

console.log("total", rows.length);
const byDate = {};
rows.forEach((r) => (byDate[r.date] = (byDate[r.date] || 0) + 1));
console.log(byDate);
console.log(
  "under500",
  rows.filter((r) => r.words < 500).length,
  "noH2",
  rows.filter((r) => r.h2 < 2).length,
  "avg",
  Math.round(rows.reduce((s, r) => s + r.words, 0) / rows.length),
);
console.log("--- noH2 ---");
rows.filter((r) => r.h2 < 2).forEach((r) => console.log(r.file, r.slug, r.words, r.h2, r.date));
console.log("--- shortest 20 ---");
[...rows].sort((a, b) => a.words - b.words).slice(0, 20).forEach((r) => console.log(r.file, r.slug, r.words, r.h2, r.date));
