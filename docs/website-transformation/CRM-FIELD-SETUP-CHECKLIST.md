# CRM Field Setup Checklist — Business Owner Action Required

> **Reconciled 2026-12-03.** Prior checklist undercounted support fields (12 vs 18) and misclassified `systemHealthScore` as confirmed. This is the authoritative list.

## Prerequisites

- Access to the CRM location **Qox9LgP4rnP1Zvis428l**
- Permission to create custom fields on Contact objects

## Step 1: Verify Existing Confirmed Fields (9)

These 9 fields are already registered with real CRM field IDs and should be populating. Verify they exist:

| Field ID | Label |
|----------|-------|
| `NwWqffKEn8vxG07oj8T2` | SCALE Overall Score |
| `0Zsw4UlMjYSMXymuw5Uz` | Structure Score |
| `FeNTIPS1k10EjBiOvgVw` | Culture Score |
| `ZLJURnFP4llENc8kCZUZ` | Alignment Score |
| `LvPzihNTrjT2jEgA8GwH` | Liability & Governance Score |
| `0W8c85WlI7mHxdEBW6Mq` | Execution Score |
| `A4xFZ7sRUJwl8ygRCSB5` | SCALE Answers |
| `Vvt1cTv7xKfUFjPOHY5r` | Assessment Type |
| `syvXHNJXoO5iQRzrnW2k` | Assessment Result |

## Step 2: Create Unconfirmed Custom Fields (42)

For each field below, create it in the CRM location as a **Contact custom field** using the exact name in the "Proposed CRM Field Name" column. Once created, provide the returned field ID to update `src/lib/crm.ts` and `src/lib/attribution.ts`.

### Assessment Scores (6)
- `contact.cyber_score` — NUMBER
- `contact.cyber_answers` — TEXT (large)
- `contact.seo_score` — NUMBER
- `contact.seo_answers` — TEXT (large)
- `contact.technology_score` — NUMBER
- `contact.technology_answers` — TEXT (large)

### System Health (1)
- `contact.system_health_score` — NUMBER

### Contact Form (2)
- `contact.inquiry_message` — TEXT (large)
- `contact.selected_needs` — TEXT

### Executive Readiness (3)
- `contact.executive_readiness_type` — TEXT
- `contact.executive_readiness_scenario` — TEXT
- `contact.executive_readiness_target_date` — TEXT

### Support (18)
- `contact.support_service` — TEXT
- `contact.support_priority` — TEXT
- `contact.support_issue_type` — TEXT
- `contact.support_description` — TEXT (large)
- `contact.support_platform` — TEXT
- `contact.support_workflow_name` — TEXT
- `contact.support_login_issue` — TEXT
- `contact.support_url` — TEXT
- `contact.support_browser` — TEXT
- `contact.support_desired_change` — TEXT
- `contact.support_trigger` — TEXT
- `contact.support_expected_vs_actual` — TEXT
- `contact.support_invoice_number` — TEXT
- `contact.support_billing_contact` — TEXT
- `contact.support_system_down` — TEXT
- `contact.support_users_affected` — TEXT
- `contact.support_revenue_impact` — TEXT
- `contact.support_attachments` — TEXT (large)

### Attribution (12)
- `contact.first_touch_source` — TEXT
- `contact.first_touch_medium` — TEXT
- `contact.first_touch_campaign` — TEXT
- `contact.first_touch_landing_page` — TEXT
- `contact.first_touch_referrer` — TEXT
- `contact.first_touch_date` — TEXT
- `contact.latest_touch_source` — TEXT
- `contact.latest_touch_medium` — TEXT
- `contact.latest_touch_campaign` — TEXT
- `contact.latest_touch_landing_page` — TEXT
- `contact.latest_touch_referrer` — TEXT
- `contact.latest_touch_date` — TEXT

## Step 3: After Field Creation

1. Provide the returned field IDs to the development team.
2. Update `src/lib/crm.ts` `CRM_FIELDS` with the real IDs, removing `REQUIRES_CRM_FIELD_CONFIRMATION` markers.
3. Update `src/lib/attribution.ts` with the real attribution field IDs.
4. Submit one test lead per form and verify all values populate on the Contact record.
5. Delete test contacts after verification.

## Step 4: Configure Storage for Support File Uploads (Optional)

Support file binary uploads are currently metadata-only (no storage provider). To enable real uploads:

1. Configure a storage provider (S3, Cloudinary, or similar).
2. Update `captureAttachments` in `src/lib/crm.ts` to upload files and populate the `url` field.
3. Test with a real file attachment.
