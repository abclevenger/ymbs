# YMBS 90-Day SEO Growth Roadmap

**Baseline (owner-supplied, unverified):** Technical 94 · Content 24 · Authority 18 · UX 43 · AI visibility 0 · ~50 organic visits · 10 keywords · 681 backlinks · 260 referring domains.

**Diagnosis:** Technical is not the problem. Authority is adequate for the site's age. **Content (24) and AI visibility (0) are the binding constraints**, and both trace to the same mechanical cause: article and service body copy is not present in the initial HTML response.

---

## Days 1–30 — Unblock indexability and fix measurement

| # | Action | Owner | Evidence of completion |
|---|---|---|---|
| 1 | Isolate `https://ymbs.pro/` as a URL-prefix property; remove `app.ymbs.pro` and client domains from corporate reporting | Owner (Search Atlas) | New baseline pulled from isolated property |
| 2 | Re-crawl the site in Search Atlas; confirm whether article URLs return content | Owner | Crawl report shows article body text |
| 3 | **Prerender article + service HTML** so H1, body copy, canonical and JSON-LD are in the first response | Engineering | `curl` of an article URL returns body copy without JS |
| 4 | Deploy real 301/404 at the edge (Cloudflare Worker already prepared) | Engineering + Owner | `curl -I` shows 301 for legacy, 404 for unknown |
| 5 | Publish `/llms.txt` | Engineering | `https://ymbs.pro/llms.txt` returns 200 |
| 6 | Rebuild competitor list by service category; delete acronym false-positives | Owner | Competitor set reviewed |
| 7 | Clean tracked keywords: remove client terms and unmapped terms | Owner | Tracked list maps 1:1 to `KEYWORD-MAP.md` |
| 8 | Set up branded vs non-branded saved views | Owner | Two saved views exist |
| 9 | Export Search Console page-level impressions for `/insights/*` | Owner | CSV available for Day 31 work |

**Exit criteria:** article HTML is crawler-visible; edge returns real status codes; measurement is isolated and split.

---

## Days 31–60 — Convert existing content into rankings

No new articles in this window. Fix what exists.

| # | Action | Owner | Evidence |
|---|---|---|---|
| 10 | For the top 10 high-impression / low-CTR articles: rewrite title + meta to match actual queries | Engineering | Diff on `posts-*.ts` |
| 11 | Add 2–3 contextual internal links from each service page to its mapped articles (see `KEYWORD-MAP.md`) | Engineering | Link count per service page ≥ 3 |
| 12 | Add reciprocal links from articles back to their service page | Engineering | Every article has ≥ 1 service CTA link |
| 13 | Request reindex for the 12 long-tail URLs in `SEARCH-ATLAS-STRATEGY.md` §5 | Owner | Search Console reindex log |
| 14 | Resolve C1 cannibalization (`/services/seo` vs `/services/technology/website-seo`) | Owner decision → Engineering | One canonical commercial SEO page |
| 15 | Differentiate H1s for C3 (`/strategic-messaging` vs `/insights/strategic-messaging-framework-*`) and C4 (`/nonprofit-consulting` vs `/mission-driven-organizations`) | Engineering | H1s no longer near-duplicate |
| 16 | Backlink profile export and quality review — **no disavow** unless a manual action appears | Owner | Reviewed export, documented decision |
| 17 | Review OTTO recommendations against `SEO-AUDIT.md`; establish field-ownership matrix | Owner + Engineering | Matrix documented; no duplicate canonical/robots/schema |

**Exit criteria:** every service page links to ≥ 3 supporting articles; no unresolved cannibalization; reindex requests submitted.

---

## Days 61–90 — Fill the five content gaps and build authority

| # | Action | Owner | Evidence |
|---|---|---|---|
| 18 | Publish the 5 gap articles (GoHighLevel vs HubSpot first) | Engineering | 5 new slugs in library + sitemap |
| 19 | Add each new article to `KEYWORD-MAP.md` with primary keyword + supporting service page | Engineering | Map updated |
| 20 | Publish SCALE™ framework and communications KPI scorecard as citable reference pages | Engineering | Two standalone reference URLs |
| 21 | Pursue 3–5 legitimate editorial links (veteran business councils, nonprofit sector publications, legal industry publications) | Owner | New referring domains logged |
| 22 | Re-baseline all Search Atlas metrics from the isolated property | Owner | Before/after table |
| 23 | Re-run AI visibility check after prerendering + `llms.txt` | Owner | AI visibility score movement recorded |

**Exit criteria:** 54 published articles, 5 new referring domains, AI visibility measured post-prerender.

---

## What this roadmap deliberately does NOT do

- No new articles before prerendering lands — new content would inherit the same indexation ceiling.
- No paid links, PBNs or link exchanges.
- No disavow at 260 referring domains without a manual action.
- No invented volume, difficulty or traffic projections.
- No keyword stuffing or doorway pages.
- No second blog system.

## Success measures (to be filled from real data, not estimated)

| Metric | Baseline | Day 30 | Day 60 | Day 90 |
|---|---:|---:|---:|---:|
| Non-branded organic keywords | 10 (blended) | — | — | — |
| Non-branded organic visits | — | — | — | — |
| Indexed article URLs | — | — | — | — |
| AI visibility score | 0 | — | — | — |
| Content score | 24 | — | — | — |

Cells stay empty until measured. Filling them with estimates would defeat the purpose of the audit.
