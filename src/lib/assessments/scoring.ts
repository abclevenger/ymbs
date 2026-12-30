import { evaluateCondition, isAnswered } from "./conditions";
import type {
  AnswerMap,
  AssessmentDefinition,
  AssessmentMode,
  Question,
  QuestionOption,
  Severity,
} from "./types";

export const MAX_SCORE = 5;

export interface DomainScore {
  sectionId: string;
  letter: string;
  title: string;
  /** 0–100, or null when no applicable question in the section was scored. */
  percent: number | null;
  scoredCount: number;
  unknownCount: number;
  skippedCount: number;
}

export interface FlagHit {
  questionId: string;
  questionPrompt: string;
  sectionId: string;
  flag: string;
  severity: Severity;
}

export interface AssessmentResult {
  overallPercent: number | null;
  domainScores: DomainScore[];
  /** % of applicable questions answered with a known (non-"not sure") answer. */
  confidencePercent: number;
  answeredCount: number;
  applicableCount: number;
  unknownCount: number;
  flags: FlagHit[];
  complete: boolean;
}

/** Questions asked in the given mode, in definition order. */
export function visibleQuestions(
  definition: AssessmentDefinition,
  answers: AnswerMap,
  mode: AssessmentMode,
): Question[] {
  return definition.questions.filter((q) => {
    if (q.modes && !q.modes.includes(mode)) return false;
    return evaluateCondition(q.showIf, answers);
  });
}

function selectedOptions(
  question: Question,
  value: AnswerMap[string],
): QuestionOption[] {
  if (!question.options) return [];
  if (Array.isArray(value)) {
    return question.options.filter((o) => value.includes(o.value));
  }
  if (typeof value === "string") {
    return question.options.filter((o) => o.value === value);
  }
  return [];
}

function isExcluded(selected: QuestionOption[]): boolean {
  return selected.length > 0 && selected.every((o) => o.exclude);
}

function isUnknown(selected: QuestionOption[]): boolean {
  return selected.length > 0 && selected.every((o) => o.unknown);
}

function questionScore(
  question: Question,
  value: AnswerMap[string],
): number | null {
  if (question.kind === "number") {
    if (typeof value !== "number" || Number.isNaN(value)) return null;
    // Budget-banded or quantity questions carry no maturity score.
    return null;
  }
  if (question.kind === "text") return null;
  const selected = selectedOptions(question, value);
  const scored = selected.filter((o) => typeof o.score === "number");
  if (!scored.length) return null;
  const total = scored.reduce((sum, o) => sum + (o.score ?? 0), 0);
  return total / scored.length;
}

/**
 * Score a set of answers.
 *
 * Rules that matter for honesty:
 *  - "Not sure" is answered but unscored: it lowers confidence, never maturity.
 *  - "Not applicable" leaves the denominator entirely.
 *  - Unanswered questions are excluded from maturity, never scored as zero.
 *    (An empty answer is *not* evidence of a security failure.)
 */
export function scoreAssessment(
  definition: AssessmentDefinition,
  answers: AnswerMap,
  mode: AssessmentMode,
): AssessmentResult {
  const questions = visibleQuestions(definition, answers, mode);

  let worthTotal = 0;
  let worthScored = 0;
  let applicableCount = 0;
  let answeredCount = 0;
  let unknownCount = 0;

  const domainScores: DomainScore[] = definition.sections.map((section) => ({
    sectionId: section.id,
    letter: section.letter,
    title: section.title,
    percent: null,
    scoredCount: 0,
    unknownCount: 0,
    skippedCount: 0,
  }));
  const domainBySection = new Map(domainScores.map((d) => [d.sectionId, d]));
  const domainWorth = new Map<string, { total: number; scored: number }>();

  const flags: FlagHit[] = [];

  for (const question of questions) {
    const value = answers[question.id];
    const domain = domainBySection.get(question.section);
    if (!domain) continue;

    if (!isAnswered(value)) {
      domain.skippedCount += 1;
      continue;
    }

    const selected = selectedOptions(question, value);
    const excluded = isExcluded(selected);
    const unknown = isUnknown(selected);

    answeredCount += 1;
    if (unknown) {
      unknownCount += 1;
      domain.unknownCount += 1;
    }

    for (const option of selected) {
      if (!option.flags) continue;
      for (const flag of option.flags) {
        flags.push({
          questionId: question.id,
          questionPrompt: question.prompt,
          sectionId: question.section,
          flag,
          severity: option.severity ?? "high",
        });
      }
    }

    if (excluded) continue;

    applicableCount += 1;
    const score = questionScore(question, value);
    const weight = question.weight ?? 1;

    if (score !== null) {
      const entry = domainWorth.get(question.section) ?? {
        total: 0,
        scored: 0,
      };
      entry.total += MAX_SCORE * weight;
      entry.scored += score * weight;
      domainWorth.set(question.section, entry);
      worthTotal += MAX_SCORE * weight;
      worthScored += score * weight;
      domain.scoredCount += 1;
    }
  }

  for (const domain of domainScores) {
    const entry = domainWorth.get(domain.sectionId);
    domain.percent =
      entry && entry.total > 0
        ? Math.round((entry.scored / entry.total) * 100)
        : null;
  }

  const overallPercent =
    worthTotal > 0 ? Math.round((worthScored / worthTotal) * 100) : null;
  const knownAnswered = applicableCount - unknownCount;
  const confidencePercent =
    applicableCount > 0
      ? Math.round((knownAnswered / applicableCount) * 100)
      : 0;

  const complete = questions.every((q) => isAnswered(answers[q.id]));

  return {
    overallPercent,
    domainScores,
    confidencePercent,
    answeredCount,
    applicableCount,
    unknownCount,
    flags,
    complete,
  };
}

/** First unanswered visible question index, or -1 when all are answered. */
export function firstIncompleteIndex(
  definition: AssessmentDefinition,
  answers: AnswerMap,
  mode: AssessmentMode,
): number {
  const questions = visibleQuestions(definition, answers, mode);
  return questions.findIndex((q) => !isAnswered(answers[q.id]));
}

export const severityRank: Record<Severity, number> = {
  critical: 0,
  high: 1,
  medium: 2,
};

export function sortFlags(flags: FlagHit[]): FlagHit[] {
  return [...flags].sort(
    (a, b) => severityRank[a.severity] - severityRank[b.severity],
  );
}
