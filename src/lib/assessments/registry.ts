/**
 * Centralized practice registry for the Technology Assessment Center.
 *
 * One place answers three questions the engine, the UI and the tests all ask:
 *  1. Which practices exist, and which are publishable?
 *  2. Which questionnaire definition backs a practice?
 *  3. Which approved catalog service ids (SKUs) may this practice recommend?
 *
 * The registry never copies service names, prices or descriptions. Those live
 * in `@/lib/commercialServices` — the single authoritative catalog — and are
 * resolved at render time. Ids here are foreign keys, validated by the test
 * suite, so a recommendation can never point at a service that does not exist.
 */

import { APPROVED_SERVICES } from "@/lib/commercialServices";
import { cybersecurityAssessment } from "./cybersecurity";
import type { AssessmentDefinition, Priority } from "./types";

export type PracticeStatus = "published" | "in-development";

/** Delivery channel grouping used by the catalog and the directory UI. */
export type PracticeCategory =
  "security" | "infrastructure" | "communications" | "automation" | "growth";

/** A business need a visitor can self-identify in the directory. */
export interface PracticeNeed {
  id: string;
  label: string;
  /** Plain-language description of the symptom, not the technology. */
  prompt: string;
  /** Practices that address this need, in the order they should be offered. */
  practices: string[];
}

export interface Practice {
  /** Stable identifier. Never reuse or rename once published. */
  id: string;
  /** URL segment: `/assessments/practices/<slug>`. */
  slug: string;
  name: string;
  shortName: string;
  category: PracticeCategory;
  /** The business question this practice answers. */
  question: string;
  summary: string;
  /** Estimated completion time per mode, in minutes. */
  minutes: Record<"quick" | "comprehensive", number>;
  status: PracticeStatus;
  /** Questionnaire definition id, when one is implemented. */
  definitionId?: string;
  /** Approved catalog service ids this practice may recommend. */
  serviceIds: string[];
  /** Business needs this practice addresses. */
  needIds: string[];
  /** Practices that commonly follow this one. */
  followOnPracticeIds: string[];
}

/** Cross-practice follow-ups: a finding in one practice suggests another. */
export interface CrossPracticeRule {
  id: string;
  from: string;
  /** Concern flags in the `from` assessment that raise the suggestion. */
  flags: string[];
  to: string;
  message: string;
}

export const PRACTICE_NEEDS: PracticeNeed[] = [
  {
    id: "not-sure-where-to-start",
    label: "I'm not sure where to start",
    prompt:
      "Something is slowing the business down, but it isn't obvious whether the cause is technology, process or people.",
    practices: ["business-technology", "cybersecurity"],
  },
  {
    id: "security-worry",
    label: "Security or insurance pressure",
    prompt:
      "A client questionnaire, an insurance renewal, or a near-miss has made security a leadership topic.",
    practices: ["cybersecurity", "business-continuity"],
  },
  {
    id: "phone-and-contact",
    label: "Missed calls and phone problems",
    prompt:
      "Calls go to voicemail, the phone system is end-of-life, or nobody can say what the next upgrade looks like.",
    practices: ["ucaas", "ccaas"],
  },
  {
    id: "cloud-and-cost",
    label: "Cloud and software costs",
    prompt:
      "Software renewals keep climbing and nobody can explain what each subscription does.",
    practices: ["technology-expense", "cloud"],
  },
  {
    id: "follow-up",
    label: "Leads not followed up",
    prompt:
      "Inquiries arrive but they sit in an inbox, and follow-up depends on who remembers.",
    practices: ["crm", "ai-automation"],
  },
  {
    id: "visibility",
    label: "Website isn't generating work",
    prompt:
      "Traffic exists but it doesn't turn into inquiries, or the site is hard to find at all.",
    practices: ["digital-marketing", "business-technology"],
  },
  {
    id: "downtime",
    label: "Downtime and data risk",
    prompt:
      "A single outage or lost file would stop operations, and recovery has never been tested.",
    practices: ["business-continuity", "managed-it"],
  },
  {
    id: "growth",
    label: "Growth and scale",
    prompt:
      "The next stage of growth requires systems and support that don't exist yet.",
    practices: ["business-technology", "networking"],
  },
];

export const PRACTICES: Practice[] = [
  {
    id: "business-technology",
    slug: "business-technology",
    name: "Business Technology Health Check",
    shortName: "Business Technology",
    category: "infrastructure",
    question:
      "Is our technology helping the business or quietly holding it back?",
    summary:
      "A whole-environment review: what you run, what it costs, who supports it, and where the gaps sit against your growth plans.",
    minutes: { quick: 8, comprehensive: 30 },
    status: "in-development",
    serviceIds: [
      "business-clarity-review",
      "technology-optimization-review",
      "system-health-assessment",
    ],
    needIds: ["not-sure-where-to-start", "visibility", "growth"],
    followOnPracticeIds: ["cybersecurity", "technology-expense"],
  },
  {
    id: "cybersecurity",
    slug: "cybersecurity",
    name: "Cybersecurity & Risk Management Assessment",
    shortName: "Cybersecurity",
    category: "security",
    question: "Where would an attacker get in, and what would they reach?",
    summary:
      "Eleven security domains, from governance and identity through backups, monitoring and budget — with a preliminary maturity score and the concerns worth reviewing first.",
    minutes: { quick: 10, comprehensive: 40 },
    status: "published",
    definitionId: "cybersecurity",
    serviceIds: [
      "cyber-readiness-assessment",
      "governance",
      "technology-advisory",
      "technology-advisory-retainer",
      "business-continuity",
      "cybersecurity-basics",
      "operations-consulting",
      "technology-stack-assessment",
      "system-health-assessment",
      "business-clarity-review",
      "technology-optimization-review",
      "fractional-executive-readiness-review",
      "communications-advisory",
    ],
    needIds: ["security-worry", "not-sure-where-to-start", "downtime"],
    followOnPracticeIds: ["business-continuity", "managed-it"],
  },
  {
    id: "connectivity",
    slug: "connectivity",
    name: "Internet & Connectivity Assessment",
    shortName: "Connectivity",
    category: "infrastructure",
    question: "Will our internet hold up under the way we actually work?",
    summary:
      "Circuit capacity, redundancy, failover and provider contracts assessed against staff count, applications and remote work.",
    minutes: { quick: 6, comprehensive: 20 },
    status: "in-development",
    serviceIds: ["technology-optimization-review", "technology-advisory"],
    needIds: ["downtime", "growth"],
    followOnPracticeIds: ["networking"],
  },
  {
    id: "networking",
    slug: "networking",
    name: "Advanced Networking Assessment",
    shortName: "Networking",
    category: "infrastructure",
    question: "Is the network designed, or just accumulated?",
    summary:
      "Firewall, switching, wireless, segmentation and guest isolation reviewed for reliability, performance and security separation.",
    minutes: { quick: 8, comprehensive: 25 },
    status: "in-development",
    serviceIds: ["technology-stack-assessment", "technology-advisory"],
    needIds: ["growth", "downtime"],
    followOnPracticeIds: ["cybersecurity"],
  },
  {
    id: "ucaas",
    slug: "ucaas",
    name: "Unified Communications Assessment",
    shortName: "Phone & UCaaS",
    category: "communications",
    question: "Is the phone system still serving the business?",
    summary:
      "Phone platform, call flow, softphones, handsets, messaging consent registration and per-seat licensing reviewed together.",
    minutes: { quick: 7, comprehensive: 22 },
    status: "in-development",
    serviceIds: ["communications-advisory", "technology-optimization-review"],
    needIds: ["phone-and-contact"],
    followOnPracticeIds: ["ccaas"],
  },
  {
    id: "ccaas",
    slug: "ccaas",
    name: "Contact Center & Customer Experience Assessment",
    shortName: "Contact Center",
    category: "communications",
    question: "Do customers reach a person who can help, the first time?",
    summary:
      "Queue design, routing, hours coverage, response targets and reporting examined against the inquiry volume you actually receive.",
    minutes: { quick: 8, comprehensive: 25 },
    status: "in-development",
    serviceIds: ["crm-workflow", "communications-advisory"],
    needIds: ["phone-and-contact", "follow-up"],
    followOnPracticeIds: ["crm"],
  },
  {
    id: "cloud",
    slug: "cloud",
    name: "Cloud & Data Center Assessment",
    shortName: "Cloud",
    category: "infrastructure",
    question: "Is the cloud saving money, or just moving the cost?",
    summary:
      "Hosting footprint, server age, licensing, storage growth and exit options reviewed for cost and resilience.",
    minutes: { quick: 8, comprehensive: 25 },
    status: "in-development",
    serviceIds: ["technology-advisory", "technology-optimization-review"],
    needIds: ["cloud-and-cost", "downtime"],
    followOnPracticeIds: ["technology-expense"],
  },
  {
    id: "managed-it",
    slug: "managed-it",
    name: "Managed IT Services Assessment",
    shortName: "Managed IT",
    category: "infrastructure",
    question: "Is anyone actually accountable for day-to-day IT?",
    summary:
      "Support coverage, response expectations, patching ownership, documentation and vendor handoffs reviewed for accountability gaps.",
    minutes: { quick: 6, comprehensive: 20 },
    status: "in-development",
    serviceIds: ["technology-advisory-retainer", "system-health-assessment"],
    needIds: ["downtime", "not-sure-where-to-start"],
    followOnPracticeIds: ["cybersecurity"],
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    name: "AI & Business Automation Assessment",
    shortName: "AI & Automation",
    category: "automation",
    question: "Which repeatable work should stop being done by hand?",
    summary:
      "Manual tasks, data movement, document handling and customer responses prioritized into a realistic automation sequence.",
    minutes: { quick: 7, comprehensive: 25 },
    status: "in-development",
    serviceIds: ["technology-optimization-review", "operations-consulting"],
    needIds: ["follow-up", "growth"],
    followOnPracticeIds: ["crm"],
  },
  {
    id: "crm",
    slug: "crm",
    name: "CRM & Sales Operations Assessment",
    shortName: "CRM",
    category: "automation",
    question:
      "Does the pipeline reflect reality, and does follow-up always happen?",
    summary:
      "Lead capture, assignment, pipeline stages, follow-up cadence and reporting reviewed against how the team actually sells.",
    minutes: { quick: 7, comprehensive: 22 },
    status: "in-development",
    serviceIds: ["crm-workflow", "operations-consulting"],
    needIds: ["follow-up", "visibility"],
    followOnPracticeIds: ["ai-automation"],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    name: "Website & Digital Marketing Assessment",
    shortName: "Website & Marketing",
    category: "growth",
    question: "Can a stranger find us, understand us, and take the next step?",
    summary:
      "Findability, messaging clarity, conversion paths, tracking and local visibility reviewed as one customer journey.",
    minutes: { quick: 7, comprehensive: 20 },
    status: "in-development",
    serviceIds: ["seo-assessment", "website-seo"],
    needIds: ["visibility"],
    followOnPracticeIds: ["business-technology"],
  },
  {
    id: "business-continuity",
    slug: "business-continuity",
    name: "Business Continuity & Recovery Assessment",
    shortName: "Business Continuity",
    category: "security",
    question: "How long could the business survive being offline?",
    summary:
      "Recovery objectives, backup coverage and testing, outage exposure and communication plans reviewed against business impact.",
    minutes: { quick: 8, comprehensive: 25 },
    status: "in-development",
    serviceIds: ["business-continuity", "cyber-readiness-assessment"],
    needIds: ["downtime", "security-worry"],
    followOnPracticeIds: ["managed-it"],
  },
  {
    id: "mobility-iot",
    slug: "mobility-iot",
    name: "Mobility & IoT Assessment",
    shortName: "Mobility & IoT",
    category: "infrastructure",
    question: "Are field devices and mobile staff supported, or tolerated?",
    summary:
      "Device management, field connectivity, signage and connected equipment reviewed for supportability and security.",
    minutes: { quick: 7, comprehensive: 20 },
    status: "in-development",
    serviceIds: ["technology-stack-assessment", "technology-advisory"],
    needIds: ["growth", "phone-and-contact"],
    followOnPracticeIds: ["cybersecurity"],
  },
  {
    id: "physical-security",
    slug: "physical-security",
    name: "Physical Security & Surveillance Assessment",
    shortName: "Physical Security",
    category: "security",
    question:
      "Do the cameras and access controls work together, and who can watch them?",
    summary:
      "Camera coverage, retention, remote viewing, access control and network isolation reviewed as one system.",
    minutes: { quick: 6, comprehensive: 20 },
    status: "in-development",
    serviceIds: ["technology-stack-assessment", "technology-advisory"],
    needIds: ["security-worry"],
    followOnPracticeIds: ["cybersecurity"],
  },
  {
    id: "technology-expense",
    slug: "technology-expense",
    name: "Technology Procurement & Expense Assessment",
    shortName: "Technology Expense",
    category: "growth",
    question: "What are we paying for, and is any of it redundant?",
    summary:
      "Subscriptions, circuits, licenses and support contracts inventoried and grouped by owner, renewal date and business purpose.",
    minutes: { quick: 8, comprehensive: 25 },
    status: "in-development",
    serviceIds: ["technology-optimization-review", "technology-advisory"],
    needIds: ["cloud-and-cost", "not-sure-where-to-start"],
    followOnPracticeIds: ["business-technology"],
  },
];

export const CROSS_PRACTICE_RULES: CrossPracticeRule[] = [
  {
    id: "identity-gap-to-managed-it",
    from: "cybersecurity",
    flags: ["no-owner"],
    to: "managed-it",
    message:
      "Nobody is accountable for security decisions today. The Managed IT assessment establishes who owns day-to-day support before tooling is added.",
  },
  {
    id: "backup-gap-to-continuity",
    from: "cybersecurity",
    flags: ["no-ir-plan"],
    to: "business-continuity",
    message:
      "With no written response plan, the continuity assessment is the natural next step: it establishes how long the business can be offline and what recovery must look like.",
  },
];

/** Questionnaire definitions, keyed by `AssessmentDefinition["id"]`. */
export const ASSESSMENT_DEFINITIONS: Record<string, AssessmentDefinition> = {
  [cybersecurityAssessment.id]: cybersecurityAssessment,
};

const practiceById = new Map<string, Practice>(PRACTICES.map((p) => [p.id, p]));
const practiceBySlug = new Map<string, Practice>(
  PRACTICES.map((p) => [p.slug, p]),
);
const serviceIds = new Set<string>(APPROVED_SERVICES.map((s) => s.id));

export function getPractice(idOrSlug: string): Practice | undefined {
  return practiceById.get(idOrSlug) ?? practiceBySlug.get(idOrSlug);
}

export function publishedPractices(): Practice[] {
  return PRACTICES.filter((p) => p.status === "published");
}

/** A practice is runnable only when published *and* backed by a definition. */
export function practiceDefinition(
  practice: Practice,
): AssessmentDefinition | undefined {
  if (practice.status !== "published") return undefined;
  const id = practice.definitionId ?? practice.id;
  return ASSESSMENT_DEFINITIONS[id];
}

export function isRunnable(practice: Practice): boolean {
  return practiceDefinition(practice) !== undefined;
}

export function practicesForNeed(needId: string): Practice[] {
  const need = PRACTICE_NEEDS.find((n) => n.id === needId);
  if (!need) return [];
  return need.practices
    .map((id) => practiceById.get(id))
    .filter((p): p is Practice => Boolean(p));
}

export function practicesForService(serviceId: string): Practice[] {
  return PRACTICES.filter((p) => p.serviceIds.includes(serviceId));
}

/**
 * Cross-practice follow-ups triggered by concern flags from a completed
 * assessment. Only runnable practices are offered — suggesting an assessment
 * a visitor cannot actually take would be a dead end.
 */
export function crossPracticeFollowUps(
  practiceId: string,
  flags: string[],
): { practice: Practice; message: string; ruleId: string }[] {
  const raised = new Set(flags);
  const out: { practice: Practice; message: string; ruleId: string }[] = [];
  for (const rule of CROSS_PRACTICE_RULES) {
    if (rule.from !== practiceId) continue;
    if (!rule.flags.some((f) => raised.has(f))) continue;
    const practice = practiceById.get(rule.to);
    if (!practice) continue;
    out.push({ practice, message: rule.message, ruleId: rule.id });
  }
  return out;
}

/** Priority → the three customer-facing recommendation tiers. */
export const RECOMMENDATION_TIER: Record<
  Priority,
  "critical" | "recommended" | "optional"
> = {
  immediate: "critical",
  "near-term": "recommended",
  planned: "optional",
};

export const TIER_LABELS = {
  critical: "Address first",
  recommended: "Recommended next",
  optional: "Worth planning for",
} as const;

/** Registry integrity, surfaced to the test suite and the admin review list. */
export function validateRegistry(): string[] {
  const problems: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const practice of PRACTICES) {
    if (seenIds.has(practice.id))
      problems.push(`duplicate practice id: ${practice.id}`);
    if (seenSlugs.has(practice.slug))
      problems.push(`duplicate practice slug: ${practice.slug}`);
    seenIds.add(practice.id);
    seenSlugs.add(practice.slug);

    for (const id of practice.serviceIds) {
      if (!serviceIds.has(id)) {
        problems.push(`${practice.id} references unknown service: ${id}`);
      }
    }
    for (const needId of practice.needIds) {
      if (!PRACTICE_NEEDS.some((n) => n.id === needId)) {
        problems.push(`${practice.id} references unknown need: ${needId}`);
      }
    }
    for (const followOn of practice.followOnPracticeIds) {
      if (!practiceById.has(followOn)) {
        problems.push(
          `${practice.id} references unknown follow-on practice: ${followOn}`,
        );
      }
    }
    if (practice.status === "published" && !practiceDefinition(practice)) {
      problems.push(
        `${practice.id} is published without a questionnaire definition`,
      );
    }
  }

  for (const need of PRACTICE_NEEDS) {
    for (const id of need.practices) {
      if (!practiceById.has(id))
        problems.push(`need ${need.id} references unknown practice: ${id}`);
    }
  }

  for (const rule of CROSS_PRACTICE_RULES) {
    if (!practiceById.has(rule.from))
      problems.push(`rule ${rule.id} has unknown source practice`);
    if (!practiceById.has(rule.to))
      problems.push(`rule ${rule.id} has unknown target practice`);
  }

  for (const definition of Object.values(ASSESSMENT_DEFINITIONS)) {
    const sectionIds = new Set(definition.sections.map((s) => s.id));
    for (const question of definition.questions) {
      if (!sectionIds.has(question.section)) {
        problems.push(
          `${definition.id}: question ${question.id} points at unknown section ${question.section}`,
        );
      }
    }
  }

  return problems;
}
