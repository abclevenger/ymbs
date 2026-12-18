# YMBS Website Transformation — Master Plan

## Strategic Objectives

1. Increase qualified lead generation.
2. Improve customer experience and conversion rates.
3. Strengthen organic search visibility and AI search discoverability.
4. Establish clear differentiation from traditional consulting and technology companies.
5. Increase recurring revenue opportunities.
6. Connect YMBS services, SCALE™, V.I.T.A.L.™, Elevation, and the Living Technology Record into a cohesive ecosystem.
7. Maintain enterprise-level professionalism, security, and accessibility.

## Brand Architecture (Official Definitions)

| Asset | Definition | Status |
|-------|-----------|--------|
| **YMBS** | Business transformation and fractional executive advisory | Active |
| **SCALE™** | Organizational assessment and readiness methodology (S-C-A-L-E) | Active |
| **V.I.T.A.L.™** | Communications methodology (Visibility → Interest → Trial → Acceptance → Loyalty) | Active |
| **Elevation** | Customer management and service delivery platform | Active |
| **Living Technology Record** | Ongoing technology intelligence and management | Active |
| **Assess → Build → Lead** | Customer engagement model | Active |
| **Mission Foundation™** | Six connected frameworks for strengthening operating foundation | Active |
| **Compass 16** | Leadership methodology (Nestor Ortiz) | Partial — description incomplete, copy pending Michelle/Nestor |

## Phase Roadmap

### Phase 1 — Technical Foundation
**Status: IN PROGRESS**

| ID | Task | Priority | Status | Dependencies | Acceptance Criteria |
|----|------|----------|--------|--------------|---------------------|
| 1.1 | Repository and architecture audit | P1 | DONE | — | BASELINE-AUDIT.md complete |
| 1.2 | Website route inventory | P1 | DONE | 1.1 | ROUTE-INVENTORY.md complete |
| 1.3 | Technical SEO audit | P1 | DONE | 1.2 | SEO-AUDIT.md complete |
| 1.4 | Conversion rate optimization audit | P1 | DONE | 1.2 | CONVERSION-AUDIT.md complete |
| 1.5 | Security and privacy review | P0 | DONE | 1.1 | SECURITY-AUDIT.md complete |
| 1.6 | Brand and content consistency audit | P2 | DONE | 1.1–1.4 | Findings in BASELINE-AUDIT.md |
| 1.7 | Analytics and BI review | P2 | DONE | 1.1 | Findings in CONVERSION-AUDIT.md |
| 1.8 | Master plan and documentation | P1 | DONE | 1.1–1.7 | All docs created |

### Phase 2 — Homepage and Conversion Redesign
**Status: COMPLETE (2.1–2.5) — production verification PENDING**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 2.1 | Hero messaging, CTA hierarchy, homepage redesign | P1 | DONE | 1.3, 1.4 |
| 2.2 | Navigation, IA & customer journey | P1 | DONE | 2.1 |
| 2.3 | Flexible engagement model section & service productization | P1 | DONE | 2.1 |
| 2.4 | Credibility and deliverables section | P2 | DONE (repo) | 2.1 |
| 2.5 | Performance, accessibility & UX optimization | P2 | DONE (repo) | 2.1–2.4 |

#### Phase 2.4 Acceptance Criteria Reconciliation

| Criterion | Status |
|-----------|--------|
| Credibility assets inventoried and classified | DONE — CREDIBILITY-ASSET-REGISTRY.md |
| Homepage credibility section improved | DONE — CredibilitySection.tsx on homepage |
| Client experience architecture established | DONE — CLIENT-EXPERIENCE-AUDIT.md; verified gating intact |
| Reusable case study framework implemented | DONE — CaseStudyTemplate evidenceLevel 1–4 (all studies Level 1) |
| Representative deliverables organized | DONE — DELIVERABLES_LIBRARY (6 groups, 26 items) + DeliverablesLibrary.tsx |
| Executive credibility strengthened where evidence permits | DONE — verified credentials panel; no fabricated bios |
| Portfolio publication requirements documented | DONE — PORTFOLIO-PUBLICATION-CHECKLIST.md; 5 candidates unapproved |
| Internal evidence registry created | DONE — EVIDENCE_REGISTRY in verifiedProof.ts (EVD-001–010) |
| Unsupported claims identified | DONE — fabricated social proof, invented metrics, unapproved portfolios flagged |
| Conversion pathways verified | DONE — credibility/deliverables link to /client-results; Get Clarity preserved |
| Regression suite passing | DONE — 194/194 pass |
| Build status verified | PENDING — harness-owned validation |
| External dependencies documented | DONE — client permissions + TrailGuide config blockers listed |

**Phase 2.5 — COMPLETE (repository). Next Workstream: Phase 3 — Service Productization**

#### Phase 2.5 Acceptance Criteria Reconciliation

| Criterion | Status |
|-----------|--------|
| Performance baseline measured | DONE (repo) — code-level baseline only; Lighthouse/CrUX pending tooling |
| Production bundle analyzed | DONE — BUNDLE-ANALYSIS.md |
| Verified code-splitting improvements implemented | DONE — `React.lazy()` for all ~70 routes; route-sync 22/22 pass |
| Images audited and optimized | DONE — IMAGE-OPTIMIZATION-AUDIT.md; 7 images corrected; WebP/AVIF pending dep approval |
| Font-loading improvements verified | DONE — preconnect + non-discovery stylesheet |
| Responsive defects identified and corrected | DONE — RESPONSIVE-DESIGN-AUDIT.md; no overflow defects found |
| Accessibility issues documented and corrected | DONE (repo) — ACCESSIBILITY-AUDIT.md; no code defects; full WCAG conformance not claimed |
| Third-party overhead evaluated | DONE — async; TrailGuide social-proof blocker open |
| Performance budgets established | DONE — PERFORMANCE-BUDGET.md (thresholds, no invented numbers) |
| Before-and-after measurements recorded | PENDING — no measurement tooling available |
| Regression tests passing | DONE — 194/194 pass |
| Build results verified | PENDING — harness-owned validation |
| Remaining limitations documented | DONE — Lighthouse field data, WebP pipeline, screen-reader pass |

**Phase 2.5 progress (repository):**
- Font loading: CSS `@import` replaced with `<link rel="preconnect">` + non-discovery stylesheet in `index.html` (removes render-blocking sequential font discovery).
- Hero LCP image: `fetchPriority="high"` + explicit dimensions added (`HeroSection.tsx`) to reduce CLS.
- Image audit complete (`IMAGE-OPTIMIZATION-AUDIT.md`): 48 `<img>` occurrences audited across 22 files; 7 below-the-fold images corrected with `loading="lazy" decoding="async"` + explicit dimensions (ScaleSection, TeamSection ×4, WhoWeServe ×4, FractionalCOO, Technology, Elevation ×2); hero LCP image confirmed correctly NOT lazy-loaded; ClientsBar/blog/team pages already correct. WebP/AVIF + `srcset` conversion pending dependency approval.
- **Code splitting implemented and verified** (`BUNDLE-ANALYSIS.md` updated): `App.tsx` uses `React.lazy()` for all ~70 route components + `<Suspense>` with branded `RouteFallback`; only Index/NotFound/Layout synchronous. Route-sync test 22/22 pass — edge route registry safeguard preserved. `LegacyRedirectHandler` stays synchronous for redirect-before-render.
- Performance budget established (`PERFORMANCE-BUDGET.md`): budgets recorded as thresholds to validate once measurement tooling is available — **no performance numbers invented**; no Lighthouse/field tooling in this environment (documented limitation).
- Outstanding: Lighthouse measurement (no tooling), WebP/AVIF pipeline (needs dependency approval), WCAG screen-reader pass (manual), hero WebP variant (needs new brand asset from business owner).

### Phase 3 — Service Productization
**Status: 3.1 COMPLETE (repo) — 3.2 COMPLETE (repo) — 3.3 NEXT**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 3.1 | Commercial service architecture, registry & productization | P1 | DONE (repo) | 1.2 |
| 3.2 | Service packaging & sales experience (Batch A: fractional leadership; Batch B: implementation deliverables + advisory pathways; Batch C: assessment conversion pathways) | P1 | DONE (repo) | 3.1 |
| 3.3 | Industry-Specific Sales Funnels & Customer Acquisition | P1 | NEXT | 3.1 |
| 3.4 | SCALE™ assessment productization | P2 | — | 3.1 |

#### Phase 3.1 Acceptance Criteria Reconciliation

| Criterion | Status |
|-----------|--------|
| Commercial service architecture established | DONE — three-layer Assess/Build/Lead in commercialServices.ts |
| Existing and proposed services clearly distinguished | DONE — `approvalStatus` field: approved / proposed / requires-approval / r&d / not-available |
| Standardized service definitions completed | DONE — SERVICE-DEFINITION-REGISTRY.md (16 approved + 4 proposed) |
| Initial launch offers recommended | DONE — SCALE™ Assessment, Business Clarity Review, Technology Optimization Review |
| Internal pricing framework prepared | DONE (internal only) — PRICING-STRATEGY-INTERNAL.md; all costs PROVISIONAL HYPOTHESIS |
| Recurring revenue pathways documented | DONE — RECURRING-SERVICE-ARCHITECTURE.md |
| Centralized service registry established | DONE — src/lib/commercialServices.ts (typed, single source of truth) |
| Sales qualification framework prepared | DONE — SALES-QUALIFICATION-FRAMEWORK.md |
| Proposal and onboarding framework prepared | DONE — PROPOSAL-AND-ONBOARDING-FRAMEWORK.md |
| Business-owner approval requirements consolidated | DONE — COMMERCIAL-APPROVAL-CHECKLIST.md |
| Regression tests passing | DONE — 207/207 pass (13 new commercial-services tests) |
| Build and TypeScript results verified | DONE — build OK, TypeScript OK |
| No unapproved services exposed publicly | DONE — proposed services excluded from public components |
| No pricing/delivery costs in public bundle | DONE — internal-only docs, not imported by any public component |

#### Phase 3.2 Batch B Acceptance Criteria Reconciliation

| Criterion | Status |
|-----------|--------|
| Reusable deliverables component | DONE — SubServicePage `deliverables?: string[]` |
| All implementation pages populated | DONE — 13/13 pages (100%) with ≥4 deliverables each |
| Empty-state hidden | DONE — section renders only when non-empty |
| Fractional leadership differentiation | DONE — FractionalCOO/CIO/CCO use recurring-advisory framing, not fixed deliverables grid |
| AI governance principles documented | DONE — AI-AUTOMATION-GOVERNANCE-GUIDE.md |
| Vendor-neutral advisory positioning | DONE — TECHNOLOGY-ADVISORY-PATHWAYS.md; disclosure flag for business owner |
| Implementation-to-advisory pathways | DONE — 6 pages link to /strategic-planning; verified by tests |
| Assessment links preserved | DONE — Technology, Cyber, SEO, SCALE assessment links intact |
| Get Clarity primary CTA preserved | DONE — all 13 pages |
| Commercial registry consistency | DONE — no competing registry; no internal pricing in public assets |
| Regression tests passing | DONE — 227/227 pass (20 new) |
| Build/TypeScript verified | DONE — build OK, TypeScript OK |

#### Phase 3.2 Batch C + Communications Layer Reconciliation

| Criterion | Status |
|-----------|--------|
| Assessment conversion pathways | DONE — AssessmentResultsCTA + assessmentRecommendations wired to 4 assessments |
| Assessment retake reset verified | DONE — 5 assessments; 9 tests in assessment-retake.test.ts |
| Duplicate CRM submission on retake | DONE — no retake handler calls submitLead |
| Communications across SCALE pillars | DONE — CommunicationsStrategicLayer on /services/communications |
| Liability framed as readiness | DONE — "Liability & Governance Readiness", counsel collaboration, no legal advice |
| Internal KPI owners / pricing excluded | DONE — verified by communications-layer.test.ts |
| Regression tests passing | DONE — 243/243 pass |
| Build/TypeScript verified | PENDING — harness-owned |

Remaining Phase 3.2 work: none at repository level. Next workstream: Phase 3.3 — Industry-Specific Sales Funnels & Customer Acquisition.

### Phase 4 — CRM and Revenue Automation
**Status: NOT STARTED**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 4.1 | Confirm all CRM custom fields | P0 | — | 1.4 |
| 4.2 | Lead scoring and routing automation | P1 | — | 4.1 |
| 4.3 | Assessment → consultation nurture sequence | P1 | — | 4.1 |
| 4.4 | Recurring revenue opportunity tagging | P2 | — | 4.1 |

### Phase 5 — SEO, AEO, and GEO
**Status: IN PROGRESS**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 5.1 | Resolve HTTP routing (301/404 at edge) | P0 | DONE (local/preview) — production blocked on Cloudflare activation | 1.3 |
| 5.2 | blog.ymbs.pro consolidation | P1 | — | 1.3 |
| 5.3 | AI search / LLM discoverability (llms.txt, entity optimization) | P1 | — | 1.3 |
| 5.4 | Internal linking authority clusters | P2 | — | 1.2, 1.3 |

### Phase 6 — Client Proof and Case Studies
**Status: NOT STARTED**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 6.1 | Verified case study content collection | P1 | — | 1.4 |
| 6.2 | Case study template deployment | P2 | — | 6.1 |
| 6.3 | Testimonial collection (verified only) | P2 | — | 6.1 |

### Phase 7 — SCALE™ Business Intelligence
**Status: NOT STARTED**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 7.1 | SCALE™ assessment dashboard enhancement | P2 | — | 1.4 |
| 7.2 | Assessment result → recommendation engine | P2 | — | 7.1 |
| 7.3 | Pillar-level gap analysis reporting | P3 | — | 7.1 |

### Phase 8 — Living Technology Record
**Status: NOT STARTED**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 8.1 | LTR data model and UI design | P1 | — | 1.1 |
| 8.2 | LTR client portal integration | P2 | — | 8.1, 9.x |
| 8.3 | LTR renewal/alert automation | P3 | — | 8.1 |

### Phase 9 — Elevation Integration
**Status: NOT STARTED**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 9.1 | Elevation portal UX audit | P2 | — | 1.1 |
| 9.2 | Elevation → CRM data sync | P2 | — | 4.1 |
| 9.3 | Elevation client onboarding flow | P3 | — | 9.1 |

### Phase 10 — Growth, Analytics, and Continuous Optimization
**Status: NOT STARTED**

| ID | Task | Priority | Status | Dependencies |
|----|------|----------|--------|--------------|
| 10.1 | Conversion funnel instrumentation | P1 | — | 1.7 |
| 10.2 | A/B testing framework | P2 | — | 10.1 |
| 10.3 | Revenue attribution reporting | P2 | — | 4.1, 10.1 |
| 10.4 | Continuous optimization cadence | P3 | — | 10.1–10.3 |

## Top Priority Findings (from Phase 1)

### P0 — Critical
1. **HTTP routing not enforced at edge** — legacy URLs return 200 (SPA fallback) instead of 301; unknown URLs return 200 instead of 404. Cloudflare Worker implemented (`cloudflare/edge-routing-worker.js`) with 301/404 + security headers + cache-control + open-redirect protection. **Status: Complete (repo) — production pending Cloudflare Worker deployment.** See ROUTE-INVENTORY.md, HTTP-ROUTING-AUDIT.md.
2. **CRM custom fields unconfirmed** — 19 custom fields marked `REQUIRES_CRM_FIELD_CONFIRMATION`. Assessment scores (Cyber, SEO, Technology) and support metadata may silently fail to persist. See CONVERSION-AUDIT.md, CRM-FIELD-REGISTRY.md.
3. **Security headers** — CSP (report-only), HSTS (conservative), X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Cache-Control. **Status: Complete (repo) — implemented in Worker, 46 edge-security tests pass. Production pending Worker deploy.** See SECURITY-HEADER-REGISTRY.md.

### P1 — High
4. **blog.ymbs.pro not consolidated** — separate legacy platform, no canonical consolidation to ymbs.pro.
5. **Compass 16 copy incomplete** — Leadership methodology lacks substantiated description; suppressed pending Michelle/Nestor approval.
6. **Support file uploads disabled** — no storage provider configured; attachment metadata captured but files not transmitted.
7. **TrailGuide social-proof injection** — fabricated activity notifications injected by external script; cannot be controlled from this repository.

### P2 — Important
8. **Sitemap lastmod dates stale** — all set to 2026-08-27/31, not reflecting actual content changes.
9. **No llms.txt** — AI search discoverability not optimized beyond standard schema.
10. **Analytics dev/preview filtering** — GA4 events correctly gated to production, but no real-user performance monitoring (RUM) in place.

### Phase 1.2.2 — Edge Security Hardening (Complete in repo)
- HSTS conservative (no preload/includeSubDomains) — fixed from prior aggressive config.
- CSP report-only with `frame-ancestors 'self'` and `form-action` allowlist.
- Open-redirect protection via `sanitizeSlug` for dynamic `/blog/:slug` routes.
- Cache-Control: immutable for fingerprinted assets, revalidate for HTML, brief for 404s.
- 46 regression tests in `src/test/edge-security.test.ts`.
- **Production pending:** Cloudflare Worker deployment + DNS proxy activation.

### Phase 5 — SEO, AEO & GEO (content library: Complete in repo)
- **50 published Insights articles** — verified `published=50 sitemap=50 added=0 removed=0`
- Modules: `posts-website-growth`, `posts-technology-automation`, `posts-growth-leadership`, `posts-communications-reputation`, `posts-nonprofit-legal`, `posts-operations-leadership`, `posts-coo-messaging`, `posts-website-crm`, `posts-website-tech`
- Duplicate source definitions consolidated (3) so one URL owns each intent; runtime dedupe retained as a safety net
- Sitemap sync script is now idempotent and library-derived (`scripts/sync-insights-sitemap.mjs`)
- Author attribution: YMBS Webmaster byline + `Organization` schema; `authorApproved` gate for advisor bylines
- Internal linking validated: 0 broken `relatedSlugs`
- Tests: 272/272 pass (`insights-content`, `insights-sitemap`, `blog-authorship` cover the pipeline)
- **Production pending:** deploy + Search Console reindex request
- **Owner approval required:** pricing/performance claims, individual bylines
- **Still open:** `blog.ymbs.pro` consolidation (external hosting), prerendering for crawler-visible article HTML, `llms.txt`

### Phase 5 — Search Atlas Recovery (strategy: Complete in repo / account actions: Production pending)
- Baseline reported by owner: Technical 94 · Content 24 · Authority 18 · UX 43 · AI visibility 0 · ~50 organic visits · 10 keywords · 681 backlinks · 260 referring domains (unverified — Search Atlas only)
- **Root diagnosis:** Content and AI-visibility scores are depressed by one mechanical cause — body copy is not in the initial HTML response. Prerendering outranks any content or link work
- Deliverables: `SEARCH-ATLAS-STRATEGY.md`, `KEYWORD-MAP.md`, `SEO-90-DAY-ROADMAP.md`
- Cannibalization: 6 cases identified, 1 requiring owner decision (`/services/seo` vs `/services/technology/website-seo`)
- Content gaps: 5 verified missing intents; publish before any further expansion
- **Production pending (owner, Search Atlas):** URL-prefix property isolation, re-crawl, competitor rebuild by service category, keyword cleanup, branded vs non-branded views, backlink export review, OTTO field-ownership matrix
- **Production pending (engineering):** prerendering, edge 301/404 deployment, `/llms.txt`
- **Owner approval required:** C1 consolidation, prerendering hosting change, OTTO ownership matrix
- No fabricated volumes, difficulty scores, rankings or traffic estimates
