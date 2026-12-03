# Technology Advisory Pathways

**Phase:** 3.2 — Batch B
**Status:** COMPLETE (repository)
**Source:** Technology service pages + `commercialServicesData.ts` registry
**Related:** TECHNOLOGY-ADVISORY-PATHWAYS (this doc), SERVICE-CONVERSION-MATRIX.md, RECURRING-SERVICE-ARCHITECTURE.md

---

## Vendor-Neutral Positioning

YMBS positions technology advisory as vendor-neutral. The service pages explicitly communicate that YMBS is not reselling hardware or software commissions; recommendations are based on the organization's business requirements, not vendor incentives.

Verified positioning (existing pages):
- "Do you sell phone or internet service?" — No (Connectivity).
- "Do you resell software or earn commissions?" — No, and any vendor relationship that involves compensation is disclosed (SoftwareSolutions).
- Technology selection is based on business requirements, not commission.

**Flag for business owner:** Confirm that all existing pages carrying vendor-compensation language accurately reflect current arrangements. Unresolved disclosure flagged in DECISION-LOG.md.

---

## Living Technology Record

The Living Technology Record (LTR) is referenced on technology advisory and software-selection pages as the ongoing technology intelligence layer that keeps the technology inventory, vendor relationships, costs, and integration status current after an assessment or implementation is complete.

Where the term appears, it is explained as: a living record of the organization's technology assets, vendors, costs, and integration status — maintained as part of ongoing technology advisory rather than as a one-time report. Pages that reference the LTR link to related advisory services rather than implying LTR is a standalone product.

---

## Technology Pathways

Assessment → Implementation → Advisory pathways connecting existing approved services:

| Assessment / Entry | Implementation | Ongoing Advisory |
|--------------------|---------------|------------------|
| Technology Stack Assessment | CRM & Workflow / Software Solutions | Technology Advisory / Fractional CIO |
| Cybersecurity Readiness | Cybersecurity implementation | Ongoing technology advisory |
| SEO / Digital Visibility | Website & SEO implementation | Digital visibility advisory |
| Business Systems Review | Systems integration | Living Technology Record maintenance |

Implementation pages link forward to `/strategic-planning` (Strategic Advisory) and the related advisory service, preserving the established CTA hierarchy.

---

## Regression Protection

`src/test/implementation-deliverables.test.ts` asserts that the six main implementation pages link to ongoing advisory (`/strategic-planning`), keeping the assessment → implementation → advisory pathway intact.
