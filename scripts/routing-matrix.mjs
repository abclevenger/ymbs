#!/usr/bin/env node
/**
 * Production URL response matrix for ymbs.pro.
 *
 * Fetches every sitemap URL plus the known legacy / renamed / unknown URL set
 * and records the real HTTP response (no JS execution, Googlebot UA).
 *
 * Usage:
 *   node scripts/routing-matrix.mjs                 # human-readable table
 *   node scripts/routing-matrix.mjs --json          # machine-readable JSON
 *   node scripts/routing-matrix.mjs --out file.json # write JSON to file
 *
 * This is a measurement tool only. It never writes to production.
 */

const ORIGIN = process.env.ROUTING_ORIGIN || "https://ymbs.pro";
const UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

/** Known legacy / renamed / unknown paths that must be classified individually. */
export const LEGACY_PATHS = [
  // Legacy .html technology pages
  "/technology/digital-signage-menu-boards.html",
  "/technology/iot-physical-security.html",
  "/technology/ai-communications.html",
  "/technology/online-reputation-management.html",
  "/technology/software-solutions.html",
  "/technology/mobility-workforce.html",
  "/technology/digital-growth.html",
  "/technology-services/technology-assessment.html",
  "/enterprise-connectivity.html",
  "/comprehensive-technology-audit-services.html",
  // Legacy leadership / nonprofit
  "/leadership/community-research-engagement.html",
  "/mission-foundation/board-governance-framework.html",
  "/mission-foundation/",
  "/nonprofit-strategy-development-vs-traditional-business-models.html",
  "/unlock-nonprofit-success-strategic-development.html",
  "/empowering-nonprofits-florida-ymbs-consulting-insights.html",
  // Blog consolidation
  "/blog",
  "/blog/why-your-new-tech-stack-failed",
  "/blog/crm-selection-nonprofits-guide",
  // Short discipline URLs
  "/operations",
  "/technology",
  "/communications",
  "/leadership",
  // Homepage aliases
  "/home",
  "/index",
  "/index.html",
  // Renamed article slug
  "/insights/aligning-internal-communications-change",
  // Representative unknown paths (must be 404/410, never 200)
  "/nonexistent-page-xyz",
  "/insights/not-a-real-article",
  "/services/does-not-exist",
];

function extract(html, re) {
  const m = html.match(re);
  return m ? m[1] : null;
}

async function probe(path) {
  const url = ORIGIN + path;
  let res;
  try {
    res = await fetch(url, { redirect: "manual", headers: { "User-Agent": UA } });
  } catch (err) {
    return { path, status: "ERR", error: String(err) };
  }
  const body = res.status >= 300 && res.status < 400 ? "" : await res.text();
  return {
    path,
    status: res.status,
    location: res.headers.get("location"),
    bytes: body.length,
    title: extract(body, /<title[^>]*>([^<]*)<\/title>/i),
    canonical: extract(body, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i),
    robots: extract(body, /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i),
  };
}

async function sitemapPaths() {
  try {
    const res = await fetch(`${ORIGIN}/sitemap.xml`, { headers: { "User-Agent": UA } });
    const xml = await res.text();
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((m) => m[1].trim())
      .filter((u) => u.startsWith(ORIGIN))
      .map((u) => u.slice(ORIGIN.length) || "/");
  } catch {
    return [];
  }
}

const args = process.argv.slice(2);
const asJson = args.includes("--json") || args.includes("--out");
const outIdx = args.indexOf("--out");

const sitemap = await sitemapPaths();
const all = [...new Set([...sitemap, ...LEGACY_PATHS])];

const rows = [];
for (const p of all) rows.push(await probe(p));

const summary = {
  origin: ORIGIN,
  sitemapCount: sitemap.length,
  probedCount: rows.length,
  ok200: rows.filter((r) => r.status === 200).length,
  redirects: rows.filter((r) => r.status >= 300 && r.status < 400).length,
  notFound: rows.filter((r) => r.status === 404 || r.status === 410).length,
  soft404Shells: rows.filter(
    (r) => r.status === 200 && !r.title && !r.canonical,
  ).length,
};

if (outIdx !== -1) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync(args[outIdx + 1], JSON.stringify({ summary, rows }, null, 2));
  console.log(`wrote ${args[outIdx + 1]}`);
} else if (asJson) {
  console.log(JSON.stringify({ summary, rows }, null, 2));
} else {
  console.log(`\nOrigin: ${ORIGIN}`);
  console.log(
    `sitemap=${summary.sitemapCount} probed=${summary.probedCount} 200=${summary.ok200} 3xx=${summary.redirects} 404/410=${summary.notFound} shells=${summary.soft404Shells}\n`,
  );
  for (const r of rows) {
    const flag =
      r.status === 200 && !r.title
        ? "SOFT-404"
        : r.status === 200
          ? "ok"
          : r.status >= 300 && r.status < 400
            ? "301"
            : String(r.status);
    console.log(
      `${String(r.status).padEnd(4)} ${flag.padEnd(9)} ${String(r.bytes ?? "").padEnd(7)} ${r.path}${r.location ? " -> " + r.location : ""}`,
    );
  }
}
