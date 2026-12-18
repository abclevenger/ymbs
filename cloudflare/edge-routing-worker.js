/**
 * Cloudflare Worker — Edge routing + security for ymbs.pro
 *
 * Deploy this as a Cloudflare Worker on the ymbs.pro zone (route: *ymbs.pro/*)
 * via the Cloudflare dashboard or wrangler. It runs BEFORE the origin and
 * handles:
 *   - Legacy URL 301 redirects (real HTTP 301, not client-side)
 *   - Homepage alias 301 redirects
 *   - True 404 for unknown URLs (not 200 + SPA shell)
 *   - Security headers (CSP report-only, HSTS, X-Frame, etc.)
 *   - Cache-Control for public pages, static assets, and 404s
 *   - Valid route + static asset passthrough to origin
 *
 * This mirrors src/lib/routes.ts (the single source of truth). When routes
 * change, update BOTH files and run: node scripts/generate-static-routing.mjs
 *
 * Deploy:
 *   1. Cloudflare Dashboard → Workers & Pages → Create Worker
 *   2. Paste this file content
 *   3. Add a route: *ymbs.pro/* (or the specific zone)
 *   4. Save & Deploy
 *
 * Or via wrangler (see wrangler.toml in this folder):
 *   npx wrangler deploy cloudflare/edge-routing-worker.js
 */

// ─── Mirror of src/lib/routes.ts ───
const validPageRoutes = [
  "/",
  "/services",
  "/services/operations",
  "/services/technology",
  "/services/leadership",
  "/services/communications",
  "/strategic-messaging",
  "/insights",
  "/assessments",
  "/assessments/cyber-readiness",
  "/assessments/technology",
  "/assessments/seo",
  "/assessments/system-health",
  "/solutions/organizational-growth",
  "/solutions/ai-adoption",
  "/solutions/technology-modernization",
  "/solutions/organizational-change",
  "/contact",
  "/policy",
  "/terms",
  "/a2p",
  "/accessibility",
  "/elevation",
  "/services/seo",
  "/portfolio",
  "/portfolio/ymbs-website-transformation",
  "/team",
  "/sitemap",
  "/suppliers",
  "/support",
  "/llm-knowledge",
  "/scale",
  "/scale/assessment",
  "/michelle-griffith",
  "/executive-readiness-intensive",
  "/law-firm-pr-system",
  "/nonprofit-consulting",
  "/professional-services",
  "/mission-driven-organizations",
  "/partners",
  "/law-firm-technology",
  "/fractional-coo",
  "/strategic-planning",
  "/mission-foundation",
  "/integrated-executive-advisory",
  "/company-profile",
  "/client-results",
  "/thania-clevenger",
  "/ashley-clevenger",
  "/nestor-ortiz",
  "/case-studies/law-firm-intake-automation",
  "/case-studies/nonprofit-tech-consolidation",
  "/case-studies/law-firm-website-transformation",
  "/case-studies/nonprofit-governance-operations",
  "/case-studies/executive-readiness-stakeholder-comms",
  "/services/technology/ai-automation",
  "/services/technology/cybersecurity",
  "/services/technology/connectivity",
  "/services/technology/crm-workflow",
  "/services/technology/website-seo",
  "/services/technology/iot-physical-security",
  "/services/technology/digital-signage",
  "/services/technology/software-solutions",
  "/services/technology/mobility-workforce",
  "/services/communications/reputation-management",
  "/services/communications/executive-communications",
  "/services/operations/governance",
  "/services/leadership/community-engagement",
];

const noIndexRoutes = [
  "/analytics-dashboard",
  "/assessments/dashboard",
  "/assessments/results",
];

const dynamicRoutePrefixes = ["/insights/"];

const homepageAliases = [
  "/home",
  "/home/",
  "/index",
  "/index.html",
  "/home.html",
];

const legacyRedirects = {
  "/technology/digital-signage-menu-boards.html":
    "/services/technology/digital-signage",
  "/technology/iot-physical-security.html":
    "/services/technology/iot-physical-security",
  "/technology/ai-communications.html": "/services/technology/ai-automation",
  "/technology/online-reputation-management.html":
    "/services/communications/reputation-management",
  "/technology/software-solutions.html":
    "/services/technology/software-solutions",
  "/technology/mobility-workforce.html":
    "/services/technology/mobility-workforce",
  "/technology/digital-growth.html": "/services/technology/website-seo",
  "/technology-services/technology-assessment.html": "/assessments/technology",
  "/enterprise-connectivity.html": "/services/technology/connectivity",
  "/comprehensive-technology-audit-services.html": "/assessments/technology",
  "/leadership/community-research-engagement.html":
    "/services/leadership/community-engagement",
  "/mission-foundation/board-governance-framework.html":
    "/services/operations/governance",
  "/mission-foundation/": "/mission-foundation",
  "/nonprofit-strategy-development-vs-traditional-business-models.html":
    "/nonprofit-consulting",
  "/unlock-nonprofit-success-strategic-development.html":
    "/nonprofit-consulting",
  "/empowering-nonprofits-florida-ymbs-consulting-insights.html":
    "/nonprofit-consulting",
  "/blog": "/insights",
  "/insights/aligning-internal-communications-change":
    "/insights/aligning-internal-communications-during-change",
  "/operations": "/services/operations",
  "/technology": "/services/technology",
  "/communications": "/services/communications",
  "/leadership": "/services/leadership",
};

// Static asset extensions — always pass through to origin (never 404)
const staticAssetExtensions = [
  ".js",
  ".mjs",
  ".css",
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".svg",
  ".webp",
  ".ico",
  ".woff",
  ".woff2",
  ".ttf",
  ".eot",
  ".otf",
  ".xml",
  ".txt",
  ".json",
  ".webmanifest",
  ".map",
  ".avif",
  ".mp4",
  ".webm",
  ".pdf",
];

// Platform-owned paths must not be mistaken for public SPA pages.
// Keep these requests routed to the origin without modification.
const runtimePathPrefixes = ["/__vibe/", "/cdn-cgi/", "/.well-known/"];

// ─── Helpers (exported for regression testing) ───

export function normalize(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

/**
 * Sanitize a dynamic slug extracted from a user-controlled path segment.
 * Returns the cleaned slug, or null if it could be used for an open redirect
 * or path traversal (protocol-relative URLs, "..", leading slashes, etc.).
 */
export function sanitizeSlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  if (slug.length === 0 || slug.length > 200) return null;
  if (slug.includes("//")) return null;
  if (slug.includes("..")) return null;
  if (slug.startsWith("/")) return null;
  if (slug.includes("\0")) return null;
  // Only allow URL-safe path characters typical of blog slugs.
  if (!/^[a-z0-9_-]+$/i.test(slug)) return null;
  return slug;
}

export function resolveRedirect(pathname) {
  const normalized = normalize(pathname);
  const lower = normalized.toLowerCase();

  if (legacyRedirects[lower]) return legacyRedirects[lower];

  // /blog/:slug → /insights/:slug (with open-redirect protection)
  if (lower === "/blog") return "/insights";
  if (lower.startsWith("/blog/")) {
    const rawSlug = normalized.replace("/blog/", "");
    const slug = sanitizeSlug(rawSlug);
    if (!slug) return null; // dangerous slug → treat as unknown (404)
    return `/insights/${slug}`;
  }

  // Homepage aliases
  if (homepageAliases.includes(lower)) return "/";

  return null;
}

export function isValidRoute(pathname) {
  const normalized = normalize(pathname);
  if (validPageRoutes.includes(normalized)) return true;
  if (noIndexRoutes.includes(normalized)) return true;
  return dynamicRoutePrefixes.some((p) => normalized.startsWith(p));
}

export function isStaticAsset(pathname) {
  return staticAssetExtensions.some((ext) => pathname.endsWith(ext));
}

// ─── Security headers ───
// Applied to every response that passes through the Worker.
// CSP uses report-only semantics initially so we can validate the allow-list
// without breaking legitimate integrations. Move to "Content-Security-Policy"
// (enforce) after confirming zero violation reports in production.
//
// HSTS is intentionally conservative: NO includeSubDomains and NO preload
// until blog.ymbs.pro and all other subdomains are verified compatible.
export const securityHeaders = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  // Report-only CSP — allows inline styles (Tailwind / framer-motion) and the
  // LeadConnector chat widget while flagging unexpected third-party scripts.
  "Content-Security-Policy-Report-Only": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://widgets.leadconnectorhq.com https://backend.leadconnectorhq.com https://seo.ymbs.pro https://www.googletagmanager.com https://www.google-analytics.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://backend.leadconnectorhq.com https://widgets.leadconnectorhq.com https://www.google-analytics.com https://region1.google-analytics.com",
    "frame-src 'self' https://widgets.leadconnectorhq.com",
    "frame-ancestors 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://backend.leadconnectorhq.com",
  ].join("; "),
};

// ─── Cache-Control rules ───
// Static assets are fingerprinted by Vite (content hash in filename) so they
// are safe to cache aggressively. HTML / SPA shells should revalidate at the
// browser but may be cached briefly at the CDN edge. 404s are cached briefly
// so corrected pages get re-crawled without hammering the origin.
export function getCacheControl(pathname, status) {
  if (status === 301) return null; // 301s are cached by the browser natively
  if (status === 404) return "public, max-age=300";
  if (isStaticAsset(pathname)) {
    return "public, max-age=31536000, immutable";
  }
  // HTML / SPA shell
  return "public, max-age=0, s-maxage=600, must-revalidate";
}

function withSecurityAndCacheHeaders(response, pathname, status) {
  const newResponse = new Response(response.body, response);
  for (const [key, value] of Object.entries(securityHeaders)) {
    newResponse.headers.set(key, value);
  }
  const cacheControl = getCacheControl(pathname, status);
  if (cacheControl) {
    newResponse.headers.set("Cache-Control", cacheControl);
  }
  return newResponse;
}

// ─── Worker ───
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Preserve non-page methods (API submissions and preflight requests).
    if (request.method !== "GET" && request.method !== "HEAD") {
      return fetch(request);
    }

    // Platform runtime, verification endpoints and static assets bypass the SPA router.
    if (
      runtimePathPrefixes.some((prefix) => pathname.startsWith(prefix)) ||
      isStaticAsset(pathname)
    ) {
      return withSecurityAndCacheHeaders(await fetch(request), pathname, 200);
    }

    // 2. Check for redirects FIRST (before any SPA fallback)
    const redirectDest = resolveRedirect(pathname);
    if (redirectDest) {
      // Open-redirect guard: only allow same-origin, path-only destinations.
      const dest = new URL(redirectDest, url.origin).toString();
      const destUrl = new URL(dest);
      if (destUrl.origin !== url.origin) {
        // Should never happen with our hardcoded map, but defense in depth.
        return new Response("Forbidden", { status: 403 });
      }
      return Response.redirect(dest, 301);
    }

    // 3. Valid application route → pass through to origin (SPA)
    if (isValidRoute(pathname)) {
      return withSecurityAndCacheHeaders(await fetch(request), pathname, 200);
    }

    // 4. Unknown URL → real HTTP 404 (not 200 + SPA shell)
    // Return a minimal branded 404 with noindex header.
    return new Response(
      `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>Page Not Found | YMBS</title>
<style>
  body{margin:0;font-family:Georgia,serif;background:#0a1f3d;color:#f5f1e8;
       display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:2rem}
  .wrap{max-width:480px}
  h1{font-size:2.5rem;margin:0 0 1rem;color:#d4af37}
  p{font-size:1.125rem;line-height:1.6;opacity:.85;margin:0 0 2rem}
  a{display:inline-block;padding:.75rem 1.5rem;background:#d4af37;color:#0a1f3d;
    text-decoration:none;font-weight:600;border-radius:.375rem}
</style>
</head>
<body>
  <div class="wrap">
    <h1>404</h1>
    <p>The page you're looking for doesn't exist or has moved.</p>
    <a href="/">Return to YMBS</a>
  </div>
</body>
</html>`,
      {
        status: 404,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "X-Robots-Tag": "noindex, follow",
          ...securityHeaders,
          "Cache-Control": getCacheControl(pathname, 404),
        },
      },
    );
  },
};
