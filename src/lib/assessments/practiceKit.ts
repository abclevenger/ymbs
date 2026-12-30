/**
 * Shared vocabulary for the assessment engine.
 *
 * Every practice module is data only: sections, questions, options and rules.
 * Scoring, branching and recommendation resolution live in `scoring.ts` and
 * `recommendations.ts` so a new practice never requires touching engine logic.
 */

export type Priority = "immediate" | "near-term" | "planned";

export type Severity = "critical" | "high" | "medium";

export interface Option {
  value: string;
  label: string;
  /** 0–4 maturity contribution. Omit for non-scoring answers. */
  score?: number;
  /** Concern flags raised when this option is chosen. */
  flags?: string[];
  /** Severity of the flags on this option. Defaults to "medium". */
  severity?: Severity;
  /** Excluded from the scoring denominator (e.g. "not applicable"). */
  excluded?: boolean;
}

export interface Question {
  id: string;
  sectionId: string;
  prompt: string;
  options: Option[];
  help?: string;
  /** Show only when another answer matches. */
  showWhen?: { questionId: string; values: string[] };
}

export interface Section {
  id: string;
  letter: string;
  title: string;
  blurb: string;
}

export interface Rule {
  id: string;
  /** Catalog service id — must exist in the commercial service registry. */
  serviceId: string;
  priority: Priority;
  reason: string;
  when:
    | { kind: "flags"; flags: string[] }
    | { kind: "overallBelow"; percent: number }
    | { kind: "sectionBelow"; sectionId: string; percent: number };
}

export interface Practice {
  id: string;
  name: string;
  shortName: string;
  description: string;
  sections: Section[];
  questions: Question[];
  rules: Rule[];
}

/* ------------------------------------------------------------------ */
/* Answer constants                                                    */
/* ------------------------------------------------------------------ */

export const UNSURE: Option = { value: "unsure", label: "Not sure", excluded: true };

export const NOT_APPLICABLE: Option = {
  value: "na",
  label: "Not applicable",
  excluded: true,
};

/** Standard four-step coverage scale used across most practices. */
export function coverage(flag?: string, severity: Severity = "high"): Option[] {
  const base: Option[] = [
    { value: "yes", label: "Yes", score: 4 },
    { value: "partial", label: "Partially", score: 2 },
    { value: "no", label: "No", score: 0 },
    UNSURE,
  ];
  if (!flag) return base;
  base[2] = { ...base[2], flags: [flag], severity };
  return base;
}

export const OWNERSHIP: Option[] = [
  { value: "named", label: "A named person with clear responsibility", score: 4 },
  { value: "shared", label: "Shared informally between a few people", score: 2 },
  {
    value: "nobody",
    label: "Nobody in particular",
    score: 0,
    flags: ["no-owner"],
    severity: "high",
  },
  UNSURE,
];

export const SATISFACTION: Option[] = [
  { value: "good", label: "Working well", score: 4 },
  { value: "mixed", label: "Mixed — some friction", score: 2 },
  {
    value: "poor",
    label: "Causing real problems",
    score: 0,
    flags: ["operational-friction"],
    severity: "high",
  },
  UNSURE,
];

export const REVIEW_RHYTHM: Option[] = [
  { value: "scheduled", label: "Yes, on a set schedule", score: 4 },
  { value: "sometimes", label: "Occasionally", score: 2 },
  {
    value: "never",
    label: "No, only when something breaks",
    score: 0,
    flags: ["reactive-only"],
    severity: "medium",
  },
  UNSURE,
];

export const BUDGET: Option[] = [
  { value: "planned", label: "Yes, a planned annual budget", score: 4 },
  { value: "reactive", label: "Only when something breaks", score: 1 },
  { value: "none", label: "No budget", score: 0 },
  UNSURE,
];

/* ------------------------------------------------------------------ */
/* Builders                                                            */
/* ------------------------------------------------------------------ */

export function section(
  id: string,
  letter: string,
  title: string,
  blurb: string,
): Section {
  return { id, letter, title, blurb };
}

export function q(
  id: string,
  sectionId: string,
  prompt: string,
  options: Option[],
  extra: { help?: string; showWhen?: Question["showWhen"] } = {},
): Question {
  return { id, sectionId, prompt, options, ...extra };
}

/** Identity helper — keeps practice modules declarative and type-checked. */
export function definePractice(practice: Practice): Practice {
  return practice;
}
