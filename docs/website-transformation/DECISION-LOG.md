# YMBS Website Transformation — Decision Log

## Key Decisions

### D-001: Phase 1 is documentation-only
**Date:** 2026-12-03
**Decision:** Phase 1 produces audit documentation only. No production code changes.
**Rationale:** Establish baseline understanding before making changes. Allows business owner review of findings.
**Status:** Approved

### D-002: Preserve existing URLs and SEO authority
**Date:** 2026-12-03
**Decision:** All existing valid URLs, canonicals, sitemap entries, and redirects are preserved.
**Rationale:** Site has 83 indexed pages with established SEO equity. No URL changes without explicit approval.
**Status:** Approved

### D-003: Do not fabricate credibility content
**Date:** 2026-12-03
**Decision:** No invented testimonials, statistics, client outcomes, awards, or credentials.
**Rationale:** Credibility must be substantiated. Verified-content gating already implemented.
**Status:** Approved

### D-004: CRM custom fields require confirmation
**Date:** 2026-12-03
**Decision:** 19 custom fields marked REQUIRES_CRM_FIELD_CONFIRMATION. Do not invent field IDs.
**Rationale:** Incorrect field IDs cause silent data loss. Fields must be confirmed in CRM admin.
**Status:** Pending business-owner action

### D-005: TrailGuide social-proof is external
**Date:** 2026-12-03
**Decision:** Social-proof notifications are injected by TrailGuide script, not app code. Cannot be removed from repository.
**Rationale:** The script is loaded from seo.ymbs.pro and injects DOM elements at runtime.
**Status:** Pending — disable feature in TrailGuide dashboard

### D-006: Support file uploads remain disabled
**Date:** 2026-12-03
**Decision:** File uploads disabled until secure storage is configured.
**Rationale:** No storage provider configured. Embedding files in CRM payload is not supported.
**Status:** Pending — requires storage configuration

### D-007: Compass 16 copy suppressed
**Date:** 2026-12-03
**Decision:** Incomplete Compass 16 framework copy is suppressed, not published.
**Rationale:** Description is incomplete and unapproved. Placeholder marked [COPY NEEDED — MICHELLE / NESTOR].
**Status:** Pending — requires copy from Michelle/Nestor

### D-008: Edge routing fix — hosting is AI Studio static, not Cloudflare
**Date:** 2026-12-03 (updated)
**Decision:** Production hosting is AI Studio (Vibe) static hosting. `_redirects` and `functions/_middleware.ts` are not executed. Static fallback files in `public/` are the host-executed mechanism. A complete Cloudflare Worker (`cloudflare/edge-routing-worker.js`) is ready to deploy the moment Cloudflare proxying is enabled on the domain.
**Rationale:** Verified via live HTTP probes — legacy and unknown URLs return 200 + SPA shell. The host has a single catch-all SPA fallback.
**Status:** Local/preview VERIFIED. Production 301/404 BLOCKED on Cloudflare activation (external action).

### D-011: Single authoritative route source preserved
**Date:** 2026-12-03
**Decision:** `src/lib/routes.ts` remains the single source of truth. Static fallback files, `_redirects`, the Cloudflare Worker, and the edge middleware all derive from it. Route-sync tests prevent drift.
**Rationale:** Avoids a separate route list that can become outdated.
**Status:** Approved

### D-009: No environment variables
**Date:** 2026-12-03
**Decision:** Application uses hardcoded configuration (acceptable for frontend-only SPA).
**Rationale:** CRM credentials are public tracking IDs. Analytics filters by hostname at runtime.
**Status:** Accepted

### D-010: Branch strategy
**Date:** 2026-12-03
**Decision:** All Phase 1 work on branch `audit/ymbs-website-transformation`. No merge without approval.
**Rationale:** Keep changes reviewable and reversible.
**Status:** Active

### D-011: Assessment results CTA consolidation
**Date:** 2026-12-03
**Decision:** Assessment results pages use a single reusable `AssessmentResultsCTA` component with deterministic `assessmentRecommendations` mapping, replacing per-page broken Button blocks.
**Rationale:** Eliminates broken CTAs across Technology/Cyber/SEO/System Health assessments; ensures consistent CTA hierarchy (Get Clarity primary, SCALE™ secondary) and contextual recommended services from the approved commercial registry only.
**Status:** Approved
