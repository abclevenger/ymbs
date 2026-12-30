/**
 * Cybersecurity & Risk Management assessment — the first complete assessment
 * built on the shared engine.
 *
 * Content is pure data. The questionnaire itself lives in the domain modules
 * (`cybersecurity-domains-ae.ts`, `cybersecurity-domains-fk.ts`) so the
 * template stays readable and versioned independently of the engine.
 */

import { cyberSections, cyberQuestionsAE } from "./cybersecurity-domains-ae";
import { cyberQuestionsFK } from "./cybersecurity-domains-fk";
import type { AssessmentDefinition, RecommendationRule } from "./types";

/**
 * Recommendation rules.
 *
 * Every `serviceId` must exist in APPROVED_SERVICES — the test suite drops and
 * fails on unknown ids, so an unapproved offering can never reach a report.
 * Rules are ordered by how directly the finding maps to a YMBS capability.
 */
const cyberRules: RecommendationRule[] = [
  {
    id: "no-owner",
    serviceId: "fractional-executive-readiness-review",
    when: { kind: "flags", flags: ["no-owner"] },
    priority: "near-term",
    reason:
      "No one is clearly accountable for security decisions yet. A readiness review identifies the leadership model that fits your organization before any tooling is purchased.",
  },
  {
    id: "no-ir-plan",
    serviceId: "business-clarity-review",
    when: { kind: "flags", flags: ["no-ir-plan"] },
    priority: "immediate",
    reason:
      "There is no written incident response plan. The first session focuses on what happens in the first hours of an incident: who decides, who is called, and who speaks to customers.",
  },
  {
    id: "no-policies",
    serviceId: "operations-consulting",
    when: { kind: "flags", flags: ["no-policies"] },
    priority: "near-term",
    reason:
      "Written policies are missing or stale. Policy work is operational work — it belongs with your process documentation rather than in a separate binder.",
  },
  {
    id: "no-risk-assessment",
    serviceId: "cyber-readiness-assessment",
    when: { kind: "flags", flags: ["no-risk-assessment"] },
    priority: "near-term",
    reason:
      "No security risk assessment has been completed recently. A structured assessment establishes the baseline every later decision depends on.",
  },
  {
    id: "no-security-budget",
    serviceId: "technology-optimization-review",
    when: { kind: "flags", flags: ["no-security-budget"] },
    priority: "planned",
    reason:
      "Security is funded project-by-project. A technology review connects security spending to the rest of the technology budget so renewals do not arrive as surprises.",
  },
  {
    id: "governance-low",
    serviceId: "governance",
    when: { kind: "sectionBelow", section: "governance", percent: 50 },
    priority: "near-term",
    reason:
      "Governance answers came back low: ownership, policies and planning are the weak points. Governance work fixes the decision-making layer that everything else relies on.",
  },
  {
    id: "endpoint-low",
    serviceId: "technology-advisory",
    when: { kind: "sectionBelow", section: "endpoint", percent: 50 },
    priority: "near-term",
    reason:
      "Device protection has gaps. An advisory review compares what you own against what is actually deployed and managed before adding another product.",
  },
  {
    id: "identity-low",
    serviceId: "technology-advisory",
    when: { kind: "sectionBelow", section: "identity", percent: 50 },
    priority: "immediate",
    reason:
      "Identity and access controls are weak — this is the most common way an attacker gets in. Access review, multi-factor authentication and offboarding come first.",
  },
  {
    id: "data-low",
    serviceId: "business-continuity",
    when: { kind: "sectionBelow", section: "data", percent: 50 },
    priority: "immediate",
    reason:
      "Backup and recovery answers suggest you could lose data or stay down longer than the business can absorb. Recovery testing should be scheduled before anything else.",
  },
  {
    id: "email-low",
    serviceId: "cybersecurity-basics",
    when: { kind: "sectionBelow", section: "email", percent: 50 },
    priority: "near-term",
    reason:
      "Email protection is the most common entry point for an attack and the cheapest gap to close. Filtering, authentication records and attachment handling are the starting point.",
  },
  {
    id: "awareness-low",
    serviceId: "communications-advisory",
    when: { kind: "sectionBelow", section: "awareness", percent: 50 },
    priority: "planned",
    reason:
      "Security awareness is thin. Short, recurring training plus a clear reporting habit turns your team into an early warning system.",
  },
  {
    id: "monitoring-low",
    serviceId: "technology-advisory-retainer",
    when: { kind: "sectionBelow", section: "monitoring", percent: 50 },
    priority: "planned",
    reason:
      "Monitoring and response responsibilities are unclear. Ongoing advisory keeps visibility and ownership from drifting once the initial project ends.",
  },
  {
    id: "overall-low",
    serviceId: "technology-stack-assessment",
    when: { kind: "overallBelow", percent: 50 },
    priority: "near-term",
    reason:
      "Overall maturity is early-stage. A full technology stack assessment maps what you run, what it costs, and which gaps matter most for your industry.",
  },
  {
    id: "low-confidence",
    serviceId: "system-health-assessment",
    when: { kind: "confidenceBelow", percent: 60 },
    priority: "near-term",
    reason:
      "Many answers were \"not sure\". That is itself a finding: the organization cannot currently see its own environment. A system health assessment builds that visibility.",
  },
];

export const cybersecurityAssessment: AssessmentDefinition = {
  id: "cybersecurity",
  version: "1.0.0",
  name: "Cybersecurity & Risk Management Assessment",
  shortName: "Cybersecurity",
  description:
    "A structured review of eleven security domains — from governance and identity through backups, monitoring and budget — that produces a preliminary maturity score, the concerns worth reviewing first, and related YMBS services.",
  sections: cyberSections,
  questions: [...cyberQuestionsAE, ...cyberQuestionsFK],
  rules: cyberRules,
  disclaimer:
    "This is a preliminary, self-reported assessment. It is not a security audit, penetration test, compliance certification, or legal opinion, and it does not determine whether you meet any regulation, framework, or insurance requirement. Findings reflect the answers provided and should be verified before investment decisions are made.",
};
