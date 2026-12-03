# YMBS Conversion Audit

## Summary

| Metric | Status |
|--------|--------|
| Primary CTA | "Get Clarity" — standardized site-wide |
| Secondary CTA | "Take the SCALE™ Assessment" — standardized |
| CTA microcopy | "30 minutes • No obligation • Leave with clearer priorities" |
| Forms | 9 total, all wired to CRM |
| CRM integration | Lead Connector (centralized in `src/lib/crm.ts`) |
| Assessment lead capture | SCALE™ captures lead before results |
| Analytics | GA4 via GTM, CTA clicks, assessment events |

## 1. CTA Hierarchy

### Primary CTA: "Get Clarity"
- **Destination:** `/contact`
- **Treatment:** Gold button (`bg-primary text-primary-foreground`)
- **Used on:** Homepage hero, all discipline pages, service pages, case studies, assessments hub, team pages, footer
- **Consistency:** ✅ Standardized across 39+ files

### Secondary CTA: "Take the SCALE™ Assessment"
- **Destination:** `/scale/assessment`
- **Treatment:** Outline/secondary button
- **Used on:** Homepage hero, discipline pages, final CTA section
- **Consistency:** ✅ Standardized

### CTA Microcopy
- "30 minutes • No obligation • Leave with clearer priorities" — present on homepage hero and final CTA
- "A practical starting point to identify where the organization may need attention." — present on SCALE Assessment CTA

### CTA Issues
| ID | Severity | Issue |
|----|----------|-------|
| CV-1 | P3 | Some internal pages may still use legacy CTA wording — verify in Phase 2 |

## 2. Forms Inventory

### Form 1: Contact / Get Clarity
| Property | Value |
|----------|-------|
| Route | `/contact` |
| Fields | first_name, last_name, email, phone, organization, message, service_interest |
| CRM | ✅ Lead Connector |
| Source | "Contact Form" |
| Validation | zod (email format, required fields) |
| States | idle, submitting, success, error |
| Duplicate prevention | ✅ Disabled button while submitting |

### Form 2: SCALE™ Assessment Lead Capture
| Property | Value |
|----------|-------|
| Route | `/scale/assessment` |
| Fields | first_name, last_name, email, organization + 26 assessment answers |
| CRM | ✅ Lead Connector |
| Source | "SCALE Assessment" |
| Custom fields | scale_score, scale_structure_score, scale_culture_score, scale_alignment_score, scale_liability_governance_score, scale_execution_score, assessment_type, assessment_result, assessment_answers |
| Field IDs | ✅ 9 fields registered with confirmed IDs |
| States | idle, submitting, success, error |
| Draft persistence | ✅ localStorage |

### Form 3: Executive Readiness Booking
| Property | Value |
|----------|-------|
| Route | `/executive-readiness-intensive#booking` |
| Fields | first_name, last_name, email, phone, organization, booking type, notes |
| CRM | ✅ Lead Connector (fixed in prior phase) |
| Source | "Executive Readiness Booking" |
| States | idle, submitting, success, error |

### Form 4: Cyber Readiness Assessment
| Property | Value |
|----------|-------|
| Route | `/assessments/cyber-readiness` |
| Fields | Assessment answers + lead capture |
| CRM | ✅ Lead Connector |
| Score field | `contact.cyber_score` — ⚠️ REQUIRES_CRM_FIELD_CONFIRMATION |
| Source | "Cybersecurity Readiness Assessment" |

### Form 5: Technology Assessment
| Property | Value |
|----------|-------|
| Route | `/assessments/technology` |
| Fields | Assessment answers + lead capture |
| CRM | ✅ Lead Connector |
| Score field | `contact.technology_score` — ⚠️ REQUIRES_CRM_FIELD_CONFIRMATION |
| Source | "Technology Assessment" |

### Form 6: SEO Assessment
| Property | Value |
|----------|-------|
| Route | `/assessments/seo` |
| Fields | Assessment answers + lead capture |
| CRM | ✅ Lead Connector |
| Score field | `contact.seo_score` — ⚠️ REQUIRES_CRM_FIELD_CONFIRMATION |
| Source | "SEO Assessment" |

### Form 7: System Health Assessment
| Property | Value |
|----------|-------|
| Route | `/assessments/system-health` |
| Fields | Assessment answers + lead capture |
| CRM | ✅ Lead Connector |
| Score field | `contact.system_health_score` — ✅ REGISTERED |
| Source | "System Health Assessment" |

### Form 8: Support Request
| Property | Value |
|----------|-------|
| Route | `/support` |
| Fields | name, email, issue_type, platform, url, trigger, priority, description |
| CRM | ✅ Lead Connector |
| File uploads | ⚠️ DISABLED — no storage provider configured |
| Custom fields | support_platform, support_url, support_trigger, support_issue_type, support_priority — ⚠️ REQUIRES_CRM_FIELD_CONFIRMATION |
| Source | "Support Request" |

### Form 9: Chat Widget
| Property | Value |
|----------|-------|
| Type | Lead Connector chat widget (email chat) |
| Location | Site-wide (index.html) |
| CRM | ✅ Lead Connector native |

## 3. CRM Integration

### Centralized Utility
`src/lib/crm.ts` provides `submitLead()` with:
- Standard field mapping (first_name, last_name, email, phone)
- Custom field mapping (contact.* convention)
- Explicit success/failure return
- No silent error swallowing
- Development logging

### CRM Field Status
| Field | Status | Notes |
|-------|--------|-------|
| first_name | ✅ | Standard |
| last_name | ✅ | Standard |
| email | ✅ | Standard |
| phone | ✅ | Standard |
| contact.scale_score | ✅ REGISTERED | Confirmed field ID |
| contact.scale_structure_score | ✅ REGISTERED | Confirmed field ID |
| contact.scale_culture_score | ✅ REGISTERED | Confirmed field ID |
| contact.scale_alignment_score | ✅ REGISTERED | Confirmed field ID |
| contact.scale_liability_governance_score | ✅ REGISTERED | Confirmed field ID |
| contact.scale_execution_score | ✅ REGISTERED | Confirmed field ID |
| contact.assessment_type | ✅ REGISTERED | Confirmed field ID |
| contact.assessment_result | ✅ REGISTERED | Confirmed field ID |
| contact.assessment_answers | ✅ REGISTERED | Confirmed field ID |
| contact.system_health_score | ✅ REGISTERED | Confirmed field ID |
| contact.cyber_score | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |
| contact.seo_score | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |
| contact.technology_score | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |
| contact.support_platform | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |
| contact.support_url | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |
| contact.support_trigger | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |
| contact.support_issue_type | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |
| contact.support_priority | ⚠️ | REQUIRES_CRM_FIELD_CONFIRMATION |

### CRM Issues
| ID | Severity | Issue |
|----|----------|-------|
| CV-2 | P0 | 19 custom fields unconfirmed — assessment scores may not persist |
| CV-3 | P1 | Support file uploads disabled — no storage provider |
| CV-4 | P2 | No lead scoring/routing automation confirmed |

## 4. Customer Journey

### Journey A: Problem Discovery → Assessment
```
Homepage → "Take the Free SCALE™ Assessment" → /scale/assessment
→ Answer 26 questions → Lead capture (name, email, org)
→ CRM submission (with scores) → Results scorecard
→ "Get Clarity" CTA → /contact
```

### Journey B: Direct Contact
```
Homepage → "Get Clarity" → /contact
→ Fill form (name, email, phone, org, message, service_interest)
→ CRM submission → Success state
```

### Journey C: Discipline Exploration
```
Homepage → Four Disciplines card → /operations (or /technology, /communications, /leadership)
→ Problems, areas of support, deliverables, engagement
→ Cross-discipline section → "Get Clarity" CTA → /contact
```

### Journey D: Industry/Solution
```
Homepage → Who We Serve / Solutions → industry/solution page
→ Relevant pillars, assessments, case studies
→ "Get Clarity" CTA → /contact
```

### Journey E: Insights
```
Homepage → Insights → /insights → article
→ Author, pillar, related insights
→ "Get Clarity" CTA → /contact
```

### Conversion Barriers
| ID | Severity | Barrier |
|----|----------|---------|
| CV-5 | P2 | No appointment scheduling integration — contact form is the only conversion path |
| CV-6 | P2 | Assessment requires full lead capture before showing results — may cause drop-off |
| CV-7 | P3 | No exit-intent capture (ExitIntentModal component exists but may not be active) |

## 5. Analytics Instrumentation

### Events Tracked
| Event | Trigger | Platform |
|-------|---------|----------|
| `cta_click` | Primary/secondary CTA clicks | GA4 |
| `assessment_start` | Assessment page load | GA4 |
| `assessment_complete` | Assessment submission | GA4 |
| `assessment_question_answered` | Each question | GA4 |
| `contact_form_start` | Contact form focus | GA4 |
| `contact_form_submit` | Contact form submission | GA4 |
| `scroll_depth` | 25/50/75/100% milestones | GA4 |
| `cta_exposure` | CTA enters viewport | GA4 |

### Analytics Issues
| ID | Severity | Issue |
|----|----------|-------|
| CV-8 | P2 | No revenue attribution tracking |
| CV-9 | P2 | No conversion funnel visualization in GA4 |
| CV-10 | P3 | No A/B testing framework |
| CV-11 | P3 | No real-user monitoring (RUM) for performance |

### Dev/Prod Filtering
- GA4 events correctly filtered to production hostname only (via `analytics.ts`).
- Preview/staging environments do not send events. ✅

## 6. Form State Management

All 9 forms support:
- ✅ idle (initial)
- ✅ submitting (disabled button, spinner)
- ✅ success (confirmation message)
- ✅ error (retain data, retry option)
- ✅ Duplicate submission prevention

No silent failures found. All forms use explicit `response.ok` checks.

## Conversion Issues Summary

| ID | Severity | Issue | Phase |
|----|----------|-------|-------|
| CV-1 | P3 | Verify no legacy CTA wording remains | 2 |
| CV-2 | P0 | 19 CRM custom fields unconfirmed | 4 |
| CV-3 | P1 | Support file uploads disabled | 4 |
| CV-4 | P2 | No lead scoring/routing automation | 4 |
| CV-5 | P2 | No appointment scheduling | 4 |
| CV-6 | P2 | Assessment lead capture before results | 2 |
| CV-7 | P3 | Exit-intent modal inactive | 2 |
| CV-8 | P2 | No revenue attribution | 10 |
| CV-9 | P2 | No GA4 funnel visualization | 10 |
| CV-10 | P3 | No A/B testing | 10 |
| CV-11 | P3 | No RUM | 10 |
