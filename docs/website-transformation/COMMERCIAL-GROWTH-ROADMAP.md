# YMBS Commercial Growth Roadmap — Persistent Implementation Tracker

**Owner:** YMBS
**Created:** 2026-12-18
**Purpose:** Single source of truth for the Phase 2 commercial growth workstream.
Update this file after every implementation phase so work can resume without
re-reading the whole repository.

Status vocabulary (used consistently below):

| Status | Meaning |
|---|---|
| **Verified** | Implemented and exercised in this repository (tests/build). |
| **Needs improvement** | Exists but does not yet meet the Phase 2 objective. |
| **Missing** | Not implemented. |
| **Blocked** | Depends on an external system, credential or approval. |
| **Approval required** | Cannot ship without business-owner sign-off. |

---

## 1. Audit result — what already exists

| Capability | Status | Evidence |
|---|---|---|
| Brand identity, design system, navigation | Verified | `src/index.css`, `src/components/layout/*`, `navData.ts` |
| Responsive hero + pre-hydration critical CSS | Verified | `HeroSection.tsx`, `index.html`, `src/test/hero-critical-css.test.ts` |
| Homepage conversion sections (problems, disciplines, Assess→Build→Lead, ecosystem, engagement models, credibility, deliverables, final CTA) | Verified | `src/components/home/*` |
| SCALE™ five-pillar assessment, scoring, draft resume, retake | Verified | `ScaleAssessment.tsx`, `scaleAssessmentData.ts`, `src/test/assessment-retake.test.ts` |
| SCALE™ → CRM payload (overall + 5 pillar scores + answers + type + result) | Verified (repository) / **Blocked** (field persistence) | `src/lib/crm.ts`, `CRM-FIELD-REGISTRY.md` |
| Centralised CRM mapping + honeypot + throttle | Verified | `src/lib/crm.ts`, `src/test/crm.test.ts` |
| Contact form with service preselect (`?service=`) | Verified | `src/lib/contactPreselect.ts`, `src/test/contact-preselect.test.ts` |
| Case study template + 5 published case studies | Verified | `CaseStudyTemplate.tsx`, `src/pages/CaseStudy*.tsx` |
| Insights directory, filters, expertise, methodologies | Verified | `src/pages/Insights.tsx`, `src/components/insights/*` |
| Editorial authorship with approval flags | Verified | `src/lib/blogPosts.ts`, `src/test/blog-authorship.test.ts` |
| Exit-intent modal (engagement-gated, Insights-excluded) | Verified | `src/lib/exitIntent.ts`, `src/test/exit-intent.test.tsx` |
| Chat widget (deferred, single instance) | Verified | `index.html` |
| Structured data (Organization, Person, Article, Breadcrumb, CollectionPage, ItemList) | Verified | `src/lib/schema.ts`, `src/lib/seo.ts` |
| Referral partner page | **Needs improvement** | `src/pages/PartnerNetwork.tsx` — no inquiry form or attribution |
| Living Technology Record | **Needs improvement** | Referenced in copy; no dedicated landing page or conversion path |
| SCALE™ → executive routing | **Verified (new this phase)** | `src/lib/scaleRouting.ts`, `ScaleExecutiveRouting.tsx`, `src/test/scale-routing.test.ts` |
| Genuine HTTP 301 / 404 at the host | **Blocked** | Host serves SPA fallback; see `HTTP-ROUTING-AUDIT.md` |
| TrailGuide / `seo.ymbs.pro` integration | **Blocked** | DNS + endpoint unverified; pixel disabled |
| Search Atlas property isolation | **Blocked** | Requires authenticated account access |
| Real-user performance monitoring (field data) | **Missing** | Only lab (Lighthouse) data available |

---

## 2. Phase A — Conversion and credibility

| # | Task | Status | Notes |
|---|---|---|---|
| A1 | Homepage positioning clarity within five seconds | Verified | Hero eyebrow/headline/subheadline carry the positioning; copy owned by the communications team — do not reword |
| A2 | Remove genuine duplicate homepage sections | Verified | Responsive/prerender duplication ruled out before removal |
| A3 | Service architecture audit (problem → customer → outcomes → deliverables → process → CTA) | Verified | `SERVICE-PAGE-ARCHITECTURE.md`, `SubServicePage.tsx` deliverables |
| A4 | Case study infrastructure | Verified | 4 evidence levels in `CASE-STUDY-FRAMEWORK.md` |
| A5 | Case study content | **Approval required** | Client names, testimonials and metrics need written permission |
| A6 | Insights authorship / reviewer fields | **Approval required** | Owner queue in `ARTICLE-CONTENT-AUDIT.md` |
| A7 | SCALE™ → named executive next step | **Verified** | New in this phase |

## 3. Phase B — Revenue infrastructure

| # | Task | Status | Notes |
|---|---|---|---|
| B1 | SCALE™ results before capture | Verified | Results render before the optional hand-off |
| B2 | Marketing consent separated from assessment participation | Verified | Consent is a separate field, not a gate |
| B3 | CRM attribution (landing page, referrer, UTMs, service, assessment) | Verified (repository) / **Blocked** (persistence) | `src/lib/attribution.ts` |
| B4 | Duplicate contact / duplicate event prevention | Verified | Throttle + honeypot + `crm.test.ts` |
| B5 | Executive assignment in CRM | **Blocked** | Needs a confirmed custom field ID; routing is implemented in the UI only |
| B6 | Referral partner inquiry form + attribution | **Missing** | Next priority in this phase |
| B7 | Website transformation portfolio | **Needs improvement** | `Portfolio.tsx` exists; before/after metrics undocumented |

## 4. Phase C — Search authority

| # | Task | Status | Notes |
|---|---|---|---|
| C1 | `/services/seo` vs `/services/technology/website-seo` differentiation | Verified | Distinct H1, metadata, intent and cross-links |
| C2 | Legacy `/blog` → `/insights` redirects | **Blocked** | Host ignores `public/_redirects`; edge config staged, not activated |
| C3 | Genuine 404 for unknown URLs | **Blocked** | Same hosting limitation |
| C4 | Entity architecture (Organization, Person, Service, Article) | Verified | `src/lib/schema.ts` |
| C5 | Internal linking / topic clusters | Verified | `KEYWORD-MAP.md`, `RelatedReading.tsx` |
| C6 | Search Atlas / OTTO compatibility | **Blocked** | Field-ownership policy documented; account actions pending |

## 5. Phase D — Sustainable growth

| # | Task | Status | Notes |
|---|---|---|---|
| D1 | Living Technology Record landing page | **Missing** | Must not market unbuilt features |
| D2 | Business KPI reporting (leads by service, booking rate, assessment completion) | **Missing** | Requires analytics access |
| D3 | Real-user Core Web Vitals monitoring | **Missing** | Needs field data source |
| D4 | SCALE™ benchmarking / original research | **Missing** | Requires a real, consented dataset — do not fabricate |

---

## 6. Non-negotiable safeguards (re-verify each phase)

- Desktop performance ≥ 95, mobile ≥ 90, mobile LCP ≤ 2.5 s, CLS ≤ 0.01
- Accessibility 100, technical SEO 100, agentic browsing 2/2
- All existing regression tests passing (baseline at time of writing: 333)
- Responsive hero variants, pre-hydration rendering, critical CSS intact
- CRM, forms, booking, chat, analytics, consent untouched
- No Cloudflare DNS or proxy changes without explicit approval

## 7. External blockers (tracked separately, do not block Phase A–D work)

1. **Hosting** — no server-level 301/404. Escalation documented in `HTTP-ROUTING-AUDIT.md`.
2. **CRM field persistence** — 9 SCALE fields registered; contact-record verification pending.
3. **TrailGuide** — `seo.ymbs.pro` DNS unverified; integration disabled.
4. **Search Atlas** — account-level isolation and keyword cleanup need authenticated access.
5. **Client permissions** — case studies, testimonials, logos.

## 8. Next task

**B6 — Referral partner inquiry form** on `/partner-network`, reusing `submitLead`
with referral attribution and no commission or contractual language.
