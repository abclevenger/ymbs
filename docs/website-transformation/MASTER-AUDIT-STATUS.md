# Master Audit Status — YMBS Implementation

**Last updated:** 2026-12-18
**Scope:** repository implementation, preview verification, production verification
**Production:** https://ymbs.pro

---

## 1. Executive summary

The site is technically sound and commercially under-built. Technical SEO,
performance and accessibility were already at or near ceiling before this audit;
the binding constraints are (a) a hosting layer that cannot emit real 301/404
responses, and (b) thin commercial proof — no portfolio, no case studies, no
referral partner path.

This session closed the commercial gap that does **not** depend on hosting:

- A governed portfolio registry replaced a page that had hard-coded nine
  projects with invented performance claims and private preview links.
- One verified case study is live: the YMBS website transformation itself.
- A referral partner program page exists with an inquiry form.
- Unverified project names were removed from the public registry entirely.

Routing remains **externally blocked**. No Cloudflare proxying, Worker deploy or
DNS change was made.

**Regression suite: 413/413 passing across 27 files. Build: OK.**

---

## 2. Implementation inventory

| Workstream | Repo | Preview | Production | Status |
|---|---|---|---|---|
| Prerendering / static routing | ✅ | ✅ | ✅ (117 sitemap URLs) | COMPLETE |
| Explicit robots directive | ✅ | ✅ | ✅ | COMPLETE |
| Sitemap integrity (no dupes, no noindex) | ✅ | ✅ | ✅ | COMPLETE |
| True HTTP 301 / 404 | ❌ | ❌ | ❌ | BLOCKED (hosting) |
| Portfolio registry + `/portfolio` | ✅ | ✅ | not deployed | COMPLETE (repo) |
| Case study template + detail page | ✅ | ✅ | not deployed | COMPLETE (repo) |
| Referral partner program `/partners` | ✅ | ✅ | not deployed | COMPLETE (repo) |
| Engagement card hover/focus pattern | ✅ | ✅ | ✅ | COMPLETE |
| SCALE™ assessment + CRM | ✅ | ✅ | ✅ (pre-existing) | COMPLETE |
| Three proposed service pages | draft only | — | — | APPROVAL REQUIRED |
| Search Atlas score inputs | documented | — | — | BLOCKED (vendor data) |
| Cloudflare edge fallback | staged | — | not activated | APPROVAL REQUIRED |

---

## 3. Completed vs outstanding

### Completed this session
1. Portfolio data model (`src/lib/portfolio/types.ts`) with publication gates:
   `published` → detail page + sitemap entry; `approval-required` → name only;
   `draft` → never rendered; `internal-only` → never rendered.
2. `/portfolio` with industry + service facets, live result count, empty state.
3. `/portfolio/ymbs-website-transformation` — verified case study with real
   Lighthouse deltas, canonical, `index, follow`.
4. `/partners` referral program with attribution-aware inquiry form.
5. Removal of nine unverified project records (see §5).
6. 65 new tests; suite grew 348 → 413.

### Outstanding
- Publish the portfolio and partner pages to production (requires deploy).
- Owner classification of the 16 candidate projects.
- Written client permission before any name-only listing.
- Hosting escalation response.

---

## 4. Production vs preview discrepancies

| Item | Preview | Production |
|---|---|---|
| `/portfolio`, `/portfolio/*`, `/partners` | renders with prerendered HTML | not yet deployed |
| Unknown URLs | SPA shell, HTTP 200 | SPA shell, HTTP 200 |
| Legacy URLs | client redirect | HTTP 200 shell, no 301 |
| Sitemap | 117 URLs | 117 URLs (new pages not yet added) |

Production was **not** re-crawled this session. The 117-URL figure is the
historical baseline from `URL-RESPONSE-MATRIX.md`, not a fresh measurement.

---

## 5. Verified defects

**D1 — Fabricated portfolio claims (FIXED).** The prior `/portfolio` listed nine
projects with invented metrics ("+45% Lead Conversion", "Top 3 Local SEO
Ranking") and linked to private `*.vibepreview.com` URLs. Both are prohibited:
an unsourced percentage is a fabricated claim, and a preview deployment is not a
public site.

**D2 — Invented project records (FIXED).** `projects-listed.ts` contained nine
names absent from the owner's candidate list, each with an invented preview URL
and description. The registry is now empty; unverified names exist only as
`draft` candidates and are never rendered.

**D3 — Soft 404s (OPEN, BLOCKED).** Unmatched paths return HTTP 200 with a bare
shell. 40+ declared redirect rules are ignored by the host. See
`HOSTING-ROUTING-ESCALATION.md`.

**D4 — TrailGuide DNS (OPEN, BLOCKED).** `seo.ymbs.pro` does not resolve;
tracking endpoint intentionally left disabled.

---

## 6. Commercial opportunities

1. Publish `/portfolio` + case study — the only page on the site that shows
   delivered work rather than describing capability.
2. Convert the 16 candidates into evidence-backed entries; each needs an
   engagement classification and a measurement source.
3. `/partners` gives MSPs, accountants, attorneys and agencies a low-friction
   entry point that is not a sales call.
4. Reciprocal service ↔ article links remain the cheapest ranking lever on
   existing pages (see §9).

---

## 7. Portfolio project inventory

**Published (1):** Yellow Mountain Business Solutions — documented, measured,
owner-controlled.

**Candidates (16, `draft`, never rendered):** El Mesón de Pepe, Vent Doctor,
Dirty Dryer Vent Cleaning, Signs By ASAP, On-Site Towing, Iceberg Heating &
Cooling, Top Sliding Door, Florida Inter.net, AQUANAUTS, iGolf4VETS, Learning
Gate, LaBelle Downtown Revitalization, Mission Impact Legal Advisors, Alliance
Party, RangeLocal, plus Elevation (internal product, `internal-only`).

Each requires: engagement type, written client permission, measurement source.
No candidate may be described as a completed engagement before then.

---

## 8. Integration status

| Integration | Status | Note |
|---|---|---|
| CRM form tracking | ✅ wired | existing helper, unchanged |
| SCALE™ assessment routing | ✅ | existing |
| Google Search Console | unverified this session | requires authorized access |
| GA4 | unverified this session | requires authorized access |
| Search Atlas | BLOCKED | vendor-side inputs not exposed |
| TrailGuide | BLOCKED | DNS unresolved |

---

## 9. Performance measurements

Historical baseline, **not re-measured this session**:

| Metric | Value |
|---|---:|
| Desktop performance | 98 |
| Mobile performance | 92 |
| Accessibility | 100 |
| Lighthouse SEO | 100 |
| Best practices | 96 |
| Agentic browsing | 2/2 |

New pages add no dependencies, no animation libraries and no client-side data
fetching, so the budget is unchanged. Re-measure after deploy.

---

## 10. Regression results

```
Test Files  27 passed (27)
     Tests  413 passed (413)
Build: OK
```

New coverage: portfolio registry gates, preview-URL leakage, case study
evidence, partner attribution, robots directive, sitemap integrity.

---

## 11. External blockers

| Blocker | Owner | Impact |
|---|---|---|
| Host cannot emit 301/404 | hosting vendor | soft 404s, no legacy equity transfer |
| Search Atlas scoring inputs | vendor | Content 24/100 unexplained |
| TrailGuide DNS | DNS owner | no rank tracking |
| Client permissions | business owner | portfolio limited to 1 entry |

---

## 12. Required owner approvals

1. Deploy `/portfolio`, `/portfolio/*`, `/partners` to production.
2. Classify each of the 16 candidates (engagement / prospect / demo / internal).
3. Approve or reject name-only listing per client.
4. Approve the three draft service pages — only after demand validation.
5. Authorize (or decline) Cloudflare proxying for edge redirects.

---

## 13. Prioritized backlog

**P0 — protect**
- Deploy portfolio + partner pages; add to sitemap and prerender manifest.
- Re-run `scripts/validate-routing.mjs` against production after deploy.

**P1 — revenue**
- Owner classification of candidates → promote cleared entries to
  `approval-required`.
- Second case study from the first cleared client engagement.
- Verify SCALE™ → CRM → consultation path end-to-end in production.

**P2 — search**
- Reciprocal service ↔ Insights links on the 10 highest-impression articles.
- GSC-backed keyword pull to replace vendor keyword data.

**P3 — expansion**
- Draft service pages, only with demand evidence.

---

## 14. Exact next task

Deploy `/portfolio`, `/portfolio/ymbs-website-transformation` and `/partners`,
then add the two new public paths to `public/sitemap.xml`, the prerender
manifest and the edge route table, and re-run `scripts/validate-routing.mjs`
against production to confirm 200 + real `<title>` on all 119 URLs.
