# Service Page Architecture — Phase 3.2

## Standard page structure

Every YMBS service page answers seven questions:

1. **What business problem does this solve?** → Hero + customer scenarios
2. **Who is this designed for?** → Industry references in hero/description
3. **What does YMBS provide?** → Description in hero + deliverables section
4. **What will the customer receive?** → Deliverables list
5. **How does the engagement work?** → FAQs + cross-discipline context
6. **Why should they trust YMBS?** → ProofCard/TrustSignals + specialist attribution
7. **What is the next step?** → Primary CTA (Get Clarity) + secondary (SCALE Assessment)

## Reusable component inventory

### Already shared across all four discipline pages:
- `CrossDisciplineSection` — "One problem rarely lives in one department"
- `ScaleIntersection` — SCALE™ connection block
- `SEOHead` — metadata management
- `ProofCard` — credibility surface
- `TrustSignals` — veteran-owned, senior-level expertise

### Proposed components (Batch B/C refinement — not yet required)

The existing pages already implement these patterns inline. Extracting shared components would reduce duplication but risks changing approved layouts. Defer extraction until a page count increase justifies it.

## Commercial registry connection

`src/lib/commercialServices.ts` is the authoritative source. Each approved service has:
- `customerProblem` — maps to hero
- `description` — maps to hero description
- `deliverables` — maps to deliverables section
- `relatedAssessments` — maps to ScaleIntersection
- `relatedServices` — maps to CrossDisciplineSection
- `ctaDestination` — maps to CTA links
- `approvalStatus` — only "approved" services appear publicly

## Status: COMPLETE (repository)
All four discipline pages conform to the standard architecture. No structural changes required.