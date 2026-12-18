/**
 * SCALE™ results → executive routing.
 *
 * The five SCALE pillars do NOT map one-to-one onto the four YMBS disciplines.
 * This module provides a *starting recommendation* for who a visitor should
 * speak with first, based on the pillar that scored lowest. It is deliberately
 * a single, deterministic mapping so the recommendation is explainable and
 * testable — no scoring methodology is changed here.
 */

export type ExecutiveId = "thania" | "nestor" | "michelle" | "ashley";

export interface Executive {
  id: ExecutiveId;
  name: string;
  role: string;
  discipline: string;
  profilePath: string;
}

export const executives: Record<ExecutiveId, Executive> = {
  thania: {
    id: "thania",
    name: "Thania Clevenger",
    role: "Fractional COO",
    discipline: "Operations & Governance",
    profilePath: "/thania-clevenger",
  },
  nestor: {
    id: "nestor",
    name: "Nestor Ortiz",
    role: "Fractional Executive",
    discipline: "Leadership & Strategy",
    profilePath: "/nestor-ortiz",
  },
  michelle: {
    id: "michelle",
    name: "Michelle Griffith",
    role: "Fractional Chief Communications Officer",
    discipline: "Strategic Communications",
    profilePath: "/michelle-griffith",
  },
  ashley: {
    id: "ashley",
    name: "Ashley Clevenger",
    role: "Technology & Digital Strategy",
    discipline: "Technology & Automation",
    profilePath: "/ashley-clevenger",
  },
};

/** Pillar letter → first executive to involve. */
const pillarToExecutive: Record<string, ExecutiveId> = {
  S: "thania",
  C: "nestor",
  A: "michelle",
  L: "thania",
  E: "ashley",
};

export interface RoutingResult {
  primary: Executive;
  /** Why this person is the recommended first conversation. */
  reason: string;
  /** A second executive worth including, when the pillar spans disciplines. */
  secondary?: Executive;
}

const reasons: Record<string, string> = {
  S: "Structure gaps usually start with undocumented roles, processes and decision rights — operational work.",
  C: "Culture gaps usually start with accountability, delegation and leadership communication.",
  A: "Alignment gaps usually start with unclear positioning, inconsistent messaging and stakeholder understanding.",
  L: "Liability and governance gaps usually start with contracts, policies and records that need an owner.",
  E: "Execution gaps usually start with the systems, reporting and cadence that keep work moving.",
};

/**
 * Resolve the recommended executive for a weakest-pillar letter.
 * Returns `null` for an unknown letter so callers can render nothing rather
 * than a misleading recommendation.
 */
export function routeFromWeakestPillar(letter: string): RoutingResult | null {
  const key = letter?.toUpperCase();
  const id = pillarToExecutive[key];
  if (!id) return null;

  const primary = executives[id];
  const secondary =
    key === "A"
      ? executives.nestor
      : key === "E"
        ? executives.thania
        : undefined;

  return { primary, reason: reasons[key], secondary };
}
