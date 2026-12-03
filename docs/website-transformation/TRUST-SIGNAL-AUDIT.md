# Trust Signal Audit

## Current Trust Signals

### Verified and Published
| Signal | Location | Status |
|--------|----------|--------|
| Veteran-owned business | CredibilitySection, ProofStrip | Verified — published |
| APR credential (Michelle Griffith) | Team page, Communications page | Verified — published |
| SCALE™ framework | ScaleSection, homepage | Verified — published |
| V.I.T.A.L.™ methodology | ScaleSection, Communications | Verified — published |
| Living Technology Record | Technology pages | Verified — published |
| Client logos (8 organizations) | ClientsBar homepage | Verified — published |

### Gated (Not Published)
| Signal | Reason |
|--------|--------|
| Testimonials | `verified: false` — client permission not sought |
| Case study metrics | Unverified — no supporting evidence |
| Client counts / statistics | No verified data exists |
| Revenue impact figures | No verified data exists |

## TrailGuide / Social-Proof Injection

### Finding
Fabricated social-proof notifications (recent customer activity, financial outcomes, timestamps) are injected by the external TrailGuide `dynamic_optimization.js` script served from `seo.ymbs.pro`. These are NOT part of the YMBS website source code.

### Root Cause
TrailGuide/SearchAtlas provider configuration enables a social-proof notification feature that displays fabricated customer activity. This cannot be disabled from the repository — it requires provider-level configuration changes.

### Required External Action
1. Log into the TrailGuide/SearchAtlas provider dashboard
2. Navigate to the social-proof / notification settings
3. Disable the "recent activity" or "social proof" notification feature
4. Preserve legitimate SEO optimization and analytics functionality
5. Do NOT disable the entire TrailGuide integration — only the social-proof notification feature

### Status
**Blocked — external configuration required.** No repository-level fix can remove this behavior without removing the entire TrailGuide script, which would also remove legitimate SEO functionality.

## Recommendations

1. Disable TrailGuide social-proof notifications at the provider level
2. Seek client permission for 1-2 verified testimonials
3. Seek approval for 2-3 case studies with documented metrics
4. Maintain the verified-content gating system
5. Do not add fabricated trust signals under any circumstances