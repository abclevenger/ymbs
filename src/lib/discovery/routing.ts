/**
 * Discovery → advisor routing.
 *
 * One deterministic mapping from a visitor's selected needs to (a) the executive
 * who should lead the first conversation and (b) the approved services worth
 * discussing. Names come from the canonical advisory registry
 * (`src/lib/scaleRouting.ts`), never hard-coded in UI, and services come from
 * `COMMERCIAL_SERVICES` filtered to `approvalStatus === "approved"` so an
 * unapproved offering can never surface as a recommendation.
 */

import {
  executives,
  type Executive,
  type ExecutiveId,
} from "@/lib/scaleRouting";
import {
  COMMERCIAL_SERVICES,
  type CommercialService,
} from "@/lib/commercialServices";
import { UNSURE_NEED_ID } from "@/components/contact/needsOptions";

export type DisciplineId =
  "operations" | "technology" | "communications" | "leadership";

/** Discipline → the executive who owns that discipline. */
const disciplineOwner: Record<DisciplineId, ExecutiveId> = {
  operations: "thania",
  technology: "ashley",
  communications: "michelle",
  leadership: "nestor",
};

/** Need id → discipline. Secondary interests inherit their parent discipline. */
const needDiscipline: Record<string, DisciplineId> = {
  operations: "operations",
  technology: "technology",
  communications: "communications",
  leadership: "leadership",
  "strategic-messaging": "communications",
  website: "technology",
  seo: "technology",
  cybersecurity: "technology",
  "crm-automation": "technology",
  "ai-automation": "technology",
};

/**
 * Need id → approved service ids worth discussing, in priority order.
 * Every id here must exist in `COMMERCIAL_SERVICES`; `routing.test.ts` enforces it.
 */
const needServices: Record<string, string[]> = {
  operations: ["fractional-coo", "operations-consulting"],
  technology: ["technology-advisory", "technology-stack-assessment"],
  communications: [
    "communications-advisory",
    "communications-advisory-retainer",
  ],
  leadership: ["integrated-executive-advisory", "leadership-advisory"],
  "strategic-messaging": ["communications-advisory"],
  website: ["website-seo"],
  seo: ["seo-assessment"],
  cybersecurity: ["cyber-readiness-assessment"],
  "crm-automation": ["crm-workflow"],
  "ai-automation": ["technology-advisory", "technology-optimization-review"],
};

const approvedById = new Map<string, CommercialService>(
  COMMERCIAL_SERVICES.filter((s) => s.approvalStatus === "approved").map(
    (s) => [s.id, s],
  ),
);

export interface AdvisorRouting {
  /** Executive to lead the first conversation, or null when nothing is selected. */
  primary: Executive | null;
  /** Other executives whose discipline was also selected. */
  secondary: Executive[];
  /** Plain-language reason for the recommendation. */
  reason: string;
  /** Approved services to discuss, resolved from the registry. */
  services: CommercialService[];
  /** True when the visitor asked us to identify the problem for them. */
  needsDiagnosis: boolean;
}

/**
 * Resolve routing from selected need ids. Order of `selected` decides which
 * discipline is primary, so the visitor's first pick wins — that is the area
 * they said matters most.
 */
export function routeFromNeeds(selected: string[]): AdvisorRouting {
  const needsDiagnosis = selected.includes(UNSURE_NEED_ID);

  const disciplines: DisciplineId[] = [];
  for (const id of selected) {
    const discipline = needDiscipline[id];
    if (discipline && !disciplines.includes(discipline))
      disciplines.push(discipline);
  }

  const serviceIds: string[] = [];
  for (const id of selected) {
    for (const serviceId of needServices[id] ?? []) {
      if (!serviceIds.includes(serviceId)) serviceIds.push(serviceId);
    }
  }

  const services = serviceIds
    .map((id) => approvedById.get(id))
    .filter((s): s is CommercialService => Boolean(s));

  if (disciplines.length === 0) {
    return {
      primary: null,
      secondary: [],
      reason: needsDiagnosis
        ? "You asked us to help identify the constraint — the SCALE™ assessment is the right starting point."
        : "",
      services,
      needsDiagnosis,
    };
  }

  const [first, ...rest] = disciplines;
  const primary = executives[disciplineOwner[first]];
  const secondary = rest.map((d) => executives[disciplineOwner[d]]);

  const reason =
    disciplines.length > 1
      ? `Your selections span ${disciplines.length} disciplines, so we start with ${primary.discipline} and bring in the others as the work takes shape.`
      : `${primary.discipline} is the discipline that owns this work, so ${primary.role.toLowerCase()} leads the first conversation.`;

  return { primary, secondary, reason, services, needsDiagnosis };
}

/** Discipline label for display, resolved from the registry. */
export function disciplineLabel(id: DisciplineId): string {
  return executives[disciplineOwner[id]].discipline;
}
