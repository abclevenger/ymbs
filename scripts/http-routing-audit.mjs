/**
 * Phase 5.1 — HTTP baseline audit for ymbs.pro.
 * Mirrors src/lib/routes.ts (read-only) and tests each route against production.
 * Usage: node scripts/http-routing-audit.mjs [baseUrl]
 */
import { readFile } from "node:fs/promises";

const BASE = process.argv[2] || "https://ymbs.pro";
const routesSrc = await readFile("src/lib/routes.ts", "utf8");

// Extract route arrays from the TS source (avoid importing TS from node).
function extractArray(name) {
  const match = routesSrc.match(new RegExp(`export const ${name}[^=]*=\\s*\\[([\\s\\S]*?)\\];`));
  if (!match) throw new Error(`Cannot find ${name} in src/lib/routes.ts`);
  return [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

const validPageRoutes = extractArray("validPageRoutes");
const noIndexRoutes = extractArray("noIndexRoutes");
const legacyRedirectsRaw = routesSrc.match(/export const legacyRedirects[^=]*=\s*\{([\s\S]*?)\n\};/);
const legacyRedirects = [...(legacyRedirectsRaw?.[1] ?? "").matchAll(/"([^"]+)":\s*"([^"]+)"(-1)?\s*,?/g)].map((m) => ({
  from: m[1],
  to: m[2],
}));

const results = [];
async function probe(url) {
  try {
    const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "YMBS-Routing-Audit/1.0" } });
    const loc = res.headers.get("location") ?? "";
    let chain = 0;
    let final = res.status;
    let finalUrl = url;
    let cursor = loc ? new URL(loc, url).href : null;
    while (cursor && chain < 5) {
      chain += 1;
      const r2 = await fetch(cursor, { redirect: "manual" });
      final = r2.status;
      finalUrl = cursor;
      const next = r2.headers.get("location");
      if (next && r2.status >= 300 && r2.status < 400) cursor = new URL(next, cursor).href;
      else { cursor = null; if (final < 300 || final >= 400) finalUrl = cursor ?? finalUrl; }
    }
    return { status: res.status, location: loc, chain, final, finalUrl, headers: res.headers };
  } catch (e) {
    return { status: 0, location: "", chain: 0, final: 0, finalUrl: url, error: String(e) };
  }
}

function record(route, kind, expected, actual) {
  results.push({ route, kind, expected, ...actual });
}

console.log(`Auditing ${BASE}`);
console.log(`Valid routes: ${validPageRoutes.length} | Redirects: ${legacyRedirects.length} | Noindex: ${noIndexRoutes.length}`);

// 1. All valid routes
for (const r of validPageRoutes) record(r, "valid", "200", await probe(BASE + r));

// 2. All legacy redirects
for (const { from, to } of legacyRedirects) record(from, "redirect", `301 -> ${to}`, await probe(BASE + from));

// 3. Noindex routes
for (const r of noIndexRoutes) record(r, "noindex", "200 (noindex)", await probe(BASE + r));

// 4. Homepage aliases
for (const r of ["/index.html", "/home", "/home/", "/index", "/index/"]) record(r, "alias", "301 -> /", await probe(BASE + r));

// 5. Unknown URLs
for (const r of ["/seo-404-test-987654", "/fake-path-nested/unknown"]) record(r, "unknown", "404", await probe(BASE + r));

// 6. Edge cases
for (const r of ["/contact/", "/team/", "/CONTACT", "/Contact", "/robots.txt", "/sitemap.xml", "/favicon.svg", "/index-now-b5246913-dc40-4f3d-877d-be51133d3a77"]) {
  record(r, "edge", r === "/robots.txt" || r === "/sitemap.xml" || r.startsWith("/favicon") || r.includes("index-now") ? "200" : "200/301", await probe(BASE + r));
}

// 7. Dynamic insight route
record("/insights/the-hidden-cost-of-disconnected-systems", "dynamic", "200", await probe(BASE + "/insights/the-hidden-cost-of-disconnected-systems"));

// Report
const fs = await import("node:fs");
let out = `# HTTP Routing Audit — ${new Date().toISOString()}\n# Base: ${BASE}\n\n`;
let counts = { pass: 0, fail: 0 };
for (const r of results) {
  const actual = r.location ? `${r.status} -> ${r.location}` : `${r.status}`;
  const pass = r.kind === "valid" && r.status === 200 && !r.location;
  const passRedir = r.kind === "redirect" && r.status === 301 && r.location;
  const passUnknown = r.kind === "unknown" && r.status === 404;
  const passAlias = r.kind === "alias" && r.status === 301 && r.location;
  const passNoindex = r.kind === "noindex" && r.status === 200;
  const passEdge = r.kind === "edge" && r.status === 200;
  const passDynamic = r.kind === "dynamic" && r.status === 200;
  const ok = pass || passRedir || passUnknown || passAlias || passNoindex || passEdge || passDynamic;
  if (ok) counts.pass++; else counts.fail++;
  out += `${ok ? "OK  " : "FAIL"} | ${r.kind.padEnd(8)} | ${r.route} | expected: ${r.expected} | actual: ${actual} | hops: ${r.chain} | final: ${r.final} ${r.finalUrl}\n`;
}
console.log(out);
console.log(`PASS: ${counts.pass}  FAIL: ${counts.fail}`);
fs.writeFileSync("docs/website-transformation/audit-http-results.txt", out);
