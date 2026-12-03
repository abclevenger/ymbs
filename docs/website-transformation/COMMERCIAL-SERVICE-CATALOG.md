# Commercial Service Catalog — Phase 3.1

**Date:** 2026-12-03
**Source of truth:** `src/lib/commercialServices.ts`

## Commercial Architecture — Three Layers

YMBS capabilities are organized into a three-layer commercial architecture that maps
directly to the Assess → Build → Lead engagement model already presented on the
homepage.

1. **Assess — Customer Acquisition** — diagnostic entry points that surface
   qualified leads and establish the basis for a larger engagement.
2. **Build — Project Revenue** — defined-scope implementation work that solves a
   specific business challenge.
3. **Lead — Recurring Revenue** — ongoing fractional executive and advisory
   relationships that provide continuity and sustained organizational improvement.

## Approved Services (Existing & Approved — may appear publicly)

### Assess

| ID | Service | Specialist | Industries | CTA | Recurring? |
|----|---------|-----------|------------|-----|------------|
| scale-assessment | SCALE™ Organizational Readiness Assessment | YMBS | SMB, Nonprofit, Law Firm, Professional Services | /scale/assessment | Yes |
| technology-stack-assessment | Technology Stack Assessment | Ashley Clevenger | SMB, Law Firm | /assessments/technology | Yes |
| cyber-readiness-assessment | Cybersecurity Readiness Assessment | Ashley Clevenger | SMB, Law Firm, Nonprofit | /assessments/cyber-readiness | Yes |
| seo-assessment | SEO & Digital Visibility Assessment | Ashley Clevenger | SMB, Professional Services | /assessments/seo | Yes |
| system-health-assessment | System Health Assessment | Ashley Clevenger | SMB, Nonprofit | /assessments/system-health | Yes |
| executive-readiness-review | Executive Readiness Review | Michelle Griffith, APR | Law Firm, Nonprofit, Professional Services | /executive-readiness-intensive | Yes |

### Build

| ID | Service | Specialist | Industries | CTA | Recurring? |
|----|---------|-----------|------------|-----|------------|
| operations-consulting | Business Process Improvement & Operations Consulting | Thania Clevenger | SMB, Nonprofit, Law Firm | /services/operations | Yes |
| technology-advisory | Technology Modernization & Advisory | Ashley Clevenger | SMB, Law Firm | /services/technology | Yes |
| crm-workflow | CRM & Workflow Implementation | Ashley Clevenger | SMB, Professional Services | /services/technology | Yes |
| website-seo | Website & SEO Implementation | Ashley Clevenger | SMB, Law Firm, Professional Services | /services/seo | No |
| communications-advisory | Strategic Communications & PR Implementation | Michelle Griffith, APR | Nonprofit, Law Firm, Professional Services | /services/communications | Yes |
| leadership-advisory | Leadership & Governance Implementation | Nestor Ortiz | SMB, Nonprofit, Law Firm | /services/leadership | Yes |

### Lead

| ID | Service | Specialist | Industries | CTA | Recurring? |
|----|---------|-----------|------------|-----|------------|
| fractional-coo | Fractional COO | Thania Clevenger | SMB, Nonprofit | /fractional-coo | Yes |
| technology-advisory-retainer | Fractional Technology Advisory | Ashley Clevenger | SMB, Law Firm | /services/technology | Yes |
| communications-advisory-retainer | Fractional Communications Advisory (Fractional CCO) | Michelle Griffith, APR | Nonprofit, Law Firm | /services/communications | Yes |
| integrated-executive-advisory | Integrated Fractional Executive Advisory | YMBS | SMB, Nonprofit, Professional Services | /integrated-executive-advisory | Yes |

## Proposed Offers (Require Business-Owner Approval — NOT public)

| ID | Service | Specialist | Status |
|----|---------|-----------|--------|
| business-clarity-review | Business Clarity Review | YMBS | ⚠️ PROPOSED |
| technology-optimization-review | Technology Optimization Review | Ashley Clevenger | ⚠️ PROPOSED |
| fractional-executive-readiness-review | Fractional Executive Readiness Review | Nestor Ortiz | ⚠️ PROPOSED |
| communications-readiness-assessment | Communications Readiness Assessment | Michelle Griffith, APR | ⚠️ PROPOSED |

All approved services are traceable to existing routes (`src/lib/routes.ts`) and
existing team pages. No service capability is invented.