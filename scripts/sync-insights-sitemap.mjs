/**
 * Keeps the /insights/ URLs in public/sitemap.xml in sync with the published
 * article library.
 *
 * The published set is derived from the same two sources `blogPosts.ts` uses:
 *   1. the inline `basePosts` array in src/lib/blogPosts.ts
 *   2. every `src/lib/blog/posts-*.ts` module
 *
 * Slugs listed in WITHHELD_DUPLICATE_SLUGS are intentionally excluded because
 * those drafts are not published. Duplicate slugs keep their first occurrence,
 * matching the runtime dedupe in blogPosts.ts.
 *
 * The script is idempotent: it adds missing entries and removes entries whose
 * article is no longer published, so the sitemap never advertises a 404.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const BLOG_DIR = "src/lib/blog";
const BLOG_POSTS = "src/lib/blogPosts.ts";
const SITEMAP = "public/sitemap.xml";

const blogPostsSrc = readFileSync(BLOG_POSTS, "utf8");

const withheldBlock = blogPostsSrc.match(
  /WITHHELD_DUPLICATE_SLUGS\s*=\s*new Set\(\[([\s\S]*?)\]\)/,
);
const withheld = new Set(
  [...(withheldBlock ? withheldBlock[1] : "").matchAll(/"([a-z0-9-]+)"/g)].map(
    (m) => m[1],
  ),
);

/** Slugs in declaration order, deduped, withheld removed. */
const published = [];
const seen = new Set();
const collect = (src) => {
  for (const m of src.matchAll(/^\s*slug:\s*"([^"]+)"/gm)) {
    const slug = m[1];
    if (withheld.has(slug) || seen.has(slug)) continue;
    seen.add(slug);
    published.push(slug);
  }
};

// Inline articles first — they are declared before the module spreads.
collect(blogPostsSrc);

const modules = readdirSync(BLOG_DIR)
  .filter((f) => f.startsWith("posts-") && f.endsWith(".ts"))
  .sort();
for (const mod of modules) {
  collect(readFileSync(`${BLOG_DIR}/${mod}`, "utf8"));
}

const xml = readFileSync(SITEMAP, "utf8");
const existing = [
  ...xml.matchAll(/<loc>https:\/\/ymbs\.pro\/insights\/([^<]+)<\/loc>/g),
].map((m) => m[1]);

const publishedSet = new Set(published);
const existingSet = new Set(existing);

const missing = published.filter((s) => !existingSet.has(s));
const stale = existing.filter((s) => !publishedSet.has(s));

let next = xml;

if (stale.length) {
  for (const slug of stale) {
    const block = new RegExp(
      `\\n?\\s*<url>\\s*<loc>https://ymbs\\.pro/insights/${slug}</loc>[\\s\\S]*?</url>`,
      "g",
    );
    next = next.replace(block, "");
  }
}

if (missing.length) {
  const entries = missing
    .map(
      (slug) =>
        "  <url>\n    <loc>https://ymbs.pro/insights/" +
        slug +
        "</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>",
    )
    .join("\n");
  next = next.replace("</urlset>", entries + "\n</urlset>");
}

if (next !== xml) writeFileSync(SITEMAP, next);

console.log(
  `published=${published.length} sitemap=${existing.length} added=${missing.length} removed=${stale.length}`,
);
if (stale.length) console.log("removed:", stale.join(", "));
