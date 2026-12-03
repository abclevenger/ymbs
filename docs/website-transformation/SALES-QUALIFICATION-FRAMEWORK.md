# Sales Qualification Framework — Phase 3.1

## CRM Qualification Mappings

Proposed CRM classification fields for lead qualification. **No custom field IDs
are invented** — these map to existing or proposed fields in
`CRM-FIELD-REGISTRY.md` and `src/lib/crm.ts`.

| Qualification Dimension | Source Form/Assessment | CRM Mapping | Status |
|--------------------------|------------------------|-------------|--------|
| Service interest | Contact, assessments | contact.service_interest | REQUIRES_CRM_FIELD_CONFIRMATION |
| Industry | Contact | contact.industry | REQUIRES_CRM_FIELD_CONFIRMATION |
| Engagement model | Contact, assessments | contact.engagement_model | REQUIRES_CRM_FIELD_CONFIRMATION |
| Assessment type | All assessments | contact.assessment_type | REQUIRES_CRM_FIELD_CONFIRMATION |
| Lead qualification score | Derived from SCALE™ | contact.scale_score | Confirmed (registered) |
| Revenue opportunity | Internal sales process | contact.estimated_opportunity_value | REQUIRES_CRM_FIELD_CONFIRMATION |
| Recurring revenue potential | Derived from engagement model | contact.recurring_revenue_potential | REQUIRES_CRM_FIELD_CONFIRMATION |
| Recommended next action | Sales process | (workflow, not a field) | N/A |

## Qualification Flow

1. **Assessment submission** → contact created with `assessment_type`, `scale_score`.
2. **Service interest** captured from assessment results or contact form.
3. **Industry** captured from contact form.
4. **Engagement model** inferred from assessment outcome (project / fractional / advisory).
5. **Recommended next action** surfaced to the YMBS team via CRM workflow, not the website.

## Duplicate Lead Prevention

Existing CRM utility (`src/lib/crm.ts`) already:
- Normalizes email addresses.
- Tags submissions by `source` and `formId`.
- Prevents duplicate submissions during the same session via throttle.

No new automation is created in this phase. CRM field confirmation and pipeline
configuration remain external blockers (Phase 4.1).