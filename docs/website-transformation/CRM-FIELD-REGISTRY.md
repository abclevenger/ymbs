# CRM Field Registry — Phase 1.2 (Reconciled)

> **Reconciliation note:** The prior Phase 4.1 registry reported "19 unique + 12 attribution = 31" unconfirmed fields and listed "Support (12)". Both counts were incorrect. This document reflects the **actual** field definitions in `src/lib/crm.ts` and `src/lib/attribution.ts` as of 2026-12-03.

## Reconciliation Findings

| Discrepancy | Prior | Actual |
|-------------|-------|--------|
| Confirmed fields (real CRM IDs) | 10 | **9** — `systemHealthScore` uses `contact.system_health_score` (the `contact.*` convention), NOT a real CRM field ID. It was incorrectly listed as confirmed. |
| Unconfirmed unique fields in `crm.ts` | 19 | **30** — 6 assessment + 18 support + 5 contact/executive + 1 system-health |
| Unconfirmed attribution fields | 12 | 12 (unchanged) |
| Total unconfirmed | 31 | **42** |
| Checklist "Support" header | "(12)" | **18** actual fields listed |
| Missing REQUIRES markers | — | 6 fields (`inquiryMessage`, `selectedNeeds`, `executiveReadinessType`, `executiveReadinessScenario`, `executiveReadinessDate`, `systemHealthScore`) lacked the `REQUIRES_CRM_FIELD_CONFIRMATION` comment despite using the unconfirmed `contact.*` convention. **Fixed in `crm.ts`.** |

## Confirmed Fields (9) — Registered with Real CRM Field IDs

| App Key | CRM Field ID | Label | Type | Source Form | Status |
|---------|-------------|-------|------|------------|--------|
| `scaleScore` | `NwWqffKEn8vxG07oj8T2` | SCALE Overall Score | NUMBER | SCALE Assessment | ✅ Confirmed |
| `scaleStructureScore` | `0Zsw4UlMjYSMXymuw5Uz` | Structure Score | NUMBER | SCALE Assessment | ✅ Confirmed |
| `scaleCultureScore` | `FeNTIPS1k10EjBiOvgVw` | Culture Score | NUMBER | SCALE Assessment | ✅ Confirmed |
| `scaleAlignmentScore` | `ZLJURnFP4llENc8kCZUZ` | Alignment Score | NUMBER | SCALE Assessment | ✅ Confirmed |
| `scaleLiabilityGovernanceScore` | `LvPzihNTrjT2jEgA8GwH` | Liability & Governance Score | NUMBER | SCALE Assessment | ✅ Confirmed |
| `scaleExecutionScore` | `0W8c85WlI7mHxdEBW6Mq` | Execution Score | NUMBER | SCALE Assessment | ✅ Confirmed |
| `scaleAnswers` | `A4xFZ7sRUJwl8ygRCSB5` | SCALE Answers | TEXT (JSON) | SCALE Assessment | ✅ Confirmed |
| `assessmentType` | `Vvt1cTv7xKfUFjPOHY5r` | Assessment Type | TEXT | All assessments | ✅ Confirmed |
| `assessmentResult` | `syvXHNJXoO5iQRzrnW2k` | Assessment Result | TEXT | All assessments | ✅ Confirmed |

## Unconfirmed Fields (42) — REQUIRES_CRM_FIELD_CONFIRMATION

All fields below use the `contact.*` naming convention. Values are submitted to the LeadConnector endpoint but **will not populate on the Contact record** until the corresponding custom field is created in CRM location `Qox9LgP4rnP1Zvis428l` and the real field ID replaces the `contact.*` key in `crm.ts`.

### Assessment Scores (6)

| App Key | Proposed CRM Field Name | Label | Type | Source Form |
|---------|------------------------|-------|------|------------|
| `cyberScore` | `contact.cyber_score` | Cyber Score | NUMBER | Cybersecurity Assessment |
| `cyberAnswers` | `contact.cyber_answers` | Cyber Answers | TEXT (JSON) | Cybersecurity Assessment |
| `seoScore` | `contact.seo_score` | SEO Score | NUMBER | SEO Assessment |
| `seoAnswers` | `contact.seo_answers` | SEO Answers | TEXT (JSON) | SEO Assessment |
| `technologyScore` | `contact.technology_score` | Technology Score | NUMBER | Technology Assessment |
| `technologyAnswers` | `contact.technology_answers` | Technology Answers | TEXT (JSON) | Technology Assessment |

### System Health (1) — previously misclassified as confirmed

| App Key | Proposed CRM Field Name | Label | Type | Source Form |
|---------|------------------------|-------|------|------------|
| `systemHealthScore` | `contact.system_health_score` | System Health Score | NUMBER | System Health Assessment |

### Contact Form (2)

| App Key | Proposed CRM Field Name | Label | Type | Source Form |
|---------|------------------------|-------|------|------------|
| `inquiryMessage` | `contact.inquiry_message` | Inquiry Message | TEXT | Contact |
| `selectedNeeds` | `contact.selected_needs` | Selected Needs | TEXT | Contact |

### Executive Readiness (3)

| App Key | Proposed CRM Field Name | Label | Type | Source Form |
|---------|------------------------|-------|------|------------|
| `executiveReadinessType` | `contact.executive_readiness_type` | Executive Readiness Type | TEXT | Executive Readiness Booking |
| `executiveReadinessScenario` | `contact.executive_readiness_scenario` | Executive Readiness Scenario | TEXT | Executive Readiness Booking |
| `executiveReadinessDate` | `contact.executive_readiness_target_date` | Target Date | TEXT/DATE | Executive Readiness Booking |

### Support (18)

| App Key | Proposed CRM Field Name | Label | Type | Source Form |
|---------|------------------------|-------|------|------------|
| `supportService` | `contact.support_service` | Support Service | TEXT | Support |
| `supportPriority` | `contact.support_priority` | Priority | TEXT | Support |
| `supportIssueType` | `contact.support_issue_type` | Issue Type | TEXT | Support |
| `supportDescription` | `contact.support_description` | Description | TEXT | Support |
| `supportPlatform` | `contact.support_platform` | Platform | TEXT | Support |
| `supportWorkflowName` | `contact.support_workflow_name` | Workflow Name | TEXT | Support |
| `supportLoginIssue` | `contact.support_login_issue` | Login Issue | TEXT | Support |
| `supportUrl` | `contact.support_url` | URL | TEXT | Support |
| `supportBrowser` | `contact.support_browser` | Browser | TEXT | Support |
| `supportDesiredChange` | `contact.support_desired_change` | Desired Change | TEXT | Support |
| `supportTrigger` | `contact.support_trigger` | Trigger | TEXT | Support |
| `supportExpectedVsActual` | `contact.support_expected_vs_actual` | Expected vs Actual | TEXT | Support |
| `supportInvoiceNumber` | `contact.support_invoice_number` | Invoice Number | TEXT | Support |
| `supportBillingContact` | `contact.support_billing_contact` | Billing Contact | TEXT | Support |
| `supportSystemDown` | `contact.support_system_down` | System Down | TEXT | Support |
| `supportUsersAffected` | `contact.support_users_affected` | Users Affected | TEXT | Support |
| `supportRevenueImpact` | `contact.support_revenue_impact` | Revenue Impact | TEXT | Support |
| `supportAttachments` | `contact.support_attachments` | Attachments | TEXT (JSON) | Support |

### Attribution (12) — applied via `buildAttributionPayload()` in `src/lib/attribution.ts`

| App Key | Proposed CRM Field Name | Label | Type |
|---------|------------------------|-------|------|
| (attribution) | `contact.first_touch_source` | First Touch Source | TEXT |
| (attribution) | `contact.first_touch_medium` | First Touch Medium | TEXT |
| (attribution) | `contact.first_touch_campaign` | First Touch Campaign | TEXT |
| (attribution) | `contact.first_touch_landing_page` | First Touch Landing Page | TEXT |
| (attribution) | `contact.first_touch_referrer` | First Touch Referrer | TEXT |
| (attribution) | `contact.first_touch_date` | First Touch Date | TEXT |
| (attribution) | `contact.latest_touch_source` | Latest Touch Source | TEXT |
| (attribution) | `contact.latest_touch_medium` | Latest Touch Medium | TEXT |
| (attribution) | `contact.latest_touch_campaign` | Latest Touch Campaign | TEXT |
| (attribution) | `contact.latest_touch_landing_page` | Latest Touch Landing Page | TEXT |
| (attribution) | `contact.latest_touch_referrer` | Latest Touch Referrer | TEXT |
| (attribution) | `contact.latest_touch_date` | Latest Touch Date | TEXT |

## Summary

| Category | Count | Status |
|----------|-------|--------|
| Confirmed (registered real IDs) | 9 | ✅ Populating |
| Unconfirmed in `crm.ts` | 30 | ⚠️ REQUIRES_CRM_FIELD_CONFIRMATION |
| Unconfirmed attribution | 12 | ⚠️ REQUIRES_CRM_FIELD_CONFIRMATION |
| **Total unconfirmed** | **42** | |
| **Total custom fields** | **51** | |

## Verification Status

- **Repository-level:** All 42 unconfirmed fields are coded and submitted to the endpoint. ✅
- **Endpoint acceptance:** The LeadConnector endpoint returns HTTP 200 for all submissions. ✅
- **CRM persistence:** **UNVERIFIED.** Fields using the `contact.*` convention will NOT populate on the Contact record until the custom field is created in the CRM location and the real field ID replaces the `contact.*` key. ⚠️
- **Production verification:** Requires a controlled test submission + inspection of the actual Contact record. **BLOCKED on business-owner CRM field creation.**
