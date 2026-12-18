// Verifies that production returns real, route-specific HTML (not just the SPA shell).
// Usage: node scripts/audit-prerender.mjs [baseUrl]
const BASE = process.argv[2] || "https://ymbs.pro";

const ROUTES = [
  "/",
  "/services",
  "/services/operations",
  "/services/technology",
  "/services/communications",
  "/services/leadership",
  "/services/seo",
  "/services/technology/website-seo",
  "/services/technology/crm-workflow",
  "/services/technology/cybersecurity",
  "/services/technology/ai-automation",
  "/services/technology/connectivity",
  "/services/technology/iot-physical-security",
  "/services/technology/digital-signage",
  "/services/technology/software-solutions",
  "/services/technology/mobility-workforce",
  "/services/operations/governance",
  "/services/leadership/community-engagement",
  "/services/communications/reputation-management",
  "/services/communications/executive-communications",
  "/solutions/organizational-growth",
  "/solutions/ai-adoption",
  "/solutions/technology-modernization",
  "/solutions/organizational-change",
  "/team",
  "/michelle-griffith",
  "/thania-clevenger",
  "/ashley-clevenger",
  "/nestor-ortiz",
  "/company-profile",
  "/client-results",
  "/portfolio",
  "/case-studies/law-firm-intake-automation",
  "/case-studies/nonprofit-tech-consolidation",
  "/case-studies/law-firm-website-transformation",
  "/case-studies/nonprofit-governance-operations",
  "/case-studies/executive-readiness-stakeholder-comms",
  "/scale",
  "/scale/assessment",
  "/assessments",
  "/assessments/cyber-readiness",
  "/assessments/technology",
  "/assessments/seo",
  "/assessments/system-health",
  "/assessments/dashboard",
  "/assessments/results",
  "/fractional-coo",
  "/strategic-messaging",
  "/strategic-planning",
  "/mission-foundation",
  "/integrated-executive-advisory",
  "/nonprofit-consulting",
  "/law-firm-technology",
  "/law-firm-pr-system",
  "/professional-services",
  "/mission-driven-organizations",
  "/executive-readiness-intensive",
  "/partners",
  "/elevation",
  "/insights",
  "/contact",
  "/support",
  "/sitemap",
  "/suppliers",
  "/policy",
  "/terms",
  "/a2p",
  "/accessibility",
  "/llm-knowledge",
  "/analytics-dashboard",
];

const pick = (html, re) => {
  const m = html.match(re);
  return m ? m[1].trim() : "";
};

async function check(route) {
  const url = BASE + route;
  let res;
  try {
    res = await fetch(url, { redirect: "manual" });
  } catch (err) {
    return { route, status: "ERR", note: String(err) };
  }
  const html = await res.text();
  const title = pick(html, /<title>([^<]*)<\/title>/i);
  const canonical = pick(html, /rel="canonical"\s+href="([^"]*)"/i);
  const desc = pick(html, /name="description"\s+content="([^"]*)"/i);
  const h1 = pick(html, /<h1[^>]*>([^<]{0,80})/i);
  const ld = (html.match(/application\/ld\+json/g) || []).length;
  return {
    route,
    status: res.status,
    bytes: html.length,
    title,
    canonical,
    desc,
    h1,
    ld,
  };
}

const rows = [];
for (const r of ROUTES) rows.push(await check(r));

const shellOnly = rows.filter((r) => !r.title || !r.h1);
console.log(
  ["route", "st", "bytes", "ld", "title", "h1", "canonical"].join("\t"),
);
for (const r of rows) {
  console.log(
    [
      r.route,
      r.status,
      r.bytes ?? "-",
      r.ld ?? "-",
      (r.title || "—").slice(0, 55),
      (r.h1 || "—").slice(0, 40),
      (r.canonical || "—").slice(0, 60),
    ].join("\t"),
  );
}

console.log("\n--- SUMMARY ---");
console.log("total routes:", rows.length);
console.log("prerendered (title+h1):", rows.length - shellOnly.length);
console.log("shell-only / missing:", shellOnly.length);
for (const r of shellOnly) console.log("  SHELL:", r.route, r.status, r.bytes);
const noCanon = rows.filter((r) => !r.canonical);
console.log("missing canonical:", noCanon.length);
for (const r of noCanon) console.log("  NOCANON:", r.route);
const noDesc = rows.filter((r) => !r.desc);
console.log("missing meta description:", noDesc.length);
for (const r of noDesc) console.log("  NODESC:", r.route);
