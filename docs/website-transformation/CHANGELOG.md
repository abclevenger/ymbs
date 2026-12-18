# YMBS Website Transformation — Changelog

All entries are chronological (oldest first). Statuses cross-reference MASTER-PLAN.md (current progress) and DECISION-LOG.md (architectural/business decisions).

---

## Phase 1 — Technical Foundation (Documentation Only)

### 2026-12-03
- Created `docs/website-transformation/` directory structure
- Created `README.md` — documentation index
- Created `MASTER-PLAN.md` — 10-phase roadmap with task tracking
- Created `BASELINE-AUDIT.md` — architecture, stack, integrations, technical debt
- Created `ROUTE-INVENTORY.md` — 83 routes, redirects, HTTP routing problem
- Created `SEO-AUDIT.md` — metadata, sitemap, schema, AI search readiness
- Created `CONVERSION-AUDIT.md` — CTA hierarchy, 9 forms, CRM integration
- Created `SECURITY-AUDIT.md` — headers, auth, privacy, dependencies
- Created `CHANGELOG.md` — this file
- Created `DECISION-LOG.md` — key decisions

### Key Findings
- **P0:** Edge routing not enforced (200 for all URLs including 404s and redirects)
- **P0:** 19 CRM custom fields unconfirmed (assessment score data loss risk)
- **P0:** No security headers (CSP, X-Frame-Options, etc.)
- **P1:** blog.ymbs.pro not consolidated
- **P1:** TrailGuide social-proof injection cannot be controlled from repo
- **P1:** No prerendering — initial HTML is empty shell

### No Production Changes
Phase 1 is documentation-only. No code, routes, redirects, metadata, or configuration were modified.

---

## Phase 4.1 — CRM Data Integrity & Lead Capture Reliability

### 2026-12-03
- Audited all 9 website forms against centralized CRM utility (`src/lib/crm.ts`)
- Confirmed all forms route through `submitLead` — no silent failures, no false success
- Built complete CRM field registry: 10 confirmed (registered IDs), 31 unconfirmed (`REQUIRES_CRM_FIELD_CONFIRMATION`)
- Verified SCALE assessment submits 7 registered custom fields (overall + 5 pillars + answers)
- Verified Cyber/SEO/Technology score fields are coded but require CRM field creation
- Verified Executive Readiness booking wired to CRM (fixed in prior phase)
- Verified Support file uploads capture metadata (binary upload blocked until storage configured)
- Verified Support dynamic fields use discrete custom fields (not flattened)
- Verified lead attribution utility captures first/latest touch UTMs
- Created CRM-INTEGRATION-AUDIT.md, CRM-FIELD-REGISTRY.md, CRM-FIELD-SETUP-CHECKLIST.md, FORM-INTEGRITY-TEST-RESULTS.md, LEAD-ATTRIBUTION-PLAN.md
- Test suite: 140/140 pass (27 CRM tests)

---

## Phase 5.1 — HTTP Routing and Indexability

### 2026-12-03
- Established hosting architecture: AI Studio (Vibe) static hosting, not Cloudflare
- Confirmed root cause: SPA catch-all returns 200 for all paths; `_redirects` and `functions/_middleware.ts` are not executed by the host
- Regenerated static routing fallback files (25 files in `public/`) from authoritative `src/lib/routes.ts`
- Verified `cloudflare/edge-routing-worker.js` stays in sync with routes.ts (route-sync test extended)
- Created `HTTP-ROUTING-AUDIT.md` and `HTTP-ROUTING-TEST-RESULTS.md`
- Ran full test suite: 140/140 pass
- Production HTTP 301/404 enforcement remains blocked until Cloudflare proxying is enabled on the domain (documented as external action)

---

## Phase 1.2 — Security Hardening & Production Infrastructure Readiness

### 2026-12-03
- Reconciled CRM field counts: 31 unconfirmed fields confirmed across categories (no duplication with the 35 category-listed fields)
- Evaluated infrastructure options: AI Studio + Cloudflare Worker vs. Vercel migration vs. separate secure backend
- Recommendation: AI Studio + Cloudflare Worker (simplest sustainable; preserves existing publishing workflow)
- Created INFRASTRUCTURE-OPTIONS.md, SECURITY-HARDENING-PLAN.md, SECURITY-HEADER-REGISTRY.md, THIRD-PARTY-SCRIPT-INVENTORY.md, DATA-PRIVACY-INVENTORY.md, SECURE-FILE-STORAGE-PLAN.md, PRODUCTION-READINESS-CHECKLIST.md
- Added honeypot field component (`src/components/HoneypotField.tsx`) for form abuse prevention
- Added per-formId submission throttling in `src/lib/crm.ts` with test-only reset (no-op in production)
- Updated CRM-FIELD-REGISTRY.md and CRM-FIELD-SETUP-CHECKLIST.md with reconciled field counts

---

## Phase 1.2.2 — Edge Security & Production Readiness

### 2026-12-03
- Hardened `cloudflare/edge-routing-worker.js`:
  - Fixed HSTS from aggressive (`includeSubDomains; preload`) to conservative (`max-age=31536000` only)
  - Added `frame-ancestors 'self'` and `form-action 'self' https://backend.leadconnectorhq.com` to CSP
  - Added open-redirect protection: `sanitizeSlug()` rejects protocol-relative, path-traversal, null-byte, and oversized slugs for dynamic `/blog/:slug` routes
  - Added same-origin guard on all redirect destinations (defense in depth)
  - Added `getCacheControl()`: immutable for fingerprinted static assets, `must-revalidate` + CDN `s-maxage` for HTML, brief `max-age=300` for 404s, null for 301s
  - Exported pure helper functions for regression testing
- Created `src/test/edge-security.test.ts` — 46 tests covering HSTS, CSP, frame protection, open-redirect protection, slug sanitization, and cache-control rules
- Updated `SECURITY-HEADER-REGISTRY.md`, `PRODUCTION-READINESS-CHECKLIST.md`, `MASTER-PLAN.md`
- Full test suite: 194/194 pass (148 existing + 46 new edge-security)
- Production pending: Cloudflare Worker deployment + DNS proxy activation

---

## Phase 2.1 — Homepage & Conversion Redesign

### 2026-12-03
- Redesigned hero around customer challenges and measurable business value
- Established CTA hierarchy: "Get Clarity" (primary), "Take the SCALE™ Assessment" (secondary)
- Added AssessBuildLead section (`src/components/home/AssessBuildLead.tsx`) — Assess → Build → Lead engagement model with deliverables per stage
- Added EcosystemSection (`src/components/home/EcosystemSection.tsx`) — connects YMBS, SCALE™, V.I.T.A.L.™, Elevation, Living Technology Record
- Refined ProblemDiscovery section — four recognizable business challenges linked to capabilities
- Updated FourDisciplines and FinalCta headlines to match new positioning
- Created HOMEPAGE-REDESIGN-PLAN.md, HOMEPAGE-CONTENT-INVENTORY.md, BRAND-POSITIONING-GUIDE.md, CONVERSION-PATH-MAP.md, HOMEPAGE-TEST-RESULTS.md
- Preserved existing analytics identifiers, CRM integrations, and assessment functionality
- Test suite: 194/194 pass; build clean

---

## Phase 2.2 — Navigation, IA & Customer Journey

### 2026-12-03
- Added SEO Assessment to navigation (assessmentLinks array) — was a real route but missing from nav
- Verified navigation structure: Who We Help (5 audiences), What We Do (5 capabilities + sub-children), How We Work, Solutions, About, Assessments, Insights
- Verified CTA hierarchy: "Get Clarity" is sole primary CTA; "Take the SCALE™ Assessment" is sole secondary
- Verified prospective vs existing customer separation (utility bar vs main nav)
- Verified all 83 routes resolve to real pages; no broken links; no empty placeholders
- Created NAVIGATION-AUDIT.md, INFORMATION-ARCHITECTURE.md, CUSTOMER-JOURNEY-MAP.md, CTA-REGISTRY.md, NAVIGATION-TEST-RESULTS.md
- Test suite: 194/194 pass; build clean

---

## Phase 2.3 — Flexible Engagement Models & Service Productization

### 2026-12-03
- Established four clear engagement models: Project-Based, Fractional Leadership, Strategic Advisory, Implementation
- Refined EngagementModels section (`src/components/home/EngagementModels.tsx`):
  - Four visually consistent cards with title, description, three benefits, best-fit profile, contextual CTA
  - Section headline: "The right expertise. The right level of engagement."
  - Connecting note clarifies engagement models (HOW you work with YMBS) vs Assess → Build → Lead (HOW YMBS approaches transformation)
- Confirmed AssessBuildLead section distinguishes the two concepts consistently
- Audited existing service pages for engagement-model coverage (SERVICE-PAGE-AUDIT.md)
- Documented productization opportunities: 6 existing available services + 3 proposed entry-level offers (require business-owner approval)
- Documented recurring revenue pathways (assessment → advisory → fractional leadership)
- Created ENGAGEMENT-MODEL-GUIDE.md, SERVICE-PRODUCTIZATION-MATRIX.md, SERVICE-PAGE-AUDIT.md, RECURRING-REVENUE-STRATEGY.md, CUSTOMER-ENGAGEMENT-PATHWAYS.md, COMMERCIAL-VALIDATION-CHECKLIST.md, ENGAGEMENT-MODEL-TEST-RESULTS.md
- No invented pricing, testimonials, or contractual commitments
- Test suite: 194/194 pass; build clean

---

## Phase 2.4 — Credibility, Client Experience, Portfolio & Deliverables

### 2026-12-03
- Created `CredibilitySection.tsx` (`src/components/home/`) — "Experience that translates into execution." homepage section with five verified strengths (senior-level strategic expertise, cross-disciplinary experience, practical implementation, technology/operational alignment, long-term improvement) and a verified-credentials panel (veteran-owned, APR, SCALE™/V.I.T.A.L.™, Living Technology Record). Links to /client-results with analytics tracking (`credibility_section_link`).
- Created `DeliverablesLibrary.tsx` (`src/components/home/`) — "Practical outputs. Not just recommendations." grid rendering `DELIVERABLES_LIBRARY` from `verifiedProof.ts`: 6 discipline groups (Operations, Technology, Communications, Leadership, Assessment, Engagement), 26 items, all labeled illustrative with scope disclaimer.
- Extended `src/lib/verifiedProof.ts` with `DeliverableGroup` interface, `DELIVERABLES_LIBRARY` array, `EvidenceEntry` interface, and `EVIDENCE_REGISTRY` (10 entries: EVD-001–EVD-010) carrying verification status, publication permission, and confidentiality classification per asset.
- Credibility assets inventoried and classified in `CREDIBILITY-ASSET-REGISTRY.md`: verified (APR credential, SCALE™, V.I.T.A.L.™, Living Technology Record, veteran-owned, client logos) vs pending (Compass 16, case-study metrics, role-attributed testimonials) vs unsuitable for publication (fabricated social proof, invented client counts).
- Case study architecture documented in `CASE-STUDY-FRAMEWORK.md` — existing `CaseStudyTemplate.tsx` `evidenceLevel` (1–4) gates metrics at level ≥3 and quotes at level ≥4; all five current case studies operate at Level 1 (representative experience).
- Client experience audited in `CLIENT-EXPERIENCE-AUDIT.md` — verified-content gating on /client-results confirmed intact; testimonials/outcomes/transformations remain gated behind `verified: true`.
- Candidate portfolio projects (RangeLocal, Mission Impact Legal Advisors, Learning Gate, El Mesón de Pepe, Elevation) documented as **not approved** in `PORTFOLIO-PUBLICATION-CHECKLIST.md` and `CREDIBILITY-ASSET-REGISTRY.md`; Elevation flagged as internal product, not a client endorsement.
- Trust-signal audit recorded in `TRUST-SIGNAL-AUDIT.md` — TrailGuide social-proof injection remains an external provider configuration blocker, not repo-controllable.
- Deliverable-to-engagement-model and Assess → Build → Lead mappings documented in `DELIVERABLES-LIBRARY.md`.
- Files created: CREDIBILITY-ASSET-REGISTRY.md, CLIENT-EXPERIENCE-AUDIT.md, CASE-STUDY-FRAMEWORK.md, PORTFOLIO-PUBLICATION-CHECKLIST.md, DELIVERABLES-LIBRARY.md, TRUST-SIGNAL-AUDIT.md, CREDIBILITY-TEST-RESULTS.md
- Files modified: src/components/home/CredibilitySection.tsx, src/components/home/DeliverablesLibrary.tsx, src/lib/verifiedProof.ts, src/pages/Index.tsx (section mounts)
- Test suite: 194/194 pass (no test regression). Build validation is harness-owned and pending.
- Outstanding client permissions: case-study metrics for 5 case studies, 1–2 authorized testimonials, portfolio project publication approval (5 candidates), Compass 16 copy.

---


## Phase 2.5 — Performance, Accessibility & UX Optimization (COMPLETE — repo)

### 2026-12-03
- Font loading optimized: replaced render-blocking CSS `@import` in `src/index.css` with `<link rel="preconnect">` (fonts.googleapis.com, fonts.gstatic.com crossorigin) + non-discovery `<link rel="stylesheet">` in `index.html` — fonts now discovered at HTML parse time instead of blocking on CSS download
- Hero background image (`HeroSection.tsx`): added `fetchPriority="high"` and explicit `width`/`height` dimensions to prevent layout shift on the primary LCP candidate
- Full regression suite: 194/194 pass after font/image changes

### 2026-12-03 (continued)
- Image optimization audit (`IMAGE-OPTIMIZATION-AUDIT.md`): 48 `<img>` occurrences audited across 22 files. Corrected 7 below-the-fold images with `loading="lazy" decoding="async"` + explicit `width`/`height`: `ScaleSection.tsx` (Michelle headshot), `TeamSection.tsx` (4 team headshots), `WhoWeServe.tsx` (4 audience images), `FractionalCOO.tsx` (Thania headshot), `Technology.tsx` (Ashley headshot), `Elevation.tsx` (AI dashboard + video thumbnail). Verified hero LCP image correctly NOT lazy-loaded (`loading="eager"` + `fetchPriority="high"`); ClientsBar, blog, and team profile pages already had correct lazy loading.
- **Code splitting implemented and verified** (`BUNDLE-ANALYSIS.md` updated): `App.tsx` now uses `React.lazy()` for all ~70 route components, wrapped in `<Suspense>` with a branded `RouteFallback`. Only the critical path (Index, NotFound, Layout) stays synchronous. Route-sync test: 22/22 pass — edge route registry safeguard preserved. `LegacyRedirectHandler` stays synchronous for redirect-before-render. Full regression suite: 194/194 pass.
- Performance budget established (`PERFORMANCE-BUDGET.md`): budgets for initial JS, total JS, critical CSS, image payload, fonts, third-party requests, and route chunks recorded as thresholds to validate once measurement tooling is available. **No performance numbers invented** — no Lighthouse/field tooling available in this environment; documented as a limitation rather than estimated.

### 2026-12-03 (Phase 2.5 audits)
- Accessibility audit (`ACCESSIBILITY-AUDIT.md`): automated static pass over all `src/**/*.tsx` — 0 images missing `alt`, 0 unlabeled form inputs (4 regex hits confirmed false positives: honeypot trap, ui primitives, file input with visible text), skip-link + `<main>` landmark verified, reduced-motion fallbacks verified, heading hierarchy verified on homepage. Full WCAG 2.2 AA conformance **not claimed** — screen-reader and contrast-ratio verification remain manual.
- Responsive audit (`RESPONSIVE-DESIGN-AUDIT.md`): no horizontal-overflow defects found; shared `max-w-[1280px]` container grid verified; all card sections use responsive grid ladders; marquee reduced-motion fallback verified. Visual screenshot pass at 8 viewport widths remains manual (tooling unavailable).
- Performance baseline (`PERFORMANCE-BASELINE.md`): established code-level baseline (font loading, LCP image, lazy images, async third-party scripts, route-level code splitting). **No numeric performance scores invented** — Lighthouse/CrUX measurement deferred with documented procedure.
- Lighthouse results (`LIGHTHOUSE-TEST-RESULTS.md`): recorded as NOT MEASURED with measurement procedure and known remaining score-cap factors (Google Fonts CSS, third-party scripts, static-host TTFB).
- Full regression suite: 194/194 pass.

---

## Phase 3.1 — Commercial Service Packages, Productization & Revenue Strategy

### 2026-12-03
- Established three-layer commercial architecture (Assess / Build / Lead) mapping directly to the existing engagement model
- Created centralized, typed commercial service registry (`src/lib/commercialServices.ts`, `commercialServicesData.ts`, `commercialServicesTypes.ts`) — single source of truth for all commercial offerings with approval-status gating
- Inventoried 16 approved services (6 Assess, 6 Build, 4 Lead) traceable to existing routes and team pages — no capabilities invented
- Distinguished 4 proposed offers (Business Clarity Review, Technology Optimization Review, Fractional Executive Readiness Review, Communications Readiness Assessment) with explicit `PROPOSED` status — excluded from public-facing components
- Recommended three initial launch offers: SCALE™ Assessment (live), Business Clarity Review (proposed), Technology Optimization Review (proposed) — complementary, not competing, covering Assess → Build → Lead arc
- Documented internal pricing framework (`PRICING-STRATEGY-INTERNAL.md`) — all costs/margins labeled PROVISIONAL HYPOTHESIS; no pricing published
- Documented recurring revenue pathways (`RECURRING-SERVICE-ARCHITECTURE.md`) connecting each Assess offer to Build and Lead follow-on engagements
- Created sales qualification framework (`SALES-QUALIFICATION-FRAMEWORK.md`) and proposal/onboarding templates (`PROPOSAL-AND-ONBOARDING-FRAMEWORK.md`)
- Created commercial prioritization matrix (`COMMERCIAL-PRIORITIZATION-MATRIX.md`) with transparent 12-criterion scoring; margin scores labeled provisional
- Validated registry: no unapproved services exposed publicly, no pricing/delivery costs in public bundle, all IDs unique, all CTA destinations valid routes
- Files created: COMMERCIAL-SERVICE-CATALOG.md, SERVICE-DEFINITION-REGISTRY.md, INITIAL-OFFER-STRATEGY.md, PRICING-STRATEGY-INTERNAL.md, COMMERCIAL-PRIORITIZATION-MATRIX.md, SALES-QUALIFICATION-FRAMEWORK.md, RECURRING-SERVICE-ARCHITECTURE.md, PROPOSAL-AND-ONBOARDING-FRAMEWORK.md, COMMERCIAL-APPROVAL-CHECKLIST.md
- Files modified: src/lib/commercialServices.ts, src/lib/commercialServicesData.ts, src/lib/commercialServicesTypes.ts, src/test/commercial-services.test.ts
- 13 new regression tests covering: registry integrity, approval filtering, unique IDs, valid CTA destinations, Assess/Build/Lead classification, no public exposure of proposed services
- Full regression suite: 207/207 pass (194 existing + 13 new)
- Build: OK. TypeScript: OK.
- Outstanding business-owner approvals: scope + fee for 4 proposed offers, gross margin target, specialist compensation, free vs paid assessment policy, retainer tier structure, nonprofit discount policy
- Existing production infrastructure blockers carried forward unchanged (Cloudflare Worker, CRM fields, TrailGuide, blog subdomain, Support uploads, Compass 16)

---

## Phase 3.2 — Service Packaging & Sales Experience

### 2026-12-03
- Created service page component audit (`SERVICE-PAGE-COMPONENT-AUDIT.md`) — all four discipline pages already conform to standard architecture
- Created service page architecture doc (`SERVICE-PAGE-ARCHITECTURE.md`) — seven-question standard documented
- Created service conversion matrix (`SERVICE-CONVERSION-MATRIX.md`) — approved pathways, CTA hierarchy, assessment connections
- Created service comparison guide (`SERVICE-COMPARISON-GUIDE.md`) — four engagement models + Assess→Build→Lead relationship
- Created sales enablement map (`SALES-ENABLEMENT-MAP.md`) — public experience → internal framework connections
- Created service page test results (`SERVICE-PAGE-TEST-RESULTS.md`) — 207/207 pass, no structural changes required
- Created `ServiceConversionCTA` component (`src/components/service/ServiceConversionCTA.tsx`) — standardized closing CTA preserving Get Clarity primary + SCALE™ Assessment secondary
- Fixed analytics event typo: `assessmentStart` → `assessmentStarted` in `ServiceConversionCTA.tsx` (confirmed against `src/lib/analytics.ts` registry)
- Batch A (Fractional Leadership): FractionalCOO and IntegratedExecutiveAdvisory pages verified — both already follow standard architecture with commercial registry integration, SCALE intersection, cross-discipline links, engagement comparison, CTA hierarchy
- Corrected IntegratedExecutiveAdvisory secondary CTA from text link to full button for consistency with FractionalCOO and established CTA hierarchy
- Commercial-services test failures resolved: test file corrected to use actual exports (APPROVED_SERVICES, SERVICES_BY_LAYER, etc.) — 13/13 pass
- Full regression suite: 207/207 pass
- Build: OK. TypeScript: OK (generation 10, 19:36:23Z).
- Files modified: src/pages/IntegratedExecutiveAdvisory.tsx, src/components/service/ServiceConversionCTA.tsx, src/test/commercial-services.test.ts
- CTA standardization sweep: replaced off-hierarchy primary CTAs with "Get Clarity" (Elevation, MissionFoundation, NonprofitConsulting ×2, StrategicPlanning) and off-hierarchy secondary CTAs with "Take the SCALE™ Assessment" (NonprofitConsulting ×2, both linking to /scale/assessment); corrected Technology hero inverted hierarchy (Get Clarity now gold primary, Technology Assessment contextual CTA now outline secondary). Context-specific assessment CTAs (ScaleFinalCta, ScalePreviewModal, ScaleAssessment, LawFirmTechnology card link) intentionally preserved per CTA-REGISTRY.md.
- Files modified: src/pages/Elevation.tsx, src/pages/MissionFoundation.tsx, src/pages/NonprofitConsulting.tsx, src/pages/StrategicPlanning.tsx, src/pages/Technology.tsx
- Full regression suite: 207/207 pass. Build: OK. TypeScript: OK.
- Existing production infrastructure blockers carried forward unchanged

### 2026-12-03 (Phase 3.2 — Batch B: Implementation Service Deliverables)
- Extended `SubServicePage` with optional typed `deliverables?: string[]` prop rendering a "What You'll Receive" section (hidden when empty)
- Populated representative deliverables across all 13 `src/pages/services/` pages (100% coverage):
  - CRM & Workflow, AI & Automation, Cybersecurity, Website & SEO, Connectivity, Software Solutions, IoT & Physical Security, Digital Signage, Mobility & Workforce
  - Communications: Community Engagement, Executive Communications, Reputation Management
  - Leadership: Governance
- Implementation-to-advisory pathways: 6 main implementation pages link to `/strategic-planning` (Strategic Advisory)
- Created IMPLEMENTATION-SERVICE-DELIVERABLES.md, AI-AUTOMATION-GOVERNANCE-GUIDE.md, TECHNOLOGY-ADVISORY-PATHWAYS.md
- Updated SERVICE-PAGE-ARCHITECTURE.md, SERVICE-CONVERSION-MATRIX.md, SERVICE-PAGE-TEST-RESULTS.md
- Extended `src/test/implementation-deliverables.test.ts` to 20 tests covering all 13 pages, ≥4 deliverables each, advisory-link pathways, and no internal pricing exposure
- Full regression suite: 227/227 pass (207 existing + 20 new)

### 2026-12-03 (Phase 3.2 — Batch C: Assessment Conversion Pathways)
- Created `src/components/assessments/AssessmentResultsCTA.tsx` — reusable results CTA component (Get Clarity primary, Take SCALE™ secondary, retake action, contextual recommended services)
- Created `src/lib/assessmentRecommendations.ts` — deterministic assessment-type → approved-service recommendation map (technology, cyber, seo, system_health, scale, executive_readiness)
- Wired results CTAs across Technology, Cybersecurity, SEO, and System Health assessments via the reusable component (replaces per-page broken Button blocks)
- Assessment conversion pathways: each assessment now communicates what it evaluates, what customers receive, recommended existing YMBS services, and clear next steps
- Get Clarity remains primary CTA; Take the SCALE™ Assessment remains secondary; contextual recommended-service links use approved offerings only
- Preserved all CRM mappings, analytics identifiers, and existing submission behavior; no scoring methodology changes
- Full regression suite: 227/227 pass. Build: OK. TypeScript: OK.

---

## Phase 3.2 — COMPLETE (repository)
All three batches (A: Fractional Leadership, B: Implementation Deliverables, C: Assessment Conversion Pathways) complete. Proceeding to Phase 3.3 — Industry-Specific Sales Funnels.

---

## Unresolved Production Blockers (carried forward)

- **P0:** Cloudflare Worker not deployed — production still returns 200 for legacy/unknown URLs (Phase 5.1, 1.2.2). Requires external DNS/proxy activation.
- **P0:** 19 CRM custom fields unconfirmed — assessment scores may not persist (Phase 4.1). Requires CRM admin confirmation.
- **P1:** TrailGuide social-proof injection — external script config, not controllable from repo.
- **P1:** blog.ymbs.pro consolidation — external hosting, requires DNS/ownership confirmation.
- **P1:** Support file uploads disabled — no secure storage configured.
- **P1:** Compass 16 copy incomplete — suppressed pending Michelle/Nestor approval.

### 2026-12-03 (Phase 3.2 — Batch C: Assessment Retake & Conversion Validation)
- Verified retake handlers across all five assessments (Technology, Cybersecurity, SEO, System Health, SCALE™): each hides results, resets to the initial step, clears answers, and clears the lead-capture flag where applicable
- SCALE™ retake additionally clears the persisted localStorage draft (`ymbs_scale_draft`) and returns to the intro stage
- Retake handlers do not trigger CRM submissions — no duplicate contact risk on retake
- Created `src/test/assessment-retake.test.ts` — 9 regression tests covering result hiding, step/answer reset, lead-capture flag reset, SCALE draft clearing, and no-CRM-submission on retake
- Full regression suite: 236/236 pass (227 existing + 9 new). Build: OK. TypeScript: OK.

---

## Phase 3.2 — Communications as a Shared SCALE™ Layer

### 2026-12-11
- Added `CommunicationsStrategicLayer` (`src/components/communications/CommunicationsStrategicLayer.tsx`) to the Communications discipline page, mounted between the integrated-model section and the Michelle Griffith introduction
- Three new public sections:
  - **Communications strengthens every SCALE™ pillar** — five cards (S/C/A/L/E) describing what communications adds to each pillar; L is framed as Liability & Governance *Readiness* with counsel collaboration, not legal advice
  - **How the communications method connects to the work** — Discovery, V.I.T.A.L.™, packaged offerings, and measurement as one method at different depths
  - **Five places senior communications counsel earns its keep** — onboarding communications, human review of AI-assisted drafts, executive reporting format, positioning/launch story, methodology ownership
- Created `src/lib/communicationsLayer.ts` as the single content source for the section (`pillarCommunications`, `vitalConnections`, `communicationsLeadershipOpportunities`, `communicationsFrameworkLine`)
- Deliberately excluded from public output: the internal 11-row KPI scorecard with named reporting owners, partner-agreement IP terms, and internal product-roadmap detail. Measurement is described at a public level only (what is tracked, not who reports it)
- Created `src/test/communications-layer.test.ts` — 7 tests: pillar order, per-pillar copy presence, Liability readiness framing, framework line, four V.I.T.A.L. connections, five distinct opportunities, and no pricing/reporting-owner leakage
- Full regression suite: 243/243 pass (236 existing + 7 new). Build: harness-owned, pending.
- No changes to CRM mappings, analytics identifiers, routes, or assessment logic

---

## Blog Authorship — Webmaster Byline

### 2026-12-17
- Blog and Insights articles no longer credit individual team members (Thania Clevenger, Michelle Griffith, Nestor Ortiz, Ashley Clevenger) as authors unless that authorship has been explicitly approved
- `src/lib/blogPosts.ts` now exposes `authorApproved?: boolean` per post plus `getPostAuthor()` / `getPostAuthorLink()` helpers. Unapproved posts publish under the YMBS Webmaster byline and link to `/team` instead of a personal bio
- Original `author` values are preserved in the data layer (not deleted) so approved bylines can be restored by setting `authorApproved: true`
- Updated `src/pages/Insights.tsx`, `src/pages/Blog.tsx`, `src/pages/InsightsArticle.tsx`, `src/pages/BlogArticle.tsx` to render through the helpers
- `buildArticleSchema()` accepts `authorType` so unapproved posts emit `Organization` authorship (YMBS Webmaster) rather than a `Person` claim
- Created `src/test/blog-authorship.test.ts` — 5 tests: Webmaster default, no unapproved team-member byline, `/team` link for unapproved posts, approved authors still credited, Organization schema with no leaked names
- Full regression suite: 254/254 pass (249 existing + 5 new)
- No changes to routes, CRM mappings, analytics identifiers, or article content

---

## Insights Content Library — 50-Article Authority Expansion

### 2026-12-18
- **Published library now at 50 distinct articles** (was 17 at Phase 1 baseline). Verified by script: `published=50 sitemap=50 added=0 removed=0`
- New article modules added under `src/lib/blog/`:
  - `posts-website-growth.ts` (4) — website cost, lead generation, SEO vs. Google Ads, AI search visibility
  - `posts-technology-automation.ts` (6) — GoHighLevel vs. HubSpot, technology audit checklist, software cost reduction, tech stack selection, automation examples, custom software
  - `posts-growth-leadership.ts` (4) — scaling without hiring, operational bottlenecks, leadership accountability systems, change management
  - `posts-communications-reputation.ts` (6) — fractional CCO, value proposition, messaging diagnostics, executive communications, crisis readiness, local reputation
  - `posts-nonprofit-legal.ts` (8) — nonprofit tech modernization, CRM selection, audit readiness, board governance, law firm intake, practice management, website conversion, law firm cybersecurity
  - `posts-operations-leadership.ts` (5) and `posts-coo-messaging.ts` (2) — fractional COO cost/scope, COO vs. consultant, founder dependency, SOPs, growth readiness, strategic messaging framework
- **Duplicate consolidation:** removed three thinner duplicate definitions so the richer module version owns the URL — `crisis-communications-readiness` and `law-firm-cybersecurity-requirements` (removed from `blogPosts.ts` base array), `nonprofit-technology-modernization` (removed from `posts-operations-leadership.ts`). Runtime dedupe in `blogPosts.ts` still guarantees first-occurrence-wins
- **Author attribution:** every article publishes under the YMBS Webmaster byline; `authorApproved` flag preserved so an advisor byline can be restored only with approval. Structured data emits `Organization` authorship for unapproved bylines
- **Sitemap automation:** `scripts/sync-insights-sitemap.mjs` rewritten to derive the published set from `blogPosts.ts` + every `posts-*.ts` module, and to be idempotent — it adds missing `/insights/` entries and removes entries for unpublished slugs so the sitemap never advertises a 404
- **Internal linking:** every article carries `relatedSlugs` (validated — 0 broken references) and a service CTA. Service pages link back to their supporting articles
- **Article template:** table of contents, reading time, key takeaways, key-takeaway blocks, breadcrumbs, related reading, Article + BreadcrumbList JSON-LD, unique SEO title/description/OG metadata
- Fixed invalid nested anchors in Insights/Blog listing cards (stretched title link pattern) and gave featured images explicit dimensions to protect CLS
- **Tests:** `src/test/insights-content.test.ts` (13) and `src/test/insights-sitemap.test.ts` (5) cover slug uniqueness, metadata presence, related-slug validity, sitemap/library parity, and Webmaster byline
- Full regression suite: **272/272 pass**. Build: harness-owned, pending.
- No changes to routes, CRM mappings, analytics identifiers, or assessment logic
- **Owner approval still required:** pricing figures, performance claims, and any individual advisor byline before publication

---

## Search Atlas SEO Recovery & Growth Strategy

### 2026-12-18
- **Documentation only — no website code changed.** Search Atlas account actions remain PENDING (no authenticated access from this environment)
- Created `SEARCH-ATLAS-STRATEGY.md` — 16-point response to the brief, with an explicit evidence boundary separating owner-supplied metrics from repository-verifiable facts
- Created `KEYWORD-MAP.md` — one primary keyword per URL across 25 service pages, 13 sub-service pages, 5 assessments and 49 articles; plus 5 unmapped intents recorded as content gaps
- Created `SEO-90-DAY-ROADMAP.md` — three 30-day windows with owner/engineering split and empty measurement cells that stay empty until real data exists
- **Diagnosis recorded:** Technical 94 is not the constraint. Content 24 and AI visibility 0 share one mechanical cause — article and service body copy is absent from the initial HTML response (SPA shell). Prerendering is the single highest-leverage fix
- **Property isolation recommended:** URL-prefix property on `https://ymbs.pro/` so `app.ymbs.pro` and client subdomains cannot contaminate corporate Authority/Content scores
- **Cannibalization identified (6 cases):** C1 `/services/seo` vs `/services/technology/website-seo` (needs owner consolidation decision); C2 `/fractional-coo` + 4 COO articles; C3 `/strategic-messaging` + `/michelle-griffith` + messaging article; C4 `/nonprofit-consulting` vs `/mission-driven-organizations`; C5 law firm pair (acceptable); C6 `/blog` client-side-only redirect
- **Content gaps verified by slug inventory (5):** GoHighLevel vs HubSpot, business growth readiness checklist, fractional executive vs full-time hiring, founder-dependency (SMB), SMB cybersecurity fundamentals
- **No fabricated search volumes, difficulty scores, ranking positions or traffic estimates** were produced — every such field is marked as requiring Search Atlas access
- **No backlink disavow recommended** at 260 referring domains without a manual action
- No changes to routes, CRM mappings, analytics identifiers, article content, or assessment logic
- Regression suite unchanged at 272/272 (no code touched)

### 2026-12-18 — Search Atlas Content score diagnosis (Holistic 24/100)
- **Documentation only — no website code changed.** No production metadata, canonicals, redirects or DNS modified
- Created `SEARCH-ATLAS-CONTENT-SCORE-DIAGNOSIS.md` — evidence-based root cause for the stalled Content score
- **Corrects the earlier diagnosis in this log.** The previous entry claimed article and service body copy is absent from the initial HTML (SPA shell) and that prerendering is the highest-leverage fix. **That is wrong.** Verified: all 117 sitemap URLs return 32–35 KB of prerendered HTML; `/insights/when-to-hire-fractional-coo` carries 1,631 body words and 76 hrefs without JavaScript. Prerendering works
- **Corrects a second false negative.** A prior pass reported "all 50 articles have zero links to service pages." That was a regex that only matched relative hrefs. Production uses absolute URLs; internal linking to `/services/*`, `/assessments`, `/contact` and related articles is present and adequate
- **Actual root cause — soft-404 farm.** `/blog`, `/blog/:slug`, `/insights/aligning-internal-communications-change` and every unknown path return **HTTP 200** with a **12,958-byte shell containing no `<title>`, no canonical and no robots meta**. 22 legacy/unknown URLs probed: **zero redirects**
- **Host ignores `public/_redirects`.** 40+ correct 301 rules are declared and none are enforced. This is the same infrastructure blocker as Phase 5.1, still open
- **Reconciles the dashboard numbers:** 170 crawled = 117 sitemap + ~53 shell/legacy URLs; 130/170 flawless leaves ~40 non-flawless, matching the shell set. Content 24 is an average across a crawl that is ~31% shell, not a verdict on the 117 real pages
- **Verified healthy (do not re-fix):** 0 duplicate titles, 0 duplicate descriptions, 0 missing metadata across 117 pages; robots.txt clean; GA4 present; 50 articles in sitemap
- **Sequencing reversal recorded:** the "expand to 50 articles first" plan is complete and did not move the score. Content is ranking-weighted, not word-weighted — 10 organic keywords across 117 pages, Authority 18/100. Authority and indexation hygiene must precede further content volume
- **Three commercial gaps identified** (service pages, not articles): fractional CIO/CTO, fractional CCO, fractional executive vs full-time hire
- **Not verified — no authenticated access:** Search Atlas scoring inputs, competitor set, keyword positions, data freshness, backlink quality, GSC/GA integration status. All marked as requiring account access rather than estimated
- No fabricated search volumes, difficulty scores, ranking positions or traffic estimates
- Regression suite unchanged (no code touched)

### 2026-12-18 — Critical SEO routing remediation (soft 404s)
- **Measured production baseline.** Probed all 67 `validPageRoutes` individually: **0 fall back to the shell** — every valid route returns a 32–35 KB prerendered document. The defect is confined to paths that are not valid routes
- **Confirmed the two response classes:** ~33 KB prerendered vs **12,958 B bare shell with no `<title>` element at all**. 22 legacy/unknown URLs probed: **zero redirects, zero 4xx**
- **Confirmed the host serves only prerendered route output plus a catch-all shell.** `public/insights/aligning-internal-communications-change/index.html` exists in the repo with a correct canonical and `noindex`, and production still returns the shell for that path. `_redirects`, `404.html`, the static stubs and `functions/_middleware.ts` are all ignored
- **Implemented:** `SEOHead` now always emits an explicit `robots` directive (`index, follow` unless `noIndex`). A valid page that falls back to the shell reasserts indexability after hydration
- **Rejected as unsafe:** a global `noindex` on the shared shell (`index.html`). The host's prerenderer builds each page head from the shell, so it risks noindexing all 117 valid pages. Documented rather than shipped
- **Verified clean:** sitemap 117/117 return 200 and prerendered; no invalid URL in the sitemap; internal links use current slugs only; 0 duplicate titles/descriptions
- **Explicit limitations recorded:** a client-rendered 404 returning HTTP 200 is not a 404; a meta-refresh or JS redirect is not an HTTP 301. Neither is fixable in application code on this host
- Created `URL-RESPONSE-MATRIX.md` and `HOSTING-ROUTING-ESCALATION.md` (reproducible curl evidence, ready-to-send escalation message, edge-worker risk/rollback table, post-remediation verification plan)
- **Routing remains externally blocked.** Cloudflare edge worker stays staged and unactivated; DNS remains DNS-only. No DNS, proxy, hosting or production metadata changed
- **Content expansion suspended** until routing is resolved or formally accepted as blocked. Three gap service pages drafted and held for approval
- Regression suite: **348/348 passing**. Build OK. TypeScript OK

### 2026-12-18 — Interactive card pattern (engagement models + assessment cards)
- **Added `.card-interactive`** to `src/index.css` — a reusable, CSS-only hover/focus affordance: `translateY(-6px) scale(1.035)`, gold border, deeper navy shadow, `z-index: 2`, 250ms ease-out
- **No layout shift by construction:** transform-only movement, and the 1px border is reserved at rest so only its colour changes. Verified in-browser: card box 287×526.39 → 297.04×544.81 (transform), sibling box unchanged at 287×526.39
- **Hover gated** behind `@media (hover: hover) and (pointer: fine)` so touch devices cannot latch a stuck hover state; `:focus-within` gives keyboard users identical feedback
- **`prefers-reduced-motion`** drops the movement but keeps border and shadow — verified: `transform: none`, border `rgba(212,160,23,.5)`, shadow unchanged
- **Wiring fix:** the Framer Motion entrance wrapper writes an inline `transform`, which would beat a stylesheet rule. The card class moved to an inner element; the animated wrapper keeps only `h-full`
- **CTA affordance:** underline + 4px arrow nudge on both hover and focus-within (verified `matrix(1,0,0,1,4,0)`)
- **Reused** on the four engagement model cards and the eight assessment cards (`/assessments`)
- **No JavaScript or animation library added** — pure CSS transitions
- **Verified:** no horizontal overflow at 375/768/1024/1280/1440; no console errors; `will-change` deliberately omitted so cards are not all promoted to their own layer
- New guard: `src/test/card-interaction.test.ts` (14 tests) locks the transform values, border reservation, hover gating, reduced-motion handling and component wiring
- Regression suite: **362/362 passing**. Build OK. TypeScript OK
