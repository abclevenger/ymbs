# Search Atlas — SEO Recovery & Growth Strategy

**Baseline date:** 2026-12-18
**Scope:** `https://ymbs.pro/` (corporate website only)
**Status:** Repository-level strategy complete. Search Atlas account actions PENDING — no authenticated Search Atlas access from this environment.

---

## 0. Evidence Boundary (read first)

The metrics below were supplied by the business owner from the Search Atlas Site Explorer overview. **They are not independently verified from this repository or from any live Search Atlas API call.**

| Metric | Reported value | Verified here? |
|---|---:|---|
| Technical SEO | 94 | No — Search Atlas only |
| Content | 24 | No — Search Atlas only |
| Authority | 18 | No — Search Atlas only |
| UX Signals | 43 | No — Search Atlas only |
| AI visibility | 0 | No — Search Atlas only |
| Estimated organic traffic | 50 | No — Search Atlas only |
| Organic keywords | 10 | No — Search Atlas only |
| Backlinks | 681 | No — Search Atlas only |
| Referring domains | 260 | No — Search Atlas only |

**No search volumes, keyword difficulty scores, ranking positions, traffic estimates or competitor gap figures are produced in this document.** Producing them without Search Atlas / Search Console access would be fabrication. Every item below is either (a) verifiable from the codebase, or (b) explicitly labelled as an action that requires Search Atlas access.

What *is* verifiable from the repository and is relevant to the reported scores:

- 50 published Insights articles exist across `src/lib/blogPosts.ts` and the `src/lib/blog/posts-*.ts` modules (verified: 50 unique slugs, 50 sitemap entries, 0 drift).
- Every article has a unique SEO title, meta description, canonical, Article + BreadcrumbList JSON-LD, and a service CTA.
- The sitemap is library-derived and idempotent (`scripts/sync-insights-sitemap.mjs`).
- Initial HTML is a bare SPA shell — article body copy is **not** in the crawler-visible response. This is the most plausible mechanical explanation for `AI visibility: 0` and for `Content: 24` despite 49 articles.

---

## 1. Refresh crawl and keyword data

**Cannot be executed from this repository.** Required actions in Search Atlas (owner or authorized user):

1. Site Explorer → re-crawl `https://ymbs.pro/` (full crawl, not sampled).
2. Confirm the crawl is not blocked by the SPA shell — if Search Atlas reports "no content" on article URLs, that confirms the rendering gap in §0 and makes prerendering the top priority.
3. Keyword research → refresh the tracked keyword list against the current 49-article library.
4. Re-pull the Site Explorer overview after the crawl to establish a true post-crawl baseline (the supplied numbers may predate the 50-article expansion).

---

## 2. Property isolation (`ymbs.pro` vs `app.ymbs.pro` vs client subdomains)

The reported Authority/Content figures are almost certainly contaminated by unrelated properties. Recommended configuration:

| Property | Type | Include in corporate reporting? |
|---|---|---|
| `https://ymbs.pro/` | **URL-prefix** property | Yes — this is the corporate website |
| `app.ymbs.pro` | Separate property | No — application surface, not marketing content |
| Client subdomains (client sites hosted under the same account) | Separate properties | No — client work must never be attributed to YMBS corporate |

**Why URL-prefix and not domain property:** a domain property on `ymbs.pro` would absorb `app.ymbs.pro` and any `*.ymbs.pro` client hosting. A URL-prefix property on `https://ymbs.pro/` isolates the marketing site exactly.

**Actions (Search Atlas, owner):**
1. Create/confirm a URL-prefix project for `https://ymbs.pro/`.
2. Remove `app.ymbs.pro` and all client domains from the corporate project's competitor and keyword sets.
3. Re-baseline after isolation — the Authority and Content scores will move, and the new numbers are the ones worth tracking.

---

## 3. Keyword tracking cleanup

**Cannot be executed from this repository.** Rules to apply when the owner edits the tracked list:

**Remove** any tracked keyword that is:
- A client brand name or client service term (client SEO belongs in a separate project).
- A YMBS acronym collision — "YMBS" alone matches unrelated entities and produces false competitor matches.
- A term with no corresponding YMBS service page or article (tracking a keyword you cannot rank for wastes the slot).

**Keep** keywords that map to a real URL in `KEYWORD-MAP.md`.

---

## 4. Commercially relevant keyword opportunities

Grouped by revenue line. These are **topic/intent targets, not volume claims.** Each must be validated in Search Atlas keyword research before prioritization.

### Website development & SEO
- small business website redesign / rebuild
- website redesign without losing SEO
- small business website cost
- why isn't my website generating leads
- local SEO for small business
- website accessibility compliance
- SEO vs paid ads for small business

### CRM & automation
- small business CRM implementation
- CRM setup for service business
- GoHighLevel consultant / GoHighLevel implementation partner
- CRM and website integration
- business process automation for small business
- reduce SaaS / software spend

### AI & technology consulting
- AI automation for small business
- AI readiness assessment
- small business technology audit
- fractional CIO / technology advisor
- technology stack review
- custom software vs off-the-shelf

### Fractional COO / operations
- fractional COO
- fractional COO cost
- fractional COO vs consultant
- outsourced COO services
- operational assessment small business
- SOP development for small business

### Strategic communications
- fractional chief communications officer
- strategic messaging consultant
- brand messaging framework
- crisis communications planning
- executive communications strategy

### Leadership & organizational
- leadership accountability systems
- strategic planning facilitation
- organizational change management
- board governance nonprofit
- nonprofit succession planning

---

## 5. Long-tail, high-intent opportunities

Long-tail targets are the realistic near-term wins given 10 organic keywords and low authority. Chosen for **specific intent + existing page coverage** (so no new content is required to compete):

| Long-tail intent | Existing URL that should own it |
|---|---|
| "how much does a small business website cost" | `/insights/how-much-does-a-small-business-website-cost` |
| "fractional COO cost" | `/insights/fractional-coo-cost-and-scope` |
| "fractional COO vs consultant" | `/insights/fractional-coo-vs-consultant` |
| "when to hire a fractional COO" | `/insights/when-to-hire-fractional-coo` |
| "CRM implementation checklist" | `/insights/crm-implementation-checklist-small-business` |
| "why isn't my website generating leads" | `/insights/why-your-website-isnt-generating-leads` |
| "website migration without losing SEO" | `/insights/website-migration-without-losing-search-visibility` |
| "what does a fractional CCO do" | `/insights/what-does-a-fractional-cco-do` |
| "SOPs employees actually use" | `/insights/creating-sops-employees-actually-use` |
| "nonprofit board governance basics" | `/insights/nonprofit-board-governance-essentials` |
| "law firm intake automation" | `/insights/law-firm-intake-automation-guide` |
| "how to get recommended by AI search" | `/insights/getting-recommended-by-ai-search-engines` |

These are the pages to prioritize for internal links, prerendering and reindex requests — not new articles.

---

## 6. Competitor analysis

**Cannot be executed from this repository.** Guidance for the owner:

- Remove any competitor auto-matched on the "YMBS" acronym — those are false positives and will distort every gap analysis.
- Add competitors by **service category**, not by name similarity:
  - Fractional executive / COO firms
  - SMB technology consulting and MSP-adjacent advisors
  - CRM / automation implementation partners
  - Communications and PR consultancies serving professional services
- Compare on **service-page** overlap, not homepage overlap. YMBS competes page-by-page.

---

## 7. Keyword → page mapping

See `KEYWORD-MAP.md` for the full primary/secondary mapping across all service pages and the 49 articles.

---

## 8. Cannibalization and missing clusters

### Confirmed cannibalization risks (from codebase inspection)

| # | Competing URLs | Shared intent | Recommendation |
|---|---|---|---|
| C1 | `/services/technology/website-seo` and `/services/seo` | "website development / SEO services" | Consolidate to one commercial page; 301 the weaker. **Owner decision required.** |
| C2 | `/fractional-coo` + 4 COO articles | "fractional COO" | Keep service page on commercial intent; articles stay informational. Add explicit cross-links so Google sees the hierarchy. |
| C3 | `/strategic-messaging` + `/michelle-griffith` + `/insights/strategic-messaging-framework-for-small-business` | "strategic messaging" | Service page owns commercial; article owns "how to build a framework"; profile owns personal-brand queries. Differentiate H1s. |
| C4 | `/nonprofit-consulting` + `/mission-driven-organizations` | "nonprofit consulting" | Differentiate: one is service, one is audience. Ensure H1s are not near-duplicates. |
| C5 | `/law-firm-technology` + `/law-firm-pr-system` | "law firm technology / marketing" | Distinct enough; keep. |
| C6 | `/blog` and `/blog/:slug` vs `/insights` | duplicate blog | `/blog` redirects client-side only; needs a real 301 at the edge (see HTTP-ROUTING-AUDIT.md). |

### Missing content clusters (requested topics with no published article)

Verified by slug inventory — these were on the expansion list but are **not** in the library:

1. **GoHighLevel vs HubSpot** — highest commercial value gap. Directly supports `/services/technology/crm-workflow`.
2. **Business growth readiness checklist** — supports `/scale` and `/fractional-coo`.
3. **Fractional executive leadership vs full-time hiring** — supports `/integrated-executive-advisory`.
4. **Building a business that doesn't depend on its founder** — adjacent to `tribal-knowledge-trap-nonprofits` but SMB-framed.
5. **Cybersecurity fundamentals for small businesses** — existing article is nonprofit-framed (`cybersecurity-basics-mission-driven-orgs`); SMB intent is uncovered.

Recommendation: publish these 5 before adding any further topics. Do not exceed 55 articles without a consolidation review.

---

## 9. Prioritize articles with existing impressions

**Requires Search Console / Search Atlas data.** Method once data is available:

1. Export Search Console → Performance → Pages, last 6 months, for `https://ymbs.pro/`.
2. Filter to `/insights/*`.
3. Rank by impressions (not clicks) — high-impression / low-CTR pages are the cheapest wins.
4. For each: rewrite the title and meta description to match the actual query, add 2–3 internal links from service pages, request reindex.
5. Do **not** rewrite the body first. Title/meta/internal-link changes are reversible and higher-yield.

---

## 10. Backlink audit

**Cannot be executed from this repository.** 681 backlinks / 260 referring domains is a healthy ratio for a site with 10 organic keywords — authority is not the binding constraint; **content depth and indexation are.**

Owner actions in Search Atlas:
1. Export the backlink profile.
2. Flag referring domains that are: unrelated client sites, low-quality directories, or link-farm patterns.
3. **Do not disavow** without a documented manual-action or negative-SEO reason. Disavowing at 260 RDs risks removing legitimate links.
4. Check anchor text distribution — if "YMBS" dominates, branded anchors are over-represented and non-branded anchors should be earned editorially.

---

## 11. Legitimate editorial link opportunities

No paid links, no PBNs, no link exchanges. Realistic editorial targets:

- **Local/regional business associations and chambers** — YMBS is veteran-owned; veteran business councils and SBA-adjacent resource partners publish member resources.
- **Nonprofit sector publications** — guest commentary on nonprofit technology modernization and board governance (the library already covers both).
- **Legal industry publications** — law firm intake automation and legal cybersecurity are strong, specific topics with editorial demand.
- **Practitioner roundups** — fractional executive and COO communities frequently publish "expert advice" compilations.
- **Original data** — the SCALE™ framework and the communications KPI scorecard are citable assets; publishing them as standalone reference pages gives editors something to link to.

---

## 12. OTTO coordination

OTTO modifies metadata and content at the edge. Source-level changes in this repository can conflict with it.

**Rules:**
1. One owner per field. If OTTO manages title/meta for a URL, do not also change it in `SEOHead` without disabling the OTTO rule for that URL.
2. Never let OTTO and source both emit canonical, robots or schema — duplication is worse than either alone.
3. Review OTTO recommendations against `SEO-AUDIT.md` before accepting; reject anything that contradicts a source-level decision already made.
4. Keep exactly one OTTO installation (verified previously — do not add a second).
5. OTTO must not reintroduce the fabricated social-proof notifications; that remains an open external blocker.

---

## 13. AI visibility campaign (currently 0)

`AI visibility: 0` is consistent with the SPA-shell rendering gap. Priority order:

1. **Prerender article and service HTML** so body copy, H1 and JSON-LD are in the initial response. This is the single highest-leverage fix.
2. **Publish `/llms.txt`** — site summary, service list, canonical article index.
3. **Answer real buyer questions** as standalone, extractable sections. The questions prospective YMBS customers actually ask:
   - "What does a fractional COO do, and how much does it cost?"
   - "Do I need a new website or is my current one fixable?"
   - "What's the difference between a CRM and a project management tool?"
   - "How do I know if my business needs AI or just better processes?"
   - "Who can help a small nonprofit modernize its systems on a small budget?"
   - "How do I keep my website rankings when I redesign?"
   - "What does a fractional communications officer actually deliver?"
   - "How do I get my business recommended by ChatGPT or AI search?"
4. **Entity consistency** — the same one-sentence YMBS description everywhere (site, schema, llms.txt, social profiles).

Do not treat `llms.txt` or schema as a guaranteed citation mechanism. Content quality and crawlability come first.

---

## 14. Branded vs non-branded reporting

Set up two saved views in Search Atlas / Search Console:

| View | Definition | What it tells you |
|---|---|---|
| Branded | Queries containing "ymbs", "yellow mountain", "yellow mountain business solutions" | Brand demand and reputation |
| Non-branded | Everything else | Actual SEO performance |

**Why it matters here:** with 10 organic keywords, branded terms likely account for most of the 50 estimated visits. Non-branded is the number that must grow. Report both separately from now on; a blended number hides the problem.

---

## 15. 90-day roadmap

See `SEO-90-DAY-ROADMAP.md`.

---

## 16. Coordination with the 50-article initiative

- Do **not** commission new articles until the 5 gaps in §8 are filled.
- Do **not** exceed 55 articles without a cannibalization review.
- Every new article must be added to `KEYWORD-MAP.md` with a primary keyword and a supporting service page.
- Every new article must ship with: unique title/meta, canonical, Article + BreadcrumbList JSON-LD, 2–3 contextual internal links, one service CTA, sitemap entry (automated).
- Prerendering must land before the next content batch, otherwise new articles inherit the same indexation ceiling as the existing 49.

---

## Owner approvals required

1. Property isolation in Search Atlas (URL-prefix for `ymbs.pro`).
2. Competitor list rebuild by service category.
3. C1 consolidation decision (`/services/seo` vs `/services/technology/website-seo`).
4. Backlink disavow — **no action recommended**; approval only if a manual action appears.
5. Prerendering implementation (hosting-level change).
6. OTTO field ownership matrix.
