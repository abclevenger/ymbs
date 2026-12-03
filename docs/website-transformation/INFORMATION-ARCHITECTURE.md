# Information Architecture — Phase 2.2

## Site Structure

### Primary Navigation
```
YMBS Homepage (/)
├── Who We Help (audience entry)
│   ├── Small & Mid-Sized Businesses → /services
│   ├── Professional Services Firms → /professional-services
│   ├── Law Firms → /law-firm-technology
│   ├── Nonprofits → /nonprofit-consulting
│   └── Mission-Driven Organizations → /mission-driven-organizations
├── What We Do (capability entry)
│   ├── Operations → /services/operations (+ 4 sub-services)
│   ├── Technology → /services/technology (+ 10 sub-services, priority-ordered)
│   ├── Communications → /services/communications (+ 2 sub-services)
│   ├── Leadership → /services/leadership (+ 2 sub-services)
│   └── Integrated Advisory → /integrated-executive-advisory (+ 2 sub-services)
├── How We Work (engagement entry)
│   ├── SCALE™ Framework → /scale
│   ├── SCALE™ Assessment → /scale/assessment
│   ├── Integrated Fractional Leadership → /integrated-executive-advisory
│   └── Mission Foundation™ → /mission-foundation
├── Solutions (problem entry)
│   ├── Organizational Growth Readiness → /solutions/organizational-growth
│   ├── AI Adoption → /solutions/ai-adoption
│   ├── Technology Modernization → /solutions/technology-modernization
│   └── Organizational Change → /solutions/organizational-change
├── About
│   ├── Team → /team
│   ├── Experience & Deliverables → /client-results
│   ├── Company Profile → /company-profile
│   ├── SCALE™ Methodology → /scale
│   └── Partner Network → /partners
├── Assessments
│   ├── All Assessments → /assessments
│   ├── SCALE™ Assessment → /scale/assessment
│   ├── Technology Assessment → /assessments/technology
│   ├── Cyber Readiness → /assessments/cyber-readiness
│   ├── SEO Assessment → /assessments/seo
│   ├── System Health → /assessments/system-health
│   └── Assessment Dashboard → /assessments/dashboard
└── Insights → /insights
```

### Utility Navigation (Existing Customers)
- Phone: 407-783-7496
- Email: info@ymbs.pro
- Help Center: /support
- Elevation Sign-In: https://app.ymbs.pro
- Support (Project Intake): ClickUp form

### Footer Architecture
6 columns matching nav structure + legal links (Privacy, Terms, Accessibility, Sitemap)

## CTA Hierarchy
| Level | Label | Destination | Treatment |
|-------|-------|-------------|-----------|
| Primary | Get Clarity | /contact | Gold button, btn-glow |
| Secondary | Take the SCALE™ Assessment | /scale/assessment | Outline button |
| Contextual | Explore [Discipline] | /services/* | Text link in cards |

## Route Count
- **Total routes:** 83 (documented in ROUTE-INVENTORY.md)
- **Valid public pages:** All return 200 in local/preview
- **Legacy redirects:** Mapped in redirects.ts + _redirects
- **404 handling:** NotFound component + edge Worker (production pending)