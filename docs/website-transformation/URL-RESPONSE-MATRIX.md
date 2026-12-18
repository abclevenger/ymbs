# URL Response Matrix — Production Baseline

**Property:** https://ymbs.pro
**Measured:** 2026-12-18
**Method:** unauthenticated HTTP GET with a Googlebot user agent, `allow_redirects=False`, no JavaScript execution. Size = raw response body bytes.

---

## 1. Summary

| Class | Count | Status | Body size | Title | Canonical | Verdict |
|---|---:|---|---|---|---|---|
| Sitemap URLs | 117 | 200 | 32–35 KB | Present | Self-referencing | **Correct** |
| Valid app routes (`validPageRoutes`) | 67 | 200 | 32–35 KB | Present | Self-referencing | **Correct** |
| Unmatched / legacy paths | ~53 | **200** | **12,958 B** | **absent** | **absent** | **Defect** |

Every valid route in `src/lib/routes.ts` was probed individually: **0 of 67 fall back to the shell.** The defect is confined to paths that are not valid routes.

---

## 2. The two response classes

| Body size | What it is | Example |
|---|---|---|
| ~33,000 B | Prerendered document — real `<title>`, canonical, body copy, internal links | `/insights/when-to-hire-fractional-coo` (32,648 B) |
| **12,958 B** | Bare SPA shell — **no `<title>` element at all**, no canonical, no robots meta, no content | `/blog`, `/nonexistent-page-xyz` |

A response with no `<title>` cannot satisfy any "flawless page" criterion. These are the pages holding the Content score down.

---

## 3. Probed legacy and unknown URLs — all 200, zero redirects

| Requested URL | Expected | Actual | Destination | Remediation status |
|---|---|---|---|---|
| `/blog` | 301 → `/insights` | **200** shell | none | Blocked — host |
| `/blog/why-your-new-tech-stack-failed` | 301 → `/insights/why-your-new-tech-stack-failed` | **200** shell | none | Blocked — host |
| `/blog/crm-selection-nonprofits-guide` | 301 → `/insights/crm-selection-nonprofits-guide` | **200** shell | none | Blocked — host |
| `/insights/aligning-internal-communications-change` | 301 → `/insights/aligning-internal-communications-during-change` | **200** shell | none | Blocked — host |
| `/nonexistent-page-xyz` | 404 | **200** shell | none | Blocked — host |
| `/insights/not-a-real-article` | 404 | **200** shell | none | Blocked — host |
| `/services/does-not-exist` | 404 | **200** shell | none | Blocked — host |
| `/insights/aligning-internal-communications-during-change` | 200 | **200** prerendered (32,884 B) | — | **Correct** |

22 legacy/unknown URLs were probed in total. **Zero returned a redirect. Zero returned a 4xx.**

---

## 4. Why the declared remediation does not take effect

Three mechanisms are declared in the repository. None is enforced in production.

| Mechanism | File | Declared | Enforced in production |
|---|---|---|---|
| 301 redirect rules | `public/_redirects` (40+ rules) | Yes | **No** — every rule still returns 200 |
| Static redirect stubs (meta-refresh + canonical + JS) | `public/**/index.html` via `scripts/generate-static-routing.mjs` | Yes | **No** — the stub for the renamed slug exists in `public/` yet the path returns the shell |
| Branded 404 page | `public/404.html` (noindex, branded) | Yes | **No** — unknown paths return 200 shell instead |
| Edge middleware | `functions/_middleware.ts` | Yes | **No** — requires a Functions-capable host |
| Edge worker | `cloudflare/edge-routing-worker.js` | Staged | **Not deployed** — DNS is DNS-only by decision |

Verified: `public/insights/aligning-internal-communications-change/index.html` exists in the repository with a correct canonical and `noindex`, and production still serves the 12,958-byte shell for that path. The host is not serving arbitrary files from `public/`; it serves only the prerendered route output plus a catch-all shell.

---

## 5. Application-level safeguards applied

| Safeguard | Status | Effect |
|---|---|---|
| `SEOHead` now always emits an explicit `robots` directive (`index, follow` unless `noIndex`) | **Implemented** | A valid page that falls back to the shell reasserts indexability after hydration. Prevents accidental inheritance of a shell-level `noindex`. |
| Global `noindex` on the shared shell (`index.html`) | **Deliberately not applied** | The host's prerenderer builds each page from the shell head. A shell-level `noindex` risks propagating to all 117 valid pages. Rejected as unsafe. |
| Stale prerendered stub for the renamed slug | Retained | Harmless; correct if the host ever serves static files. Not the fix. |
| Sitemap | Verified clean | 117 URLs, all 200, all prerendered. No invalid URL is included. |
| Internal links to renamed slugs | Verified clean | All references point at `aligning-internal-communications-during-change`; the legacy mapping exists in `src/lib/routes.ts`. |

### Explicit limitations

- A client-rendered 404 page returning **HTTP 200 is not a 404**. The app cannot set the status code.
- A meta-refresh or JavaScript redirect **is not an HTTP 301**. It does not pass link equity and is not treated as a permanent redirect.
- Neither limitation can be resolved in application code on this host.

---

## 6. Acceptance criteria status

| Criterion | Status |
|---|---|
| All 117 sitemap URLs return 200 with prerendered content | **Met** |
| Known migrated URLs return a single HTTP 301 | **Not met — externally blocked** |
| Unknown URLs return 404/410 | **Not met — externally blocked** |
| No redirect loops or chains | **Met** (no redirects exist at all) |
| No valid page accidentally noindexed | **Met** — verified 0/67 valid routes inherit noindex |
| No invalid URL in sitemap | **Met** |
| No conflicting canonicals | **Met** — 0 duplicate titles, 0 duplicate descriptions across 117 pages |
| Metadata intact | **Met** |
| Regression tests | Passing |

The two unmet criteria require host-level routing. See `HOSTING-ROUTING-ESCALATION.md`.
