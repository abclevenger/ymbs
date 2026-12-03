# Lead Attribution Plan — Phase 4.1

## Current State

`src/lib/attribution.ts` captures first-touch and latest-touch attribution data using `sessionStorage`. It is available to all forms via `submitLead({ includeAttribution: true })`.

## Attribution Data Captured

### First Touch (set once per session, never overwritten)

| Field | CRM Custom Field | Source |
|-------|-----------------|--------|
| utm_source | `contact.first_touch_source` | URL param or "referral"/"direct" |
| utm_medium | `contact.first_touch_medium` | URL param or "referral"/"none" |
| utm_campaign | `contact.first_touch_campaign` | URL param |
| utm_term | (available in data, not mapped) | URL param |
| utm_content | (available in data, not mapped) | URL param |
| referrer | `contact.first_touch_referrer` | `document.referrer` |
| landing_page | `contact.first_touch_landing_page` | `window.location.pathname` |
| captured_at | `contact.first_touch_date` | ISO timestamp |

### Latest Touch (updated on each visit with UTMs)

| Field | CRM Custom Field | Source |
|-------|-----------------|--------|
| utm_source | `contact.latest_touch_source` | URL param |
| utm_medium | `contact.latest_touch_medium` | URL param |
| utm_campaign | `contact.latest_touch_campaign` | URL param |
| referrer | `contact.latest_touch_referrer` | `document.referrer` |
| landing_page | `contact.latest_touch_landing_page` | `window.location.pathname` |
| captured_at | `contact.latest_touch_date` | ISO timestamp |

## Integration Status

- ✅ Attribution utility implemented and functional
- ⚠️ 12 attribution custom fields require CRM creation (marked `REQUIRES_CRM_FIELD_CONFIRMATION`)
- ⚠️ `includeAttribution: true` must be explicitly enabled per form — currently not enabled on all forms

## Recommended Actions

1. Create 12 attribution custom fields in the CRM (see CRM-FIELD-SETUP-CHECKLIST.md).
2. Enable `includeAttribution: true` on all lead-capture forms.
3. Verify attribution data populates on a test Contact record.
4. Configure CRM workflow to use first-touch source for lead source reporting.