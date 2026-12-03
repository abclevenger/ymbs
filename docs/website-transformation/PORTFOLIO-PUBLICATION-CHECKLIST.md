# Portfolio Publication Checklist

## Before Publishing Any Case Study

### Level 1 — Representative Experience
- [ ] Capability description is accurate
- [ ] No unsupported performance claims
- [ ] No invented client statistics
- [ ] Engagement type correctly categorized
- [ ] Related services link to valid pages

### Level 2 — Documented Project
- [ ] All Level 1 requirements met
- [ ] Project name approved by business owner
- [ ] Project scope confirmed by delivery team
- [ ] Screenshots or deliverable examples approved
- [ ] Technologies utilized accurately listed
- [ ] No confidential information exposed

### Level 3 — Measurable Case Study
- [ ] All Level 2 requirements met
- [ ] Client permission obtained in writing
- [ ] Baseline metrics documented and verified
- [ ] Implementation details confirmed accurate
- [ ] Results verified against actual outcomes
- [ ] No fabricated or estimated metrics

### Level 4 — Client-Endorsed Case Study
- [ ] All Level 3 requirements met
- [ ] Client testimonial approved in writing
- [ ] Client name and/or logo authorized for use
- [ ] Quote attribution confirmed
- [ ] Publication rights confirmed

## Internal Evidence Registry

Before publishing, verify the corresponding entry in `EVIDENCE_REGISTRY` (`src/lib/verifiedProof.ts`):
- `verificationStatus` must be `"verified"`
- `publicationPermission` must be `"granted"`
- `confidentialityClassification` must be `"public"`

## Candidate Projects Awaiting Approval

| Project | Industry | Evidence Level | Blocker |
|---------|----------|---------------|---------|
| RangeLocal | Software development | 1 | Business-owner approval |
| Mission Impact Legal Advisors | Legal technology | 1 | Business-owner approval |
| Learning Gate | Website modernization | 1 | Business-owner approval |
| El Mesón de Pepe | Hospitality technology | 1 | Business-owner approval |
| Elevation | Customer experience | 1 | Internal product — clarify internal vs client |