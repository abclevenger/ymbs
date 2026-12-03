# Service Page Component Audit — Phase 3.2

## Existing reusable components

| Component | Location | Reused By |
|-----------|----------|-----------|
| `CrossDisciplineSection` | `src/components/home/CrossDisciplineSection.tsx` | Operations, Technology, Communications, Leadership |
| `ScaleIntersection` | `src/components/ScaleIntersection.tsx` | All four discipline pages |
| `ProofCard` | `src/components/ProofCard.tsx` | Operations, Communications |
| `TrustSignals` | `src/components/TrustSignals.tsx` | Operations, Communications |
| `SEOHead` | `src/components/SEOHead.tsx` | All public pages |
| `CaseStudyTemplate` | `src/components/CaseStudyTemplate.tsx` | Case study pages |

## Page structure consistency

| Section | Operations | Technology | Communications | Leadership |
|---------|-----------|------------|-----------------|------------|
| SEO metadata | ✅ | ✅ | ✅ | ✅ |
| Hero (title + desc) | ✅ | ✅ | ✅ | ✅ |
| Customer scenarios | ✅ (6) | ✅ (categories) | ✅ (6) | ✅ (6) |
| Deliverables list | ✅ (8) | ✅ | ✅ (8) | ✅ (8) |
| FAQs | ✅ (4) | ✅ | ✅ (5) | ✅ (4) |
| Cross-discipline | ✅ | ✅ | ✅ | ✅ |
| SCALE intersection | ✅ | ✅ | ✅ | ✅ |
| Primary CTA (Get Clarity) | ✅ | ✅ | ✅ | ✅ |
| Secondary CTA (SCALE Assessment) | ✅ | ✅ | ✅ | ✅ |

## Commercial registry integration

All four pages reference approved services from `src/lib/commercialServices.ts`. No proposed services are publicly exposed.

## Findings

- **Consistent**: All four pages follow the same visual and content architecture
- **CTA hierarchy**: All pages use "Get Clarity" primary + "Take the SCALE™ Assessment" secondary
- **Cross-discipline**: All pages include `CrossDisciplineSection` connecting to the other three disciplines
- **Assessment connections**: All pages include `ScaleIntersection` linking to the assessment
- **No pricing exposed**: No pricing or delivery costs appear in any public-facing component