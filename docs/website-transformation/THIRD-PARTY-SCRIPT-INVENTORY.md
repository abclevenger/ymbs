# Third-Party Script Inventory — Phase 1.2

## Active External Scripts

### 1. TrailGuide / SearchAtlas Dynamic Optimization
- **Source:** `https://seo.ymbs.pro/scripts/dynamic_optimization.js`
- **Location:** `index.html` `<head>` + runtime injection in `src/main.tsx`
- **Purpose:** SEO dynamic optimization, content testing
- **Data collected:** Page content, DOM structure, user interactions
- **Destination:** seo.ymbs.pro (SearchAtlas/TrailGuide servers)
- **Privacy concern:** Injects fabricated social-proof notifications
  (fake recent customer activity, timestamps). **Cannot be controlled
  from this repository.** Must be disabled in the provider dashboard.
- **Recommendation:** Disable social-proof feature; retain SEO optimization.
- **Status:** External action required (business owner)

### 2. GoHighLevel Chat Widget
- **Source:** `https://widgets.leadconnectorhq.com/chat-widget-core/core.esm.js`
- **Location:** `index.html` (loaded site-wide)
- **Widget ID:** `6aff684831ba0fcd4f6e11b0`
- **Purpose:** Live chat / email chat support
- **Data collected:** Chat messages, visitor contact info
- **Destination:** LeadConnector CRM
- **Privacy concern:** Loads on every page before consent. Consider
  gating behind consent in a future privacy phase.
- **Status:** Active, functional

### 3. Google Analytics (GA4)
- **Source:** `https://www.googletagmanager.com` + `google-analytics.com`
- **Location:** `src/lib/analytics.ts` (gated to production only)
- **Purpose:** Traffic and conversion tracking
- **Data collected:** Page views, CTA clicks, assessment events
- **Destination:** Google Analytics
- **Privacy concern:** Fires before explicit consent. PII excluded
  (no assessment answers sent). Consider consent gating.
- **Status:** Active, production-gated

### 4. LeadConnector CRM Tracking
- **Source:** `https://backend.leadconnectorhq.com/external-tracking/events`
- **Location:** `src/lib/crm.ts` (all 9 forms)
- **Purpose:** Lead capture, contact creation
- **Data collected:** Form fields, assessment scores, attribution UTMs
- **Destination:** LeadConnector CRM (location `Qox9LgP4rnP1Zvis428l`)
- **Privacy concern:** Transmits PII (name, email, phone). Necessary for
  lead capture. No sensitive assessment answers sent to analytics.
- **Status:** Active, functional

## Removed / Not Active

### SocialProofToast (React component)
- **Status:** Not present in source code. The notifications are injected
  by the TrailGuide external script, not by any YMBS React component.
- **Action:** Disable in TrailGuide/SearchAtlas provider settings.

## Recommendations

1. **Disable TrailGuide social-proof** — fabricated activity is a credibility
   risk. External configuration change required.
2. **Consent management** — chat widget and GA4 load before consent. Evaluate
   whether a consent banner is legally required based on audience geography.
3. **CSP report-only** — deploy CSP in report-only mode first to catch any
   blocked origins before enforcement.
4. **Remove `cdn.jsdelivr.net`** from CSP allowlist if not actually used
   (verify in build output).
