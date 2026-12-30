/**
 * Shared vocabulary for the assessment engine.
 *
 * Every practice module is data only: sections, questions, options and rules.
 * Scoring, branching and recommendation resolution live in `scoring.ts` and
 * `recommendations.ts`, so adding a practice never requires touching engine
 * logic. The helpers here emit the canonical types from `./types` — a practice
 * module never constructs an `AssessmentDefinition` by hand.
 */

import type {
  AssessmentDefinition,
  Question,
  QuestionOption,
  RecommendationRule,
  Section,
  Severity,
} from "./types";

export type Priority = "immediate" | "near-term" | "planned";

/** Authoring shape for an answer option. */
export interface Option {
  value: string;
  label: string;
  /** 0–4 maturity contribution. Omit for non-scoring answers. */
  score?: number;
  /** Concern flags raised when this option is chosen. */
  flags?: string[];
  /** Severity of the flags on this option. Defaults to "high". */
  severity?: Severity;
  /** Excluded from the scoring denominator (e.g. "not applicable"). */
  excluded?: boolean;
  /** Recorded but never treated as a confirmed failure. */
  unknown?: boolean;
}

export interface QuestionSpec {
  id: string;
  sectionId: string;
  prompt: string;
  options: Option[];
  help?: string;
  /** Show only when another answer matches. */
  showWhen?: { questionId: string; values: string[] };
}

export interface RuleSpec {
  id: string;
  /** Catalog service id — must exist in the commercial service registry. */
  serviceId: string;
  priority: Priority;
  reason: string;
  when:
    | { kind: "flags"; flags: string[] }
    | { kind: "overallBelow"; percent: number }
    | { kind: "sectionBelow"; sectionId: string; percent: number }
    | { kind: "confidenceBelow"; percent: number };
}

export interface PracticeSpec {
  id: string;
  name: string;
  shortName: string;
  description: string;
  sections: Section[];
  questions: Question[];
  /** Authored rules — normalized to `RecommendationRule` by `definePractice`. */
  rules: RuleSpec[];
  disclaimer?: string;
}

/* ------------------------------------------------------------------ */
/* Answer constants                                                    */
/* ------------------------------------------------------------------ */

export const UNSURE: Option = {
  value: "unsure",
  label: "Not sure",
  unknown: true,
  excluded: true,
};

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
  {
    value: "named",
    label: "A named person with clear responsibility",
    score: 4,
  },
  {
    value: "shared",
    label: "Shared informally between a few people",
    score: 2,
  },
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
  {
    value: "none",
    label: "No budget",
    score: 0,
    flags: ["no-budget"],
    severity: "medium",
  },
  UNSURE,
];

export const MATURITY: Option[] = [
  { value: "documented", label: "Documented and followed", score: 4 },
  { value: "informal", label: "Informal but understood", score: 2 },
  {
    value: "none",
    label: "Nothing written down",
    score: 0,
    flags: ["undocumented"],
    severity: "medium",
  },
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
  return { id, letter, title, summary: blurb };
}

function toOption(option: Option): QuestionOption {
  return {
    value: option.value,
    label: option.label,
    score: option.score,
    unknown: option.unknown,
    exclude: option.excluded,
    flags: option.flags,
    severity: option.severity,
  };
}

export function q(
  id: string,
  sectionId: string,
  prompt: string,
  options: Option[],
  extra: { help?: string; showWhen?: QuestionSpec["showWhen"] } = {},
): Question {
  return {
    id,
    section: sectionId,
    prompt,
    kind: "single",
    options: options.map(toOption),
    help: extra.help,
    showIf: extra.showWhen
      ? { question: extra.showWhen.questionId, oneOf: extra.showWhen.values }
      : undefined,
  };
}

function toRule(rule: RuleSpec): RecommendationRule {
  const when = rule.when;
  if (when.kind === "sectionBelow") {
    return {
      id: rule.id,
      serviceId: rule.serviceId,
      priority: rule.priority,
      reason: rule.reason,
      when: {
        kind: "sectionBelow",
        section: when.sectionId,
        percent: when.percent,
      },
    };
  }
  return {
    id: rule.id,
    serviceId: rule.serviceId,
    priority: rule.priority,
    reason: rule.reason,
    when,
  };
}

const DEFAULT_DISCLAIMER =
  "This is a preliminary, self-reported assessment based only on the answers provided. It is not an audit, a technical review, or a professional certification, and it does not determine compliance with any regulation or insurance requirement. Findings should be verified before investment decisions are made.";

/** Identity helper — keeps practice modules declarative and type-checked. */
export function definePractice(spec: PracticeSpec): AssessmentDefinition {
  return {
    id: spec.id,
    version: "1.0.0",
    name: spec.name,
    shortName: spec.shortName,
    description: spec.description,
    sections: spec.sections,
    questions: spec.questions,
    rules: spec.rules.map(toRule),
    disclaimer: spec.disclaimer ?? DEFAULT_DISCLAIMER,
  };
}
