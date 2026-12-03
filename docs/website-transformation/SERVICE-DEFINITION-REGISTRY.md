# Service Definition Registry — Phase 3.1

Standardized definitions for each commercial offering. Every entry is validated
against existing YMBS capabilities and team delivery capacity.

## Schema

| Field | Purpose |
|-------|---------|
| id | Unique identifier |
| name | Display name |
| customerProblem | The business problem the service solves |
| idealCustomerProfile | Who it is designed for |
| engagementModel | project / fractional / advisory / implementation |
| requiredInputs | What YMBS needs from the customer |
| scopeOfWork | What YMBS delivers |
| deliverables | Concrete outputs |
| scopeExclusions | What is NOT included |
| deliveryEffort | Estimated effort (internal, for pricing) |
| requiredExpertise | Specialist(s) |
| dependencies | Prerequisites |
| completionCriteria | When the engagement is complete |
| followOnOpportunities | Recurring revenue pathways |
| recurringRevenuePotential | Yes/No |
| approvalStatus | approved / proposed / rd / unavailable |

## Approved Service Definitions

### SCALE™ Organizational Readiness Assessment
- **Customer problem:** "We know something needs to change, but we're not sure what to fix first."
- **Ideal customer:** SMB, nonprofit, law firm, or professional services leaders who sense operational drag but lack a clear priority map.
- **Engagement model:** Project (fixed scope, fixed fee pending approval)
- **Required inputs:** Organization context, leadership availability
- **Scope:** 26-question diagnostic across the five SCALE™ dimensions
- **Deliverables:** Readiness scorecard, pillar findings, priority roadmap, next steps
- **Exclusions:** Implementation work is a separate engagement
- **Effort:** Low (existing self-serve tool)
- **Expertise:** YMBS cross-discipline
- **Completion:** Customer receives scorecard + recommendations
- **Follow-on:** Operations consulting, technology advisory, fractional leadership
- **Recurring revenue:** Yes (leads to Build/Lead engagements)

*(Full definitions for all 16 approved + 4 proposed services live in
`src/lib/commercialServices.ts`. This document summarizes the framework.)*

## Approval Statuses

| Status | Meaning | Public? |
|--------|---------|---------|
| approved | Existing & approved | Yes |
| proposed | Candidate — requires business-owner approval | No |
| rd | Research — not currently deliverable | No |
| unavailable | Not currently offered | No |

## Safeguards

- `APPROVED_SERVICES` export filters the registry — public components must use it.
- No pricing or delivery cost data exists in the public bundle.
- `PROPOSED_SERVICES` is never rendered in customer-facing components.