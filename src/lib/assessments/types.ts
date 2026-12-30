/**
 * Assessment engine types.
 *
 * One configuration-driven engine serves every YMBS technology assessment.
 * A practice assessment is pure data (see `cybersecurity.ts`); the engine in
 * `scoring.ts` / `recommendations.ts` knows nothing about cybersecurity
 * specifically, so additional practices can be added without new logic.
 *
 * Content rules:
 *  - Never invent prices, supplier capabilities, or compliance conclusions.
 *  - Recommendations must reference an id from APPROVED_SERVICES
 *    (src/lib/commercialServices.ts). Tests enforce this.
 *  - Never collect credentials, keys, or detailed network configurations.
 */

export type AssessmentMode = "quick" | "comprehensive";

/** Severity of a potential concern surfaced by a specific answer. */
export type Severity = "critical" | "high" | "medium";

export type Priority = "immediate" | "near-term" | "planned";

/** A single selectable answer. */
export interface QuestionOption {
  value: string;
  label: string;
  /** Plain-language explanation of the option (no jargon). */
  help?: string;
  /** Maturity points, 0–5. Omit for non-scored options. */
  score?: number;
  /** "Not sure" — recorded, but never treated as a confirmed failure. */
  unknown?: boolean;
  /** "Not applicable" — excluded from the applicable denominator. */
  exclude?: boolean;
  /** Concern flags raised when this option is selected. */
  flags?: string[];
  /** Severity applied to the flags above. Defaults to "high". */
  severity?: Severity;
}

export type AnswerValue = string | string[] | number | null;

/** Answers keyed by question id. */
export type AnswerMap = Record<string, AnswerValue>;

export type Condition =
  | { all: Condition[] }
  | { any: Condition[] }
  | { question: string; equals: string }
  | { question: string; includes: string }
  | { question: string; oneOf: string[] };

export interface Question {
  id: string;
  /** Section id this question belongs to. */
  section: string;
  prompt: string;
  /** Plain-language definition, shown under the prompt. */
  help?: string;
  kind: "single" | "multi" | "number" | "text";
  options?: QuestionOption[];
  /** Modes in which the question is asked. Defaults to both. */
  modes?: AssessmentMode[];
  /** Relative weight in the maturity score. Defaults to 1. */
  weight?: number;
  /** Conditional visibility. */
  showIf?: Condition;
  placeholder?: string;
  min?: number;
  max?: number;
  unit?: string;
}

export interface Section {
  id: string;
  /** Letter used in the report (A, B, C …). */
  letter: string;
  title: string;
  summary: string;
}

/** Aliases used by the domain content modules. */
export type AssessmentQuestion = Question;
export type AssessmentSection = Section;

export type RuleCondition =
  | { kind: "flags"; flags: string[] }
  | { kind: "answer"; question: string; oneOf: string[] }
  | { kind: "sectionBelow"; section: string; percent: number }
  | { kind: "overallBelow"; percent: number }
  | { kind: "confidenceBelow"; percent: number };

export interface RecommendationRule {
  id: string;
  /** Must be an id from APPROVED_SERVICES. */
  serviceId: string;
  when: RuleCondition;
  priority: Priority;
  /** Why this service is relevant, in customer language. */
  reason: string;
}

export interface AssessmentDefinition {
  id: string;
  version: string;
  name: string;
  shortName: string;
  description: string;
  sections: Section[];
  questions: Question[];
  rules: RecommendationRule[];
  disclaimer: string;
}

export interface BusinessProfile {
  companyName?: string;
  website?: string;
  industry?: string;
  employees?: string;
  locations?: string;
  remoteWork?: string;
  primaryApplications?: string;
  currentProvider?: string;
  internalIt?: string;
  decisionMaker?: string;
  objectives?: string;
  budgetRange?: string;
  timeline?: string;
}
