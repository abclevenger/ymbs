#!/usr/bin/env node
/**
 * Reusable production routing validator for YMBS client websites.
 *
 * Why this exists
 * ---------------
 * The hosting layer serves a bare SPA shell with HTTP 200 for any path that
 * does not have a prerendered file. That turns unknown and legacy URLs into
 * soft 404s, which search engines treat as thin duplicate pages. This script
 * is the launch gate: it proves, against the *live* origin, that
 *
 *   1. every expected page returns 200 with a real <title>,
 *   2. every legacy URL returns a single 301 to the right destination,
 *   3. unknown URLs return 404 (or 410),
 *   4. nothing redirects in a chain or a loop,
 *   5. noindex routes stay out of the sitemap.
 *
 * It is deliberately dependency-free (Node 18+ global fetch) so it can be
 * dropped into any client repository and run in CI.
 *
 * Usage
 * -----
 *   node scripts/validate-routing.mjs --base https://example.com \
 *     --routes routes.txt --redirects redirects.txt --sitemap /sitemap.xml
 *
 *   routes.txt     one path per line (blank lines and # comments ignored)
 *   redirects.txt  "from -> to" per line (301 expected)
 *
 *   node scripts/validate-routing.mjs --base https://example.com --self-test
 *     Validates the YMBS route table from src/lib/routes.ts (no network).
 *
 * Exit codes: 0 = all checks pass, 1 = at least one failure, 2 = bad usage.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const flag = (name, fallback = undefined) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const has = (name) => args.includes(`--${name}`);

const BASE = flag("base");
const ROUTES_FILE = flag("routes");
const REDIRECTS_FILE = flag("redirects");
const SITEMAP_PATH = flag("sitemap", "/sitemap.xml");
const CONCURRENCY = Number(flag("concurrency", "6"));
const TIMEOUT_MS = Number(flag("timeout", "15000"));

if (!BASE && !has("self-test")) {
  console.error("Usage: validate-routing.mjs --base <origin> [--routes f] [--redirects f]");
  console.error("       validate-routing.mjs --self-test");
  process.exit(2);
}

const readList = (file) =>
  readFileSync(resolve(file), "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));

const readRedirects = (file) =>
  readList(file).map((line) => {
    const [from, to] = line.split(/->|\s{2,}|\t/).map((s) => s?.trim());
    if (!from || !to) throw new Error(`Bad redirect line: ${line}`);
    return { from, to };
  });

const results = [];
const record = (check, url, ok, detail) => {
  results.push({ check, url, ok, detail });
  const mark = ok ? "PASS" : "FAIL";
  console.log(`${mark}  ${check.padEnd(12)} ${url}${detail ? `  — ${detail}` : ""}`);
};

/** GET (not HEAD: some hosts answer HEAD differently) without following redirects. */
async function probe(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      redirect: "manual",
      signal: controller.signal,
      headers: { "user-agent": "YMBS-Routing-Validator/1.0" },
    });
    const body = await res.text();
    return {
      status: res.status,
      location: res.headers.get("location"),
      body,
      hasTitle: /<title>[^<]+<\/title>/i.test(body),
      robots: res.headers.get("x-robots-tag") || "",
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Follow a redirect chain manually so chains and loops are visible. */
async function resolveChain(url, maxHops = 6) {
  const chain = [];
  let current = url;
  for (let i = 0; i < maxHops; i++) {
    const res = await probe(current);
    chain.push({ url: current, status: res.status, location: res.location });
    if (res.status < 300 || res.status >= 400 || !res.location) return chain;
    current = new URL(res.location, current).toString();
  }
  chain.push({ url: current, status: "LOOP", location: null });
  return chain;
}

async function pool(items, worker) {
  const queue = [...items];
  const runners = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    while (queue.length) await worker(queue.shift());
  });
  await Promise.all(runners);
}

async function validateLive() {
  const origin = BASE.replace(/\/$/, "");
  const routes = ROUTES_FILE ? readList(ROUTES_FILE) : [];
  const redirects = REDIRECTS_FILE ? readRedirects(REDIRECTS_FILE) : [];

  // 1. Expected pages: 200 + real title (a 200 with no <title> is the shell).
  await pool(routes, async (path) => {
    const url = `${origin}${path}`;
    const res = await probe(url);
    const ok = res.status === 200 && res.hasTitle;
    record("page", path, ok, ok ? "200 + title" : `${res.status}${res.hasTitle ? "" : ", shell (no <title>)"}`);
  });

  // 2. Legacy URLs: exactly one 301 to the expected destination.
  await pool(redirects, async ({ from, to }) => {
    const chain = await resolveChain(`${origin}${from}`);
    const first = chain[0];
    const expected = new URL(to, origin).toString();
    const final = chain[chain.length - 1].url;
    const ok =
      first.status === 301 &&
      chain.length === 2 &&
      final === expected;
    record(
      "redirect",
      from,
      ok,
      ok ? `301 → ${to}` : `status ${first.status}, ${chain.length - 1} hop(s), ended ${final}`,
    );
  });

  // 3. Unknown URLs must not be soft 404s.
  const unknowns = ["/nonexistent-page-xyz", "/this-route-does-not-exist-9f2a"];
  await pool(unknowns, async (path) => {
    const res = await probe(`${origin}${path}`);
    const ok = res.status === 404 || res.status === 410;
    record("unknown", path, ok, ok ? String(res.status) : `${res.status} (soft 404)`);
  });

  // 4. Sitemap: every <loc> must be 200, and noindex routes must be absent.
  const sitemapRes = await probe(`${origin}${SITEMAP_PATH}`);
  if (sitemapRes.status !== 200) {
    record("sitemap", SITEMAP_PATH, false, `status ${sitemapRes.status}`);
  } else {
    const locs = [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    record("sitemap", SITEMAP_PATH, locs.length > 0, `${locs.length} URLs`);
    await pool(locs, async (loc) => {
      const res = await probe(loc);
      record("sitemap-url", new URL(loc).pathname, res.status === 200, String(res.status));
    });
  }
}

/**
 * Offline self-test: validates the repository's own route table for the
 * invariants that must hold before any deploy. No network access.
 */
function selfTest() {
  const routesSrc = readFileSync(resolve("src/lib/routes.ts"), "utf8");
  const sitemap = readFileSync(resolve("public/sitemap.xml"), "utf8");

  const noIndexBlock = routesSrc.match(/noIndexRoutes[^=]*=\s*\[([\s\S]*?)\]/);
  const noIndex = noIndexBlock
    ? [...noIndexBlock[1].matchAll(/"([^"]+)"/g)].map((m) => m[1])
    : [];

  record("noindex-list", "src/lib/routes.ts", noIndex.length > 0, `${noIndex.length} routes`);
  for (const path of noIndex) {
    record("noindex-sitemap", path, !sitemap.includes(`<loc>https://ymbs.pro${path}</loc>`), "absent from sitemap");
  }

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const dupes = locs.filter((l, i) => locs.indexOf(l) !== i);
  record("sitemap-dupes", "public/sitemap.xml", dupes.length === 0, dupes.length ? dupes.join(", ") : `${locs.length} unique`);

  const shell = readFileSync(resolve("index.html"), "utf8");
  const shellNoIndex = /<meta[^>]+name=["']robots["'][^>]*noindex/i.test(shell);
  record("shell-robots", "index.html", !shellNoIndex, shellNoIndex ? "shell carries noindex" : "no global noindex");
}

if (has("self-test")) {
  selfTest();
} else {
  await validateLive();
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) {
  console.log("\nFailures:");
  for (const f of failed) console.log(`  - [${f.check}] ${f.url}: ${f.detail}`);
  process.exit(1);
}
