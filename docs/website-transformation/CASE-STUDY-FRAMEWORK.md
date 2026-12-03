# Case Study Framework

## Component Architecture

### Reusable Component
`src/components/CaseStudyTemplate.tsx` — existing reusable template supporting:

- Organization/project name
- Industry
- Original business challenge
- Engagement type
- YMBS capabilities involved
- Discovery and assessment process
- Solution implemented
- Technologies utilized
- Deliverables completed
- Verified outcomes
- Lessons learned
- Related services
- Relevant CTA

### Evidence Levels

| Level | Name | Requirements | Current Status |
|-------|------|-------------|----------------|
| 1 | Representative Experience | Accurate capability description, no unsupported claims | Available — all case studies |
| 2 | Documented Project | Approved project details, screenshots, verified deliverables | Pending — requires project approval |
| 3 | Measurable Case Study | Documented baseline metrics, implementation details, verified results | Pending — requires client permission |
| 4 | Client-Endorsed | Client-approved outcomes, authorized testimonial | Pending — requires client endorsement |

### Data Source
Case study data lives in individual page components under `src/pages/CaseStudy*.tsx`. Each case study uses `CaseStudyTemplate` as its structural foundation.

### Safety Mechanism
The `verified` flag pattern from `verifiedProof.ts` prevents unverified metrics, outcomes, and testimonials from rendering publicly. Case study pages should adopt the same gating for any metric or result fields.

## Usage

```tsx
import CaseStudyTemplate from "@/components/CaseStudyTemplate";

<CaseStudyTemplate
  title="Project Name"
  industry="Technology"
  challenge="..."
  approach="..."
  solution="..."
  deliverables={[...]}
  outcomes={[...]} // Only include verified outcomes
  relatedServices={[...]}
/>
```

Only publish `outcomes` and `clientQuote` fields when the evidence level supports it.