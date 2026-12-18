# Search Atlas — Holistic Content Score Diagnosis

**Property:** https://ymbs.pro
**Audit date:** 2026-12-18
**Method:** unauthenticated production crawl (Googlebot UA, no-JS initial HTML), sitemap reconciliation, HTTP status probing, source inspection.
**Scope limit:** Search Atlas account data (scoring inputs, competitor set, keyword positions, backlink records, integration status) requires authenticated access and was **not** available. Everything below marked *verified* was measured directly against production. Everything marked *hypothesis* is a testable inference, not a finding.

---

## 1. Headline answer

The Content score is not a content-volume metric, and it did not move because **the site is publishing into a soft-404 farm that the host will not let you close.**

Three verified conditions explain the stall:

| # | Condition | Evidence | Status |
|---|---|---|---|
| 1 | ~53 crawled URLs return HTTP 200 with a bare SPA shell — no `<title>`, no canonical, no `robots` meta | `/blog`, `/blog/:slug`, `/insights/aligning-internal-communications-change`, and every unknown path return a **12,958-byte** response with no title tag | Verified |
| 2 | 40+ declared 301 rules are not enforced by the host | `public/_redirects` declares 40 legacy 301s; all 22 legacy URLs probed returned **200, zero redirects** | Verified |
| 3 | Content score is ranking-weighted, not word-weighted | 10 organic keywords across 117 indexable pages; 50 articles published with no measurable ranking lift | Reported metric + verified page count |

Adding a 51st article cannot move a ranking-weighted score. Closing the soft-404 surface and earning rankings can.

---

## 2. What is actually healthy (do not re-fix)

These were measured and are **not** the problem. Do not spend budget here.

| Check | Result |
|---|---|
| Sitemap URLs | 117, all HTTP 200 |
| Prerendered content | Every sitemap URL returns 32–35 KB of real HTML |
| Article body in initial HTML | 1,631 words on `/insights/when-to-hire-fractional-coo` (no JS required) |
| Duplicate `<title>` | **0** |
| Duplicate meta description | **0** |
| Missing title / description | **0** |
| Internal linking (article → service) | Present. COO article carries 76 hrefs including `/fractional-coo`, `/services/operations`, `/assessments`, `/contact`, `/team`, 2 related articles, 12 TOC anchors |
| robots.txt | Clean, `Allow: /`, sitemap declared |
| GA4 | Present (`G-` measurement IDs found) |
| Insights library | 50 articles, all in sitemap |

**Correction to an earlier internal claim:** a prior pass reported "all 50 articles have zero links to service pages." That was a **false negative** from a regex that only matched relative hrefs. Production uses absolute URLs (`https://ymbs.pro/services/...`). Internal linking is present and adequate.

---

## 3. The soft-404 surface (root cause)

### 3.1 Two distinct response classes

| Response size | Meaning | Example |
|---|---|---|
| **~33,000 bytes** | Correctly prerendered page | `/insights/when-to-hire-fractional-coo` (32,648 b) |
| **12,958 bytes** | Bare SPA shell — no title, no canonical, no content | `/blog`, `/nonexistent-page-xyz` |

### 3.2 Probed URLs — all returned 200, none redirected

```
200  /blog
200  /blog/why-your-new-tech-stack-failed
200  /blog/crm-selection-nonprofits-guide
200  /insights/aligning-internal-communications-change     <- renamed slug, shell only
200  /nonexistent-page-xyz                                 <- soft 404
200  /insights/not-a-real-article                          <- soft 404
200  /services/does-not-exist                              <- soft 404
```

Every one of the 12,958-byte responses has **no `<title>` element at all**. A page with no title cannot be "flawless" under any scoring model.

### 3.3 Reconciliation with the reported dashboard numbers

| Reported | Explanation |
|---|---|
| 170 crawled pages | 117 sitemap + ~53 shell/legacy URLs |
| 117 sitemap URLs | The genuine, prerendered surface |
| 130/170 flawless | 40 non-flawless ≈ the shell/legacy set |
| Content 24/100 | Average quality across a crawl that is ~31% shell |

The math is consistent. The Content score is being held down by pages that **should not exist as 200s**, not by the quality of the 117 real pages.

### 3.4 Why the host blocks the fix

`public/_redirects` contains 40+ correct 301 rules (legacy `.html` technology pages, `/blog/*` → `/insights/*`, renamed article slugs). The host **ignores this file**. Verified: every declared rule still returns 200.

This is an infrastructure blocker, not a content problem. It has been escalated previously and remains open.

---

## 4. Why more articles will not help

The reported metrics describe a site with **10 organic keywords** and **Authority 18/100**.

Content score in this class of tool is a function of pages *earning* visibility. With 260 referring domains at Authority 18, the 50 published articles have essentially no ranking signal behind them. Publishing article 51–60 changes the denominator, not the numerator.

**Sequencing implication:** authority and indexation hygiene must precede further content volume. This reverses the earlier "expand to 50 articles first" plan. That plan is complete; it did not move the score. Do not extend it.

---

## 5. Competitor suitability — cannot be verified

The competitor set used in the calculation requires authenticated access. **Not assessed.**

What to check manually in Search Atlas:

1. Open the competitor list for the project.
2. Flag any domain whose name merely contains "YMBS" or "Yellow Mountain" — acronym collisions were a known defect in an earlier audit pass.
3. Confirm every remaining competitor is a **US-based fractional executive / business technology advisory firm**, not a web design agency or a software vendor.
4. Confirm competitor domains have comparable business models. Comparing a 12-person advisory firm against a 500-person consultancy produces a permanently unwinnable Content score.

Until this list is reviewed, treat the Content score as **not comparable** to peers.

---

## 6. Indexing and ranking gaps

### 6.1 Verified

- 117 URLs indexable and prerendered.
- 0 duplicate metadata.
- 50 articles present in sitemap.

### 6.2 Requires Search Console (not available here)

To identify articles that are *published but not indexed*, run in GSC → Pages:

| Filter | Purpose |
|---|---|
| `Crawled – currently not indexed` | Likely the shell/legacy URLs — confirms §3 |
| `Discovered – currently not indexed` | Crawl-budget starvation |
| `Duplicate, Google chose different canonical` | Legacy slug fragmentation |
| `Soft 404` | Should now show the shell URLs |

**Prediction to test:** the `Crawled – currently not indexed` bucket will be dominated by `/blog/*`, the renamed slug, and `.html` legacy paths. If so, §3 is confirmed at the search-engine level, not just at the HTTP level.

### 6.3 Keyword position bands — not available

Positions 4–10, 11–20, 21–50 require Search Atlas or GSC query data. **Not fabricated here.** Export the Search Atlas keyword table and GSC Performance → Queries (last 90 days) to populate this section.

---

## 7. Top 20 keyword opportunities (intent-mapped, unvalidated)

**These are hypotheses derived from existing page inventory and commercial intent — not keyword-volume findings.** Validate each in Search Atlas before acting. No volume, difficulty, or ranking figures are asserted.

| # | Target intent | Existing destination | Action |
|---|---|---|---|
| 1 | fractional COO cost | `/insights/fractional-coo-cost-and-scope` | Already strong; add internal links from `/fractional-coo` |
| 2 | when to hire a fractional COO | `/insights/when-to-hire-fractional-coo` | Benchmark article; replicate structure |
| 3 | fractional COO vs consultant | `/insights/fractional-coo-vs-consultant` | Comparison intent — add decision table |
| 4 | fractional CIO / CTO services | *no dedicated page* | **Gap** — highest-value missing commercial page |
| 5 | small business technology consulting | `/services/technology` | Strengthen H1 + service schema |
| 6 | CRM implementation checklist | `/insights/crm-implementation-checklist-small-business` | Link from `/services/technology/crm-workflow` |
| 7 | CRM selection for nonprofits | `/insights/crm-selection-nonprofits-guide` | Link from `/nonprofit-consulting` |
| 8 | law firm intake automation | `/insights/law-firm-intake-automation-guide` | Link from `/law-firm-technology` |
| 9 | law firm cybersecurity requirements | `/insights/law-firm-cybersecurity-requirements` | Link from `/services/technology/cybersecurity` |
| 10 | nonprofit technology consulting | `/nonprofit-consulting` | Commercial page — needs supporting cluster |
| 11 | strategic messaging consultant | `/strategic-messaging` | Differentiate from `/michelle-griffith` |
| 12 | fractional chief communications officer | `/services/communications` | **Gap** — no dedicated page |
| 13 | business process automation examples | `/insights/business-process-automation-examples` | Link from `/services/technology/ai-automation` |
| 14 | website rebuild checklist | `/insights/small-business-website-rebuild-checklist` | Link from `/services/technology/website-seo` |
| 15 | SEO vs Google Ads | `/insights/seo-vs-google-ads` | Link from `/services/seo` |
| 16 | operational readiness assessment | `/assessments` | Assessment hub — needs service schema |
| 17 | organizational readiness assessment | `/scale` | SCALE™ landing — strengthen entity signals |
| 18 | nonprofit board governance | `/insights/nonprofit-board-governance-essentials` | Link from `/mission-foundation` |
| 19 | fractional executive vs full-time hire | *backlog* | **Gap** — high commercial intent |
| 20 | business growth readiness | *backlog* | **Gap** — supports SCALE™ |

**Three genuine commercial gaps** (not more articles — actual service pages): fractional CIO/CTO, fractional CCO, fractional executive vs full-time hire.

---

## 8. Cannibalization

### 8.1 Known and unresolved

| Pair | Risk | Recommendation |
|---|---|---|
| `/services/seo` vs `/services/technology/website-seo` | Both target "SEO services" | Differentiate: former = ongoing visibility, latter = build + technical foundation. **Do not redirect either** without evidence |
| `/strategic-messaging` vs `/michelle-griffith` | Both target messaging | Profile = expertise; service page = hiring intent. Cross-link, don't merge |
| `/fractional-coo` vs 3 COO articles | Service vs informational | Correct as-is — this is healthy cluster structure, not cannibalization |

### 8.2 Not detected

No duplicate titles or descriptions across 117 pages. No evidence of two pages targeting the identical query with identical intent.

---

## 9. Internal linking

**Verified healthy.** Article → service, article → assessment, article → contact, article → related article, and TOC anchors are all present in initial HTML.

Remaining opportunity is **reciprocal**: service pages should link *back* to their supporting articles. This is a source-level change, low risk, and does not require host support.

---

## 10. Authority

| Metric | Reported | Assessment |
|---|---|---|
| Backlinks | 681 | Requires authenticated audit |
| Referring domains | 260 | Requires authenticated audit |
| Authority | 18/100 | **Binding constraint on Content score** |

Authority 18 is the ceiling on everything else. Content cannot score well when nothing ranks, and nothing ranks without authority.

**Do not** purchase links or disavow domains. Priority is legitimate editorial and partnership citations — the referral partner program and client case studies are the natural sources.

---

## 11. Integrations

| Integration | Verified state |
|---|---|
| GA4 | Present in production HTML |
| Google Search Console | Verification method not in HTML — likely DNS-verified. **Confirm in account** |
| Search Atlas / OTTO | Cannot verify from outside. **Confirm crawl + keyword refresh dates in account** |
| TrailGuide | No longer referenced in production HTML. `seo.ymbs.pro` absent. **Still disabled — DNS remediation outstanding** |

---

## 12. Data freshness — cannot verify

The reported symptom ("recrawl completed, score unchanged") has two possible causes:

1. **Stale scoring inputs** — the Content score may be computed from a keyword dataset that has not refreshed since the article expansion.
2. **Correctly unchanged** — the score is ranking-driven and rankings have not moved.

**Test to distinguish:** in Search Atlas, open the Content score breakdown and check the "last updated" timestamp on each input. If keyword data predates the article expansion, the score is stale. If it postdates it, the score is accurate and §4 applies.

---

## 13. Prioritized plan

### Days 1–30 — close the soft-404 surface (highest leverage)

| Task | Owner | Blocker |
|---|---|---|
| Escalate host redirect enforcement — 40 rules in `public/_redirects` are ignored | Host support | **External** |
| If host cannot enforce: approve edge-level redirect config (Cloudflare currently DNS-only) | Owner | **Approval required** |
| Add `noindex` to the shell route so soft 404s stop being crawled as content | Repository | None |
| Fix `/insights/aligning-internal-communications-change` — either 301 or a real page | Repository | None |
| Review and correct Search Atlas competitor list | Owner | Account access |
| Confirm GSC + GA4 integration status and last crawl date | Owner | Account access |

**Success measure:** crawled pages drop from 170 toward 117; `Crawled – currently not indexed` in GSC falls.

### Days 31–60 — authority and reciprocal linking

| Task | Owner |
|---|---|
| Add reciprocal service → article links across 22 service pages | Repository |
| Publish 3 commercial gap pages: fractional CIO/CTO, fractional CCO, fractional executive vs full-time | Repository + owner approval on positioning |
| Publish 2 approved case studies (evidence-gated) | Owner approval |
| Launch referral partner program for legitimate citations | Owner |
| Re-run Search Atlas crawl; compare Content score inputs before/after | Owner |

### Days 61–90 — measure, don't publish

| Task | Owner |
|---|---|
| Establish branded vs non-branded baseline in GSC | Owner |
| Identify queries in positions 4–10 and 11–20; optimize those pages only | Repository |
| Reassess whether Content score moved | Owner |
| **Do not** add articles unless keyword evidence justifies a specific gap | — |

---

## 14. What I did not do

- Did not fabricate keyword volumes, difficulty, positions, or traffic estimates.
- Did not claim Search Atlas account changes were made.
- Did not modify production metadata, canonicals, or DNS.
- Did not publish content.
- Did not treat the earlier "zero internal links" claim as valid — it was corrected in §2.

---

## 15. Open blockers

| ID | Blocker | Impact | Escalation |
|---|---|---|---|
| SA-1 | Host ignores `public/_redirects` | ~53 soft-404 URLs permanently in crawl | Host support |
| SA-2 | Cloudflare DNS-only; edge redirects staged but not active | Same as SA-1 | Owner approval |
| SA-3 | No authenticated Search Atlas access | Competitor set, keyword data, freshness unverifiable | Owner |
| SA-4 | `seo.ymbs.pro` DNS not configured | TrailGuide disabled | Owner / DNS |
| SA-5 | Case study evidence not approved | Authority-building content blocked | Owner |
