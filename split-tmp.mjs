import { readFileSync, writeFileSync, rmSync } from "node:fs";

const src = readFileSync("src/lib/blog/posts-website-tech.ts", "utf8");
const lines = src.split("\n");
const startIdx = lines.findIndex((l) => l.startsWith("export const"));
const header = lines.slice(0, startIdx).join("\n");
const body = lines.slice(startIdx).join("\n");
const inner = body.slice(body.indexOf("[") + 1, body.lastIndexOf("]"));
const parts = inner.split(/\n  \{\n/).map((p, i) => (i === 0 ? p : "  {\n" + p));
const arts = parts.map((p) => p.trim()).filter(Boolean);
console.log("articles:", arts.length);

const names = [
  ["posts-website-leads.ts", "websiteLeadsPosts"],
  ["posts-website-cost.ts", "websiteCostPosts"],
  ["posts-seo-vs-ads.ts", "seoVsAdsPosts"],
  ["posts-ai-search.ts", "aiSearchPosts"],
  ["posts-tech-audit.ts", "techAuditPosts"],
];

arts.forEach((a, i) => {
  const [file, name] = names[i];
  const slug = (a.match(/slug:\s*"([^"]+)"/) || [])[1];
  const out = header + "\nexport const " + name + ": BlogPost[] = [\n" + a + "\n];\n";
  writeFileSync("src/lib/blog/" + file, out);
  console.log(file, name, slug, out.split("\n").length, "lines");
});

rmSync("src/lib/blog/posts-website-tech.ts");
