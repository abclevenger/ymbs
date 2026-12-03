# Sales Enablement Map — Phase 3.2

## Public experience → internal framework connections

| Public touchpoint | Internal framework | CRM field |
|-----------------|-------------------|-----------|
| Contact form submission | Discovery call qualification | `contact.service_interest` |
| SCALE™ Assessment completion | Lead qualification + scoring | `contact.scale_score` + 5 pillar fields |
| Technology Assessment | Technology stack qualification | `contact.technology_score` |
| Cybersecurity Assessment | Security risk qualification | `contact.cyber_score` |
| SEO Assessment | Digital visibility qualification | `contact.seo_score` |
| Executive Readiness booking | Communications qualification | `contact.executive_readiness_type` |

## Sales qualification framework

Defined in `SALES-QUALIFICATION-FRAMEWORK.md`:
- Discovery call structure
- Customer qualification criteria
- Assessment-to-service mapping
- Follow-on engagement identification

## Proposal & onboarding framework

Defined in `PROPOSAL-AND-ONBOARDING-FRAMEWORK.md`:
- Discovery call template
- Assessment proposal template
- Implementation proposal template
- Fractional leadership proposal template
- Scope of work template
- Deliverable acceptance template
- Onboarding checklist
- Quarterly business review template
- Renewal template

## CRM integration readiness

All forms route through `src/lib/crm.ts` → `submitLead()`. Assessment scores and qualification data are mapped to registered custom fields. See `CRM-FIELD-REGISTRY.md` for complete field mapping.

## Status: COMPLETE (repository)
No production CRM workflows activated. All automation requires business-owner approval.