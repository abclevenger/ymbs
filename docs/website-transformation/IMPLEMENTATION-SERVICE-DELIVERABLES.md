# Implementation Service Deliverables

**Phase:** 3.2 — Batch B (Implementation Service Deliverables)
**Status:** COMPLETE (repository)
**Component:** `src/components/SubServicePage.tsx` — optional typed `deliverables?: string[]` prop
**Section heading:** "What You'll Receive"
**Scope language:** "Final outputs depend on the agreed scope of work and are tailored to your organization's needs."

---

## Coverage

All 13 `src/pages/services/` pages carry deliverables (100% coverage).

| Page | Discipline | Deliverables |
|------|-----------|--------------|
| CrmWorkflow | Technology (Implementation) | CRM architecture & configuration; sales pipeline design; workflow automation maps; integration documentation; reporting configurations; staff training & handover materials |
| AiAutomation | Technology (Implementation) | Automation opportunity assessment; prioritized implementation roadmap; workflow configurations; human oversight procedures; AI governance recommendations; testing & validation documentation |
| Cybersecurity | Technology (Implementation) | Security readiness findings; risk prioritization matrix; recommended remediation roadmap; security policy recommendations; implementation guidance |
| WebsiteSeo | Technology (Implementation) | Website architecture; technical SEO findings; content & visibility roadmap; analytics configuration; performance recommendations; implementation documentation |
| Connectivity | Technology (Implementation) | Infrastructure inventory; systems architecture documentation; modernization roadmap; integration configurations; security recommendations; operational handover documentation |
| SoftwareSolutions | Technology (Implementation) | Requirements & workflow documentation; vendor evaluation matrix; total cost analysis; implementation plan; data migration documentation; adoption & training materials |
| IotPhysicalSecurity | Technology (Implementation) | Physical security assessment findings; network segmentation plan; vendor evaluation matrix; access management documentation; incident response plan |
| DigitalSignage | Technology (Implementation) | Needs assessment & use-case documentation; vendor evaluation matrix; centralized management configuration; content strategy & scheduling plan; deployment & integration documentation |
| MobilityWorkforce | Technology (Implementation) | Workforce needs assessment; device strategy & policy documentation; secure remote access configuration; mobile application strategy; support model documentation |
| CommunityEngagement | Communications | Stakeholder mapping & analysis; community engagement strategy; leadership messaging framework; engagement timeline & action plan; response procedures for community concerns |
| ExecutiveCommunications | Communications | Executive communication assessment; message architecture & talking points; stakeholder mapping & sequencing plan; preparation materials for high-stakes moments; Q&A & response framework |
| ReputationManagement | Communications | Reputation assessment findings; stakeholder communication plan; crisis response framework; executive messaging guidance; monitoring & response procedures |
| Governance | Leadership | Governance structure assessment; decision-rights documentation; board accountability framework; core process documentation; meeting & reporting procedures |

---

## Fractional Leadership Differentiation

Per-service deliverable differentiation for fractional executive engagements (existing pages, verified during Phase 3.2 Batch A):

- **Fractional COO** — operational performance, process improvement, organizational accountability
- **Fractional CIO** — technology strategy, infrastructure alignment, vendor oversight, modernization
- **Fractional CCO** — communications strategy, stakeholder engagement, organizational messaging

Fractional leadership pages are covered separately in `SERVICE-PAGE-ARCHITECTURE.md` and use the standard seven-question architecture rather than the deliverables grid, because ongoing advisory engagements produce recurring reporting/briefings rather than fixed project deliverables.

---

## Design & Implementation Rules

- Reuses existing `bg-zinc-50` cards, `CheckCircle2` icons, and the standard `SubServicePage` typography — no new components or competing registry.
- Section renders only when `deliverables` is non-empty (empty-state hidden).
- Positioned after service capabilities and before the final conversion section.
- Get Clarity remains the primary CTA on every page; contextual assessment links preserved.
- No internal pricing, delivery costs, or contractual guarantees appear in public assets.
- Deliverables are representative examples, not guaranteed contractual commitments.

---

## Regression Protection

`src/test/implementation-deliverables.test.ts` — 20 tests:
- `SubServicePage` type supports optional `deliverables`
- Section heading "What You'll Receive" rendered when provided
- All 13 pages pass `deliverables={[...]}` with ≥4 items each
- All 13 pages: 100% coverage assertion
- 6 main implementation pages link to ongoing advisory (`/strategic-planning`)
- No internal pricing or delivery costs exposed in public pages
