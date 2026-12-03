/**
 * Edge Worker security regression tests — Phase 1.2.2
 *
 * Tests the pure helper functions exported from cloudflare/edge-routing-worker.js:
 *   - securityHeaders (HSTS conservative, CSP report-only, frame protection)
 *   - resolveRedirect (open-redirect protection, slug sanitization)
 *   - getCacheControl (caching rules for assets, HTML, 404)
 *   - sanitizeSlug (path traversal / protocol-relative rejection)
 *
 * These validate the EDGE LAYER security controls, not React Router behavior.
 *
 * Run: bunx vitest run src/test/edge-security.test.ts
 */

import { describe, it, expect } from "vitest";
import {
  securityHeaders,
  resolveRedirect,
  getCacheControl,
  sanitizeSlug,
  normalize,
  isStaticAsset,
  isValidRoute,
} from "../../cloudflare/edge-routing-worker.js";

// ---------------------------------------------------------------------------
// HSTS — must be conservative (no preload, no includeSubDomains)
// ---------------------------------------------------------------------------

describe("HSTS configuration", () => {
  it("sets a Strict-Transport-Security header", () => {
    expect(securityHeaders["Strict-Transport-Security"]).toBeTruthy();
  });

  it("does NOT include preload", () => {
    expect(securityHeaders["Strict-Transport-Security"]).not.toContain(
      "preload",
    );
  });

  it("does NOT include includeSubDomains", () => {
    expect(securityHeaders["Strict-Transport-Security"]).not.toContain(
      "includeSubDomains",
    );
  });

  it("uses a reasonable max-age", () => {
    const hsts = securityHeaders["Strict-Transport-Security"];
    expect(hsts).toMatch(/max-age=\d+/);
    const maxAge = parseInt(hsts.match(/max-age=(\d+)/)[1], 10);
    expect(maxAge).toBeGreaterThanOrEqual(31536000);
    expect(maxAge).toBeLessThanOrEqual(63072000);
  });
});

// ---------------------------------------------------------------------------
// CSP — report-only with frame-ancestors and form-action
// ---------------------------------------------------------------------------

describe("Content-Security-Policy", () => {
  const csp = securityHeaders["Content-Security-Policy-Report-Only"];

  it("is report-only (not enforced yet)", () => {
    expect(securityHeaders).toHaveProperty(
      "Content-Security-Policy-Report-Only",
    );
    expect(securityHeaders).not.toHaveProperty("Content-Security-Policy");
  });

  it("includes frame-ancestors 'self' (clickjacking protection)", () => {
    expect(csp).toContain("frame-ancestors 'self'");
  });

  it("includes form-action restricting to self and LeadConnector backend", () => {
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("https://backend.leadconnectorhq.com");
  });

  it("sets object-src to none", () => {
    expect(csp).toContain("object-src 'none'");
  });

  it("sets base-uri to self", () => {
    expect(csp).toContain("base-uri 'self'");
  });

  it("does NOT use wildcard script-src", () => {
    expect(csp).not.toMatch(/script-src \*/);
  });

  it("allows LeadConnector widget origins", () => {
    expect(csp).toContain("https://widgets.leadconnectorhq.com");
  });

  it("does NOT allow arbitrary https wildcards in script-src", () => {
    // Extract script-src directive
    const scriptSrcMatch = csp.match(/script-src ([^;]+)/);
    expect(scriptSrcMatch).toBeTruthy();
    const scriptSrc = scriptSrcMatch[1];
    expect(scriptSrc).not.toContain("https://*");
  });
});

// ---------------------------------------------------------------------------
// Other security headers
// ---------------------------------------------------------------------------

describe("Other security headers", () => {
  it("sets X-Content-Type-Options: nosniff", () => {
    expect(securityHeaders["X-Content-Type-Options"]).toBe("nosniff");
  });

  it("sets X-Frame-Options: SAMEORIGIN", () => {
    expect(securityHeaders["X-Frame-Options"]).toBe("SAMEORIGIN");
  });

  it("sets a restrictive Referrer-Policy", () => {
    expect(securityHeaders["Referrer-Policy"]).toBe(
      "strict-origin-when-cross-origin",
    );
  });

  it("sets Permissions-Policy disabling sensitive APIs", () => {
    const pp = securityHeaders["Permissions-Policy"];
    expect(pp).toContain("camera=()");
    expect(pp).toContain("microphone=()");
    expect(pp).toContain("geolocation=()");
    expect(pp).toContain("payment=()");
  });
});

// ---------------------------------------------------------------------------
// Open redirect protection
// ---------------------------------------------------------------------------

describe("Open redirect protection", () => {
  it("resolves legitimate legacy redirects to same-origin paths", () => {
    const dest = resolveRedirect("/technology");
    expect(dest).toBe("/services/technology");
    expect(dest?.startsWith("/")).toBe(true);
  });

  it("resolves /blog/:slug with a safe slug", () => {
    expect(resolveRedirect("/blog/my-article")).toBe("/insights/my-article");
  });

  it("rejects protocol-relative slugs (open redirect)", () => {
    expect(resolveRedirect("/blog//evil.com")).toBeNull();
  });

  it("rejects path-traversal slugs", () => {
    expect(resolveRedirect("/blog/../../etc")).toBeNull();
    expect(resolveRedirect("/blog/..%2F..%2F")).toBeNull();
  });

  it("rejects slugs with leading slashes", () => {
    expect(resolveRedirect("/blog//absolute-path")).toBeNull();
  });

  it("rejects slugs with spaces", () => {
    expect(resolveRedirect("/blog/some article")).toBeNull();
  });

  it("rejects slugs with special characters", () => {
    expect(resolveRedirect("/blog/art;icle")).toBeNull();
    expect(resolveRedirect("/blog/art?icle")).toBeNull();
    expect(resolveRedirect("/blog/art#icle")).toBeNull();
  });

  it("rejects null bytes in slugs", () => {
    expect(resolveRedirect("/blog/art\0icle")).toBeNull();
  });

  it("rejects excessively long slugs", () => {
    const longSlug = "a".repeat(201);
    expect(resolveRedirect(`/blog/${longSlug}`)).toBeNull();
  });

  it("accepts slugs with hyphens and underscores", () => {
    expect(resolveRedirect("/blog/my-cool_article")).toBe(
      "/insights/my-cool_article",
    );
  });

  it("all hardcoded redirect destinations are path-only (same-origin)", () => {
    // resolveRedirect only returns values from the hardcoded map or
    // constructed /insights/:slug — verify none escape to external origins.
    const testInputs = [
      "/technology",
      "/operations",
      "/blog",
      "/home",
      "/index.html",
      "/blog/some-article",
    ];
    for (const input of testInputs) {
      const dest = resolveRedirect(input);
      if (dest !== null) {
        expect(dest.startsWith("/")).toBe(true);
        expect(dest.startsWith("//")).toBe(false);
        expect(dest.includes("://")).toBe(false);
      }
    }
  });
});

// ---------------------------------------------------------------------------
// sanitizeSlug unit tests
// ---------------------------------------------------------------------------

describe("sanitizeSlug", () => {
  it("accepts clean alphanumeric slugs", () => {
    expect(sanitizeSlug("my-article")).toBe("my-article");
    expect(sanitizeSlug("Article123")).toBe("Article123");
  });

  it("rejects empty input", () => {
    expect(sanitizeSlug("")).toBeNull();
    expect(sanitizeSlug(null)).toBeNull();
  });

  it("rejects path traversal", () => {
    expect(sanitizeSlug("../secret")).toBeNull();
    expect(sanitizeSlug("a/..")).toBeNull();
  });

  it("rejects protocol-relative URLs", () => {
    expect(sanitizeSlug("//evil.com")).toBeNull();
  });

  it("rejects leading slash", () => {
    expect(sanitizeSlug("/absolute")).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Cache-Control rules
// ---------------------------------------------------------------------------

describe("Cache-Control rules", () => {
  it("caches static assets immutably (fingerprinted by Vite)", () => {
    const cc = getCacheControl("/assets/index-abc123.js", 200);
    expect(cc).toContain("immutable");
    expect(cc).toContain("max-age=31536000");
  });

  it("caches images with long max-age", () => {
    const cc = getCacheControl("/logo.webp", 200);
    expect(cc).toContain("max-age=31536000");
  });

  it("caches fonts immutably", () => {
    const cc = getCacheControl("/fonts/inter.woff2", 200);
    expect(cc).toContain("immutable");
  });

  it("revalidates HTML but allows CDN edge caching", () => {
    const cc = getCacheControl("/services/technology", 200);
    expect(cc).toContain("must-revalidate");
    expect(cc).toContain("s-maxage");
  });

  it("caches 404 responses briefly so corrections get re-crawled", () => {
    const cc = getCacheControl("/unknown-page", 404);
    expect(cc).toContain("max-age=300");
    expect(cc).not.toContain("immutable");
  });

  it("does not set Cache-Control for 301 redirects (browser-native)", () => {
    expect(getCacheControl("/technology", 301)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// normalize / isStaticAsset / isValidRoute (smoke)
// ---------------------------------------------------------------------------

describe("normalize", () => {
  it("strips trailing slashes", () => {
    expect(normalize("/services/")).toBe("/services");
  });

  it("preserves root", () => {
    expect(normalize("/")).toBe("/");
  });

  it("collapses multiple trailing slashes", () => {
    expect(normalize("/services///")).toBe("/services");
  });
});

describe("isStaticAsset", () => {
  it("recognizes common asset extensions", () => {
    expect(isStaticAsset("/app.js")).toBe(true);
    expect(isStaticAsset("/style.css")).toBe(true);
    expect(isStaticAsset("/logo.png")).toBe(true);
    expect(isStaticAsset("/font.woff2")).toBe(true);
  });

  it("does not classify HTML routes as static assets", () => {
    expect(isStaticAsset("/services/technology")).toBe(false);
    expect(isStaticAsset("/")).toBe(false);
  });
});

describe("isValidRoute", () => {
  it("accepts known page routes", () => {
    expect(isValidRoute("/")).toBe(true);
    expect(isValidRoute("/services/technology")).toBe(true);
    expect(isValidRoute("/scale/assessment")).toBe(true);
  });

  it("accepts dynamic /insights/:slug routes", () => {
    expect(isValidRoute("/insights/some-article")).toBe(true);
  });

  it("rejects unknown URLs", () => {
    expect(isValidRoute("/this-does-not-exist")).toBe(false);
    expect(isValidRoute("/fake-path-987654")).toBe(false);
  });
});
