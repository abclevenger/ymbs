# Service Conversion Matrix — Phase 3.2

## Approved conversion pathways

| Starting point | Assessment | Build (Project) | Lead (Recurring) |
|---------------|-----------|-----------------|-------------------|
| Operations page | SCALE™ Assessment | Operations Consulting | Fractional COO |
| Technology page | Technology Stack Assessment | Technology Advisory | Fractional Technology Advisory |
| Communications page | Executive Readiness Review | Communications Advisory | Fractional CCO |
| Leadership page | SCALE™ Assessment | Leadership Advisory | Integrated Executive Advisory |

## CTA hierarchy (site-wide)

| Priority | Label | Destination | Analytics Event |
|----------|-------|------------|-----------------|
| Primary | Get Clarity | /contact | `cta_click` (primary) |
| Secondary | Take the SCALE™ Assessment | /scale/assessment | `cta_click` (secondary) |

## Assessment → Service connections

| Assessment | Route | Connected Service |
|-----------|-------|-------------------|
| SCALE™ Assessment | /scale/assessment | All four disciplines |
| Technology Stack Assessment | /assessments/technology | Technology Advisory |
| Cybersecurity Readiness | /assessments/cyber-readiness | Technology Advisory |
| SEO Assessment | /assessments/seo | Website & SEO |
| System Health Assessment | /assessments/system-health | Technology Advisory |
| Executive Readiness Review | /executive-readiness-intensive | Communications Advisory |

## No unapproved services exposed

All proposed offers (Business Clarity Review, Technology Optimization Review, Fractional Executive Readiness Review, Communications Readiness Assessment) have `approvalStatus: "proposed"` and are excluded from all public-facing components.

---

## Batch B — Implementation-to-Advisory Pathways

Implementation service pages connect to ongoing advisory through contextual links (verified by regression tests):

- CRM & Workflow, AI & Automation, Cybersecurity, Website & SEO, Connectivity, Software Solutions each link to Strategic Planning & Advisory (/strategic-planning)
- Assessment links preserved: Technology Assessment, Cyber Readiness, SEO Assessment, SCALE Assessment
- Get Clarity remains the primary CTA on every implementation page
- Recurring revenue pathway: assessment → implementation → advisory (see RECURRING-SERVICE-ARCHITECTURE.md)

