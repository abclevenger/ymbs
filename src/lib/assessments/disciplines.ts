/**
 * Discipline model + diagnostic recommendation engine for `/assessments`.
 *
 * Two jobs, both data-only so the page stays presentation:
 *
 *  1. Describe the four YMBS disciplines and what a visitor can actually do in
 *     each one — a live self-serve assessment, a guided consultation, or
 *     nothing yet. `kind` is the contract: only `live` offerings may render a
 *     link, so an unfinished questionnaire can never be presented as available.
 *
 *  2. Turn a multi-select set of business problems into a deterministic
 *     recommendation. No scoring, no randomness, no network: the same selection
 *     always produces the same answer, which is what the tests assert.
 *
 * Registry practice ids are foreign keys into `./registry`; approved catalog
 * service ids are foreign keys into `@/lib/commercialServices`. Nothing here
 * copies a service name, price or description — those are resolved at render
 * time from the single authoritative catalog.
 */

import { APPROVED_SERVICES } from "@/lib/commercialServices";
import { getPractice } from "./registry";

export type DisciplineId =
  "operations" | "technology" | "communications" | "leadership";

export type OfferingKind = "live" | "consultation" | "in-development";

export interface DisciplineOffering {
  id: string;
  name: string;
  description: string;
  kind: OfferingKind;
  /** Present only for `live` and `consultation` offerings. */
  href?: string;
  cta: string;
  /** Registry practice ids this offering draws on. */
  practiceIds: string[];
  /** Approved catalog service ids, surfaced as related-service labels. */
  serviceIds: string[];
  /** Completion estimate, only where a live tool exists. */
  minutes?: number;
}

export interface Discipline {
  id: DisciplineId;
  name: string;
  /** The business question this discipline answers. */
  question: string;
  blurb: string;
  icon: "Settings" | "Cpu" | "Megaphone" | "Users";
  /** Advisor who leads this discipline, where one is publicly named. */
  lead: string;
  offerings: DisciplineOffering[];
}

export const DISCIPLINES: Discipline[] = [
  {
    id: "operations",
    name: "Operations",
    question: "Can the business run without the owner in the room?",
    blurb:
      "Process, documentation, governance and accountability — the systems that decide whether growth is repeatable or just busier.",
    icon: "Settings",
    lead: "Thania Clevenger",
    offerings: [
      {
        id: "operations-consultation",
        name: "Operational Readiness Consultation",
        description:
          "A guided review of workflows, documentation gaps and governance readiness, with the advisor who leads operations.",
        kind: "consultation",
        href: "/contact",
        cta: "Talk About Operations",
        practiceIds: ["ai-automation", "crm"],
        serviceIds: ["operations-consulting", "executive-readiness-review"],
      },
      {
        id: "operations-readiness-assessment",
        name: "Operational Readiness Assessment",
        description:
          "A self-serve diagnostic of process ownership, documentation and decision rights.",
        kind: "in-development",
        cta: "In development",
        practiceIds: [],
        serviceIds: [],
      },
    ],
  },
  {
    id: "technology",
    name: "Technology",
    question: "Is technology helping the business, or quietly holding it back?",
    blurb:
      "Stack, security, systems and spend — assessed against how the business actually works, not against a vendor's roadmap.",
    icon: "Cpu",
    lead: "Ashley Clevenger",
    offerings: [
      {
        id: "technology-assessment",
        name: "Technology Assessment",
        description:
          "Evaluates your stack, integrations, vendor strategy and where technology creates friction instead of value.",
        kind: "live",
        href: "/assessments/technology",
        cta: "Take the Assessment",
        practiceIds: ["business-technology", "technology-expense"],
        serviceIds: ["technology-stack-assessment", "technology-advisory"],
        minutes: 8,
      },
      {
        id: "cyber-readiness",
        name: "Cybersecurity Readiness",
        description:
          "Eleven security domains — governance, identity, endpoints, backups, monitoring and budget — with a preliminary maturity score.",
        kind: "live",
        href: "/assessments/cyber-readiness",
        cta: "Take the Assessment",
        practiceIds: ["cybersecurity", "business-continuity"],
        serviceIds: ["cyber-readiness-assessment", "technology-advisory"],
        minutes: 10,
      },
      {
        id: "system-health",
        name: "System Health Check",
        description:
          "A short check on whether core systems are healthy, redundant and documented.",
        kind: "live",
        href: "/assessments/system-health",
        cta: "Take the Check",
        practiceIds: ["managed-it", "business-continuity"],
        serviceIds: ["system-health-assessment"],
        minutes: 6,
      },
    ],
  },
  {
    id: "communications",
    name: "Communications",
    question:
      "Can a stranger find you, understand you, and take the next step?",
    blurb:
      "Messaging, visibility and reputation — strategic communications readiness rather than marketing tactics.",
    icon: "Megaphone",
    lead: "Michelle Griffith",
    offerings: [
      {
        id: "seo-visibility",
        name: "SEO / Visibility Assessment",
        description:
          "Shows how findable you are online and where visibility leaks across search, content and site structure.",
        kind: "live",
        href: "/assessments/seo",
        cta: "Take the Assessment",
        practiceIds: ["digital-marketing"],
        serviceIds: ["seo-assessment", "website-seo"],
        minutes: 7,
      },
      {
        id: "communications-consultation",
        name: "Communications & Reputation Consultation",
        description:
          "A guided review of messaging consistency, stakeholder communication and reputation readiness.",
        kind: "consultation",
        href: "/contact",
        cta: "Strengthen Your Communications",
        practiceIds: ["ucaas", "ccaas"],
        serviceIds: ["communications-advisory"],
      },
      {
        id: "communications-readiness-assessment",
        name: "Communications & Reputation Readiness",
        description:
          "A self-serve diagnostic of messaging consistency, stakeholder coverage and reputation exposure.",
        kind: "in-development",
        cta: "In development",
        practiceIds: [],
        serviceIds: [],
      },
    ],
  },
  {
    id: "leadership",
    name: "Leadership",
    question: "Are decisions made, owned and finished?",
    blurb:
      "Alignment, decision rights and execution cadence — where strategy either becomes work or stays a document.",
    icon: "Users",
    lead: "Nestor Ortiz",
    offerings: [
      {
        id: "leadership-consultation",
        name: "Leadership Alignment Consultation",
        description:
          "A guided review of decision rights, team alignment and execution cadence with the advisor who leads leadership work.",
        kind: "consultation",
        href: "/contact",
        cta: "Align Your Leadership",
        // No `leadership` practice is registered yet — the Leadership
        // Alignment Assessment is still in development — so this routes to
        // the advisor rather than to a diagnostic.
        practiceIds: [],
        serviceIds: ["leadership-advisory", "executive-readiness-review"],
      },
      {
        id: "leadership-alignment-assessment",
        name: "Leadership Alignment Assessment",
        description:
          "A self-serve diagnostic of decision rights, accountability and execution rhythm.",
        kind: "in-development",
        cta: "In development",
        practiceIds: [],
        serviceIds: [],
      },
    ],
  },
];

export const SCALE_FLAGSHIP = {
  id: "scale",
  name: "SCALE™ Organizational Readiness Assessment",
  href: "/scale/assessment",
  cta: "Take the SCALE™ Assessment",
  minutes: 10,
  summary:
    "Five pillars — Structure, Culture, Alignment, Liability & Governance, Execution — scored across the whole organization, with the priorities worth attention first.",
} as const;

/* -------------------------------------------------------------------------- */
/* Diagnostic engine                                                          */
/* -------------------------------------------------------------------------- */

export interface DiagnosticProblem {
  id: string;
  /** Plain language, written the way an owner would say it. */
  label: string;
  /** Disciplines this symptom usually implicates. */
  disciplines: DisciplineId[];
  /** Registry practice ids that address it. */
  practiceIds: string[];
  /** Live self-serve assessment that addresses it, when one exists. */
  assessmentHref?: string;
  assessmentName?: string;
  /** True when the cause is genuinely unclear from the symptom alone. */
  ambiguous?: boolean;
}

export const DIAGNOSTIC_PROBLEMS: DiagnosticProblem[] = [
  {
    id: "not-sure",
    label: "Something is slowing us down and I can't tell what",
    disciplines: ["operations", "technology", "leadership"],
    practiceIds: ["business-technology", "cybersecurity"],
    ambiguous: true,
  },
  {
    id: "workflows",
    label: "Workflows live in people's heads",
    disciplines: ["operations"],
    practiceIds: ["ai-automation", "crm"],
  },
  {
    id: "follow-up",
    label: "Leads arrive but follow-up depends on who remembers",
    disciplines: ["operations", "technology"],
    practiceIds: ["crm", "ai-automation"],
  },
  {
    id: "tools",
    label: "Our tools don't talk to each other",
    disciplines: ["technology"],
    practiceIds: ["business-technology"],
    assessmentHref: "/assessments/technology",
    assessmentName: "Technology Assessment",
  },
  {
    id: "security",
    label: "We're not sure our security is adequate",
    disciplines: ["technology"],
    practiceIds: ["cybersecurity", "business-continuity"],
    assessmentHref: "/assessments/cyber-readiness",
    assessmentName: "Cybersecurity Readiness",
  },
  {
    id: "downtime",
    label: "One outage or lost file would stop us",
    disciplines: ["technology", "operations"],
    practiceIds: ["business-continuity", "managed-it"],
    assessmentHref: "/assessments/system-health",
    assessmentName: "System Health Check",
  },
  {
    id: "cost",
    label: "Software and circuit costs keep climbing",
    disciplines: ["technology", "operations"],
    practiceIds: ["technology-expense", "cloud"],
  },
  {
    id: "visibility",
    label: "We're hard to find online",
    disciplines: ["communications"],
    practiceIds: ["digital-marketing"],
    assessmentHref: "/assessments/seo",
    assessmentName: "SEO / Visibility Assessment",
  },
  {
    id: "messaging",
    label: "Our messaging is inconsistent or risky",
    disciplines: ["communications", "leadership"],
    practiceIds: ["digital-marketing", "ccaas"],
  },
  {
    id: "decisions",
    label: "Leadership can't make decisions stick",
    disciplines: ["leadership"],
    // Leadership has no registered practice yet; this escalates to SCALE™,
    // which reads decision rights across all five pillars.
    practiceIds: [],
  },
  {
    id: "growth",
    label: "Growth is exposing cracks",
    disciplines: ["operations", "technology", "leadership"],
    practiceIds: ["business-technology", "networking"],
    ambiguous: true,
  },
];

export interface Recommendation {
  kind: "scale" | "assessment" | "consultation";
  name: string;
  href: string;
  cta: string;
  reason: string;
}

export interface Diagnosis {
  /** Problems in canonical order, not click order. */
  problems: DiagnosticProblem[];
  disciplines: Discipline[];
  primary: Recommendation | null;
  secondary: Recommendation[];
  /** One sentence explaining how the recommendation was reached. */
  rationale: string;
  scaleRecommended: boolean;
}

const CONSULTATION: Recommendation = {
  kind: "consultation",
  name: "Get Clarity",
  href: "/contact",
  cta: "Get Clarity",
  reason:
    "A 30-minute conversation is the fastest way to name the problem before choosing a tool.",
};

const SCALE_RECOMMENDATION: Recommendation = {
  kind: "scale",
  name: SCALE_FLAGSHIP.name,
  href: SCALE_FLAGSHIP.href,
  cta: SCALE_FLAGSHIP.cta,
  reason:
    "The symptoms cross more than one discipline, so the cause is more likely structural than departmental. SCALE™ looks across all five pillars at once.",
};

function disciplineById(id: DisciplineId): Discipline | undefined {
  return DISCIPLINES.find((d) => d.id === id);
}

/**
 * Deterministic diagnosis for a multi-select set of problems.
 *
 * Rules, in order:
 *  1. Nothing selected → no recommendation (the UI shows the prompt).
 *  2. Three or more disciplines implicated, or any ambiguous symptom → SCALE™.
 *  3. Otherwise the first live assessment among the selected symptoms.
 *  4. Otherwise a consultation.
 */
export function diagnose(selectedIds: string[]): Diagnosis {
  const selected = new Set(selectedIds);
  const problems = DIAGNOSTIC_PROBLEMS.filter((p) => selected.has(p.id));

  if (problems.length === 0) {
    return {
      problems: [],
      disciplines: [],
      primary: null,
      secondary: [],
      rationale:
        "Select the symptoms that sound familiar to see a recommended starting point.",
      scaleRecommended: false,
    };
  }

  const disciplineIds = Array.from(
    new Set(problems.flatMap((p) => p.disciplines)),
  );
  const disciplines = disciplineIds
    .map(disciplineById)
    .filter((d): d is Discipline => Boolean(d));

  const ambiguous = problems.some((p) => p.ambiguous);
  const scaleRecommended = ambiguous || disciplineIds.length >= 3;

  const secondary: Recommendation[] = [];
  const pushSecondary = (rec: Recommendation) => {
    if (secondary.some((s) => s.href === rec.href)) return;
    if (secondary.length >= 3) return;
    secondary.push(rec);
  };

  if (scaleRecommended) {
    for (const problem of problems) {
      if (!problem.assessmentHref || !problem.assessmentName) continue;
      pushSecondary({
        kind: "assessment",
        name: problem.assessmentName,
        href: problem.assessmentHref,
        cta: "Take the Assessment",
        reason: `Also worth a look: ${problem.label.toLowerCase()}.`,
      });
    }
    pushSecondary(CONSULTATION);
    return {
      problems,
      disciplines,
      primary: SCALE_RECOMMENDATION,
      secondary,
      rationale:
        disciplineIds.length >= 3
          ? `Your answers touch ${disciplineIds.length} disciplines, which usually points at structure rather than a single department.`
          : "One of your answers describes a symptom whose cause isn't clear yet, so a whole-organization read comes first.",
      scaleRecommended,
    };
  }

  const firstAssessment = problems.find((p) => p.assessmentHref);
  const primary: Recommendation = firstAssessment
    ? {
        kind: "assessment",
        name: firstAssessment.assessmentName ?? "Assessment",
        href: firstAssessment.assessmentHref as string,
        cta: "Take the Assessment",
        reason: `It is built for exactly this: ${firstAssessment.label.toLowerCase()}.`,
      }
    : {
        ...CONSULTATION,
        reason: `No self-serve tool covers this yet, so the next step is a conversation about ${problems[0].label.toLowerCase()}.`,
      };

  for (const problem of problems) {
    if (!problem.assessmentHref || problem.assessmentHref === primary.href)
      continue;
    pushSecondary({
      kind: "assessment",
      name: problem.assessmentName ?? "Assessment",
      href: problem.assessmentHref,
      cta: "Take the Assessment",
      reason: `Also worth a look: ${problem.label.toLowerCase()}.`,
    });
  }
  if (primary.kind !== "consultation") pushSecondary(CONSULTATION);

  return {
    problems,
    disciplines,
    primary,
    secondary,
    rationale:
      disciplineIds.length === 1
        ? `Everything you selected sits in ${disciplines[0]?.name ?? "one discipline"}, so a focused assessment is the right first step.`
        : "Your answers sit in two disciplines, so start with the most specific tool and widen only if it doesn't explain enough.",
    scaleRecommended,
  };
}

/** Registry practices referenced by a set of problems, resolved and deduped. */
export function practicesForProblems(problemIds: string[]) {
  const selected = new Set(problemIds);
  const ids = new Set(
    DIAGNOSTIC_PROBLEMS.filter((p) => selected.has(p.id)).flatMap(
      (p) => p.practiceIds,
    ),
  );
  return Array.from(ids)
    .map((id) => getPractice(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
}

/** Approved catalog services referenced by a set of problems. */
export function servicesForProblems(problemIds: string[]) {
  const selected = new Set(problemIds);
  const practiceIds = new Set(
    DIAGNOSTIC_PROBLEMS.filter((p) => selected.has(p.id)).flatMap(
      (p) => p.practiceIds,
    ),
  );
  const serviceIds = new Set<string>();
  for (const discipline of DISCIPLINES) {
    for (const offering of discipline.offerings) {
      if (!offering.practiceIds.some((id) => practiceIds.has(id))) continue;
      for (const id of offering.serviceIds) serviceIds.add(id);
    }
  }
  return APPROVED_SERVICES.filter((s) => serviceIds.has(s.id));
}

/** Integrity check surfaced to the test suite. */
export function validateDisciplines(): string[] {
  const problems: string[] = [];
  const serviceIds = new Set(APPROVED_SERVICES.map((s) => s.id));
  const seen = new Set<string>();

  for (const discipline of DISCIPLINES) {
    if (seen.has(discipline.id))
      problems.push(`duplicate discipline id: ${discipline.id}`);
    seen.add(discipline.id);

    for (const offering of discipline.offerings) {
      if (offering.kind !== "in-development" && !offering.href) {
        problems.push(`${offering.id} is ${offering.kind} but has no href`);
      }
      if (offering.kind === "in-development" && offering.href) {
        problems.push(`${offering.id} is in development but exposes an href`);
      }
      for (const id of offering.serviceIds) {
        if (!serviceIds.has(id))
          problems.push(`${offering.id} references unknown service: ${id}`);
      }
      for (const id of offering.practiceIds) {
        if (!getPractice(id))
          problems.push(`${offering.id} references unknown practice: ${id}`);
      }
    }
  }

  for (const problem of DIAGNOSTIC_PROBLEMS) {
    for (const id of problem.practiceIds) {
      if (!getPractice(id))
        problems.push(`${problem.id} references unknown practice: ${id}`);
    }
    if (problem.disciplines.length === 0)
      problems.push(`${problem.id} has no discipline`);
  }

  return problems;
}
