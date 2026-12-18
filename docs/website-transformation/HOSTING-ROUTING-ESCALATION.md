# Hosting Routing Escalation — Soft 404s and Legacy Redirects

**Property:** https://ymbs.pro
**Status:** Externally blocked — requires host support or owner authorization for edge routing
**Date:** 2026-12-18

---

## 1. The problem in one paragraph

Every URL that is not a valid application route returns **HTTP 200** with a 12,958-byte SPA shell containing no `<title>`, no canonical and no content. That includes `/blog`, all `/blog/:slug` legacy paths, renamed article slugs, and arbitrary nonsense paths. Roughly 53 such URLs are in the crawl. Search engines see them as thin duplicate pages rather than as redirects or missing pages. The repository already declares 40+ correct 301 rules, a branded 404 page and static redirect stubs; **the host does not enforce any of them.**

---

## 2. Reproducible evidence for the escalation

Send these exact requests. Expected vs actual is unambiguous.

```bash
# 1. Legacy blog path — declared 301 to /insights
curl -sI https://ymbs.pro/blog
# Expected: HTTP/1.1 301, Location: /insights
# Actual:   HTTP/1.1 200, no Location

# 2. Unknown path — should be 404
curl -sI https://ymbs.pro/nonexistent-page-xyz
# Expected: HTTP/1.1 404
# Actual:   HTTP/1.1 200

# 3. Renamed article slug — declared 301 to the current slug
curl -sI https://ymbs.pro/insights/aligning-internal-communications-change
# Expected: HTTP/1.1 301, Location: /insights/aligning-internal-communications-during-change
# Actual:   HTTP/1.1 200

# 4. Body of any of the above — note the missing <title>
curl -s https://ymbs.pro/blog | grep -c "<title>"
# Expected: 1
# Actual:   0
```

| Request | Expected | Actual | Body |
|---|---|---|---|
| `GET /blog` | 301 → `/insights` | **200** | 12,958 B, no `<title>` |
| `GET /nonexistent-page-xyz` | 404 | **200** | 12,958 B, no `<title>` |
| `GET /insights/aligning-internal-communications-change` | 301 → current slug | **200** | 12,958 B, no `<title>` |
| `GET /insights/when-to-hire-fractional-coo` | 200 | **200** | 32,648 B, correct title + canonical |

**Business impact:** ~31% of the crawled URL surface is a soft 404. The Holistic Content score is 24/100 against 117 genuinely good pages. Publishing additional articles increases the denominator without changing the numerator.

---

## 3. What the host must support (in priority order)

| # | Capability | Why it matters | Priority |
|---|---|---|---|
| 1 | Serve a real **HTTP 404** for unmatched paths (custom 404 document) | Removes ~53 soft 404s from the crawl | **P0** |
| 2 | Enforce **server-side 301** redirect rules (a `_redirects`-style file or a routing UI) | Recovers legacy link equity; `/blog/*` → `/insights/*` | **P0** |
| 3 | Route-specific response headers | Allows `X-Robots-Tag: noindex` on the shell as a stopgap | P1 |
| 4 | Rewrite exclusions / SPA-fallback opt-out | Lets static files in `public/` be served before the catch-all | P1 |

If only #1 and #2 are available, the routing defect is fully resolved.

---

## 4. Escalation message (ready to send)

> Our site on your hosting platform returns HTTP 200 for every unmatched path, serving a bare application shell with no `<title>` tag. We have a `_redirects` file with 40+ permanent redirect rules, a `404.html`, and static redirect stubs under `public/`, and none of them are enforced in production.
>
> Reproductions:
> - `GET /blog` → returns 200; expected 301 to `/insights`
> - `GET /nonexistent-page-xyz` → returns 200; expected 404
> - `GET /insights/aligning-internal-communications-change` → returns 200; expected 301 to `/insights/aligning-internal-communications-during-change`
>
> Valid routes are unaffected — they return correctly prerendered documents of ~33 KB. Only unmatched paths are wrong.
>
> Please confirm: (1) does the platform support server-side permanent redirects, and through what configuration? (2) does it support a custom 404 document served with a real 404 status? (3) can SPA fallback be disabled or scoped so files in `public/` are served first?

---

## 5. Edge-level fallback — prepared, not activated

`cloudflare/edge-routing-worker.js` already implements genuine 301s, genuine 404s, security headers and canonical normalisation, keyed to the single authoritative route registry in `src/lib/routes.ts`.

**Not activated.** DNS remains DNS-only by decision. Enabling it requires owner authorization and carries these risks:

| Risk | Mitigation |
|---|---|
| Proxy status change alters TLS and caching behaviour | Validate on a staging hostname first; keep TTL low during cutover |
| Worker could intercept API, form, booking or chat traffic | Worker is scoped to HTML navigations only; asset and API paths pass through |
| Redirect loop between worker and origin | Worker emits redirects before origin fetch; loops impossible by construction |
| Publishing workflow conflicts | Worker is independent of the publish pipeline; rollback is a single toggle |
| Subdomain impact (`app.`, `seo.`) | Proxy only `ymbs.pro` and `www`; leave other records DNS-only |

**Rollback:** set the proxied record back to DNS-only. Propagation is minutes at a low TTL. No application code changes are involved.

**Rule design constraints (already satisfied in the worker):**
- Exact-match rules for known legacy URLs, mapped to their closest replacement — never to the homepage.
- Wildcard only for `/blog/*` → `/insights/*`, preserving the slug.
- Query strings preserved on redirect.
- Unknown paths return 404, not a redirect.

---

## 6. What is already done in application code

| Item | Status |
|---|---|
| `SEOHead` emits an explicit `robots` directive on every page | Implemented — prevents a valid page inheriting a shell-level `noindex` |
| Route registry is the single source of truth for valid, noindex, dynamic and legacy routes | Implemented |
| Sitemap contains only 200, prerendered, canonical URLs | Verified — 117/117 |
| Internal links use current slugs only | Verified |
| Global shell `noindex` | **Rejected as unsafe** — the prerenderer builds page heads from the shell; it would risk noindexing all 117 pages |

---

## 7. Post-remediation verification plan

Once the host enforces routing:

1. Re-run the probe set in §2 — expect 301, 301, 404, 200.
2. Confirm `/blog/*` resolves in one hop, no chains.
3. Confirm unknown paths return 404 with the branded document.
4. Confirm all 117 sitemap URLs still return 200 with prerendered content.
5. Request a fresh crawl in Search Atlas.
6. In Search Console, check `Crawled – currently not indexed` and `Soft 404` — the shell URLs should drain.
7. Resubmit the sitemap.
8. **Then** measure the Content score. Do not assume it rises; verify it.

---

## 8. Commercial content — prepared, not published

Three service pages are drafted as gaps and held pending demand validation and executive approval:

- Fractional CIO / CTO services
- Fractional Chief Communications Officer services
- Fractional executive versus full-time executive hiring

No new articles should be published until routing is resolved or formally accepted as blocked.
