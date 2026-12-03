# Data Privacy Inventory — Phase 1.2

## Data Collected by YMBS Website

### 1. Contact Form (`/contact`)
| Field | Type | Purpose | Destination | Retention |
|-------|------|---------|-------------|----------|
| First name | PII | Lead identification | LeadConnector CRM | Per CRM policy |
| Last name | PII | Lead identification | LeadConnector CRM | Per CRM policy |
| Email | PII | Communication | LeadConnector CRM | Per CRM policy |
| Phone | PII | Communication | LeadConnector CRM | Per CRM policy |
| Organization | Business | Qualification | LeadConnector CRM | Per CRM policy |
| Inquiry message | Free text | Qualification | LeadConnector CRM | Per CRM policy |
| Selected needs | Business | Routing | LeadConnector CRM | Per CRM policy |

### 2. SCALE™ Assessment (`/scale/assessment`)
| Field | Type | Purpose | Destination |
|-------|------|---------|-------------|
| Name, email, org | PII | Lead capture | LeadConnector CRM |
| 26 assessment answers | Business intelligence | Scoring | LeadConnector CRM (JSON) |
| Overall + 5 pillar scores | Derived data | Qualification | LeadConnector CRM |
| Draft answers | Local only | UX (resume) | Browser localStorage |

### 3. Other Assessments (Cyber, SEO, Technology, System Health)
| Field | Type | Purpose | Destination |
|-------|------|---------|-------------|
| Name, email | PII | Lead capture | LeadConnector CRM |
| Assessment answers | Business intelligence | Scoring | LeadConnector CRM (JSON) |
| Overall score | Derived data | Qualification | LeadConnector CRM |

### 4. Executive Readiness Booking
| Field | Type | Purpose | Destination |
|-------|------|---------|-------------|
| Name, email, phone | PII | Booking | LeadConnector CRM |
| Organization | Business | Qualification | LeadConnector CRM |
| Scenario, type, date | Business | Scheduling | LeadConnector CRM |

### 5. Support Form
| Field | Type | Purpose | Destination |
|-------|------|---------|-------------|
| Name, email | PII | Support contact | LeadConnector CRM |
| Issue metadata | Business | Triage | LeadConnector CRM |
| File attachments | PII (potentially) | Debugging | Metadata only (no binary) |

### 6. Analytics (GA4)
| Data | Purpose | Consent |
|------|---------|---------|
| Page views, events | Traffic analysis | No consent gate |
| Device type, source | Attribution | No consent gate |
| **No PII, no assessment answers** | — | — |

### 7. Chat Widget
| Data | Purpose | Consent |
|------|---------|---------|
| Chat messages | Support | No consent gate |
| Contact info | Lead capture | No consent gate |

## Consent Assessment

**Current state:** No consent banner. Analytics and chat load on every page.

**Risk assessment:**
- YMBS serves US-based small businesses, nonprofits, and law firms.
- US federal law does not require a general consent banner.
- If serving EU/UK users, GDPR requires consent before non-essential tracking.
- California (CCPA/CPRA) requires a "Do Not Sell" notice (YMBS does not sell
  data, so a notice-of-collection may suffice).

**Recommendation:**
- P2: Add a lightweight cookie/consent notice if EU/UK traffic is significant.
- P3: Gate GA4 and chat widget behind consent if legally required.
- Flag for business-owner/counsel decision based on actual audience geography.

## Privacy Policy Review

Current `/policy` page should be reviewed to ensure it accurately describes:
- Data collected by each form.
- CRM data processing.
- Analytics tracking.
- Chat widget data.
- Assessment data handling.
- Data retention practices.
- User rights (access, deletion, opt-out).

**Action required:** Legal review of `/policy` by business owner or counsel.
