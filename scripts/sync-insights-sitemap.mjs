/**
 * Keeps the /insights/ URLs in public/sitemap.xml in sync with the published
 * article library. Slugs listed in WITHHELD_DUPLICATE_SLUGS (blogPosts.ts) are
 * intentionally excluded because those drafts are not published.
 */
import { readFileSync, writeFileSync } from "node:fs";

const MODULES = [
  "posts-2026",
  "posts-website-crm",
  "posts-coo-messaging",
  "posts-communications-reputation",
  "posts-nonprofit-legal",
  "posts-operations-leadership",
  "posts-technology-automation",
  "posts-website-growth",
  "posts-website-tech",
];

const blogPostsSrc = readFileSync("src/lib/blogPosts.ts", "utf8");
const withheldBlock = blogPostsSrc.match(
  /WITHHELD_DUPLICATE_SLUGS\s*=\s*new Set\(\[([\s\S]*?)\]\)/,
);
const withheld = new Set(
  [...(withheldBlock ? withheldBlock[1] : "").matchAll(/"([a-z0-9-]+)"/g)].map(
    (m) => m[1],
  ),
);

const seen = new Set();
const slugs = [];
for (const mod of MODULES) {
  const src = readFileSync("src/lib/blog/" + mod + ".ts", "utf8");
  for (const m of src.matchAll(/slug:\s*"([^"]+)"/g)) {
    const slug = m[1];
    if (withheld.has(slug) || seen.has(slug)) continue;
    seen.add(slug);
    slugs.push(slug);
  }
}

const sitemapPath = "public/sitemap.xml";
let xml = readFileSync(sitemapPath, "utf8");
const existing = new Set(
  [...xml.matchAll(/<loc>https:\/\/ymbs\.pro\/insights\/([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  ),
);

const missing = slugs.filter((s) => !existing.has(s));
if (missing.length) {
  const entries = missing
    .map(
      (slug) =>
        "  <url>\n    <loc>https://ymbs.pro/insights/" +
        slug +
        "</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>",
    )
    .join("\n");
  xml = xml.replace("</urlset>", entries + "\n</urlset>");
  writeFileSync(sitemapPath, xml);
}

console.log(
  "published=" + slugs.length + " already=" + existing.size + " added=" + missing.length,
);
