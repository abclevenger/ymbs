# Homepage Redesign Plan — Phase 2.1

## Objective
Transform the YMBS homepage into a high-converting business development asset positioning YMBS as a technology-enabled fractional executive and business transformation firm.

## Section Order (Final)

1. **Hero** — Customer challenge + value proposition + dual CTA
2. **FractionalModel** — The gap we close (existing, preserved)
3. **BusinessTransformationStory** — Clarity Lens scroll narrative (existing, preserved)
4. **FourDisciplines** — "One strategic partner. Four integrated disciplines." (headline updated)
5. **AssessBuildLead** — NEW: Assess → Build → Lead engagement model with deliverables
6. **HomepageProofStrip** — Verified credibility signals (existing, preserved)
7. **ClientsBar** — Organization logos marquee (existing, preserved)
8. **WhoWeServe** — Industry audiences (existing, preserved)
9. **ProblemDiscovery** — "What's holding your organization back?" (headline updated)
10. **EcosystemSection** — NEW: YMBS / SCALE™ / V.I.T.A.L.™ / Elevation / Living Technology Record
11. **HowWeWork** — Four-step process (existing, preserved)
12. **Deliverables** — Practical outputs (existing, preserved)
13. **ScaleSection** — SCALE™ helix infographic (existing, preserved)
14. **TeamSection** — Senior specialists (existing, preserved)
15. **FinalCta** — "You don't need another vendor..." (headline updated)

## Changes Made

### New Components
- `src/components/home/AssessBuildLead.tsx` — Three-stage engagement model with icons, deliverables lists, and step numbers
- `src/components/home/EcosystemSection.tsx` — Five-item grid showing connected capabilities (YMBS featured card + SCALE™, V.I.T.A.L.™, Elevation, Living Technology Record)

### Updated Components
- `FourDisciplines.tsx` — Headline changed to "One strategic partner. Four integrated disciplines."
- `ProblemDiscovery.tsx` — Headline changed to "What's holding your organization back?"
- `FinalCta.tsx` — Headline changed to "You don't need another vendor. You need a partner who understands the whole business."
- `Index.tsx` — Added AssessBuildLead after FourDisciplines; added EcosystemSection after ProblemDiscovery

### Preserved (Untouched)
- Hero copy, CTAs, proof panel, mountain background
- BusinessTransformationStory scroll animation
- SCALE™ helix, interaction, CRM integration
- All assessment flows, forms, analytics
- Brand colors, fonts, logo, navigation
- All 194 existing tests

## CTA Hierarchy
- Primary: "Get Clarity" → /contact (hero + final CTA)
- Secondary: "Take the SCALE™ Assessment" → /scale/assessment (hero + final CTA)
- Consistent across all sections

## Test Results
- 194/194 tests pass (9 test files)
- No new test failures introduced
- Build succeeds with no TypeScript errors
