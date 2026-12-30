import { APPROVED_SERVICES } from "@/lib/commercialServices";
import type { CommercialService } from "@/lib/commercialServices";
import { evaluateCondition, isAnswered } from "./conditions";
import { sortFlags, type AssessmentResult } from "./scoring";
import type {
  AnswerMap,
  AssessmentDefinition,
  AssessmentMode,
  Priority,
  RuleCondition,
} from "./types";

/** Approved services keyed by id — the only services recommendations may use. */
export const APPROVED_SERVICES_BY_ID = new Map<string, CommercialService>(
  APPROVED_SERVICES.map((service) => [service.id, service]),
);

export interface Recommendation {
  ruleId: string;
  service: CommercialService;
  priority: Priority;
  reason: string;
  /** Concern flags or section findings that triggered this recommendation. */
  because: string[];
}

const priorityRank: Record<Priority, number> = {
  immediate: 0,
  "near-term": 1,
  planned: 2,
};

function ruleMatches(
  condition: RuleCondition,
  definition: AssessmentDefinition,
  result: AssessmentResult,
  answers: AnswerMap,
  mode: AssessmentMode,
): string[] {
  const because: string[] = [];

  switch (condition.kind) {
    case "flags": {
      for (const flag of condition.flags) {
        const hit = result.flags.find((f) => f.flag === flag);
        if (hit) because.push(hit.flag);
      }
      break;
    }
    case "answer": {
      const question = definition.questions.find(
        (q) => q.id === condition.question,
      );
      if (!question || !isAnswered(answers[question.id])) break;
      if (
        evaluateCondition(
          { question: condition.question, oneOf: condition.oneOf },
          answers,
        )
      ) {
        because.push(question.prompt);
      }
      break;
    }
    case "sectionBelow": {
      const domain = result.domainScores.find(
        (d) => d.sectionId === condition.section,
      );
      if (
        domain?.percent !== null &&
        domain?.percent !== undefined &&
        domain.percent < condition.percent
      ) {
        because.push(`${domain.title} scored ${domain.percent} of 100`);
      }
      break;
    }
    case "overallBelow": {
      if (
        result.overallPercent !== null &&
        result.overallPercent < condition.percent
      ) {
        because.push(`Overall maturity scored ${result.overallPercent} of 100`);
      }
      break;
    }
    case "confidenceBelow": {
      if (result.confidencePercent < condition.percent) {
        because.push(
          `${result.confidencePercent}% of applicable questions had a definite answer`,
        );
      }
      break;
    }
  }

  return because;
}

/**
 * Resolve the recommendation rules for a completed assessment.
 *
 * Only approved catalog services are ever returned. Rules pointing at a
 * non-approved or unknown service are dropped silently here and reported by
 * the test suite, so an unapproved offering can never surface in a report.
 */
export function resolveRecommendations(
  definition: AssessmentDefinition,
  result: AssessmentResult,
  answers: AnswerMap,
  mode: AssessmentMode,
): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const seen = new Set<string>();

  for (const rule of definition.rules) {
    const service = APPROVED_SERVICES_BY_ID.get(rule.serviceId);
    if (!service) continue;
    if (seen.has(service.id)) continue;

    const because = ruleMatches(rule.when, definition, result, answers, mode);
    if (!because.length) continue;

    seen.add(service.id);
    recommendations.push({
      ruleId: rule.id,
      service,
      priority: rule.priority,
      reason: rule.reason,
      because,
    });
  }

  return recommendations.sort(
    (a, b) => priorityRank[a.priority] - priorityRank[b.priority],
  );
}

/** Rules whose questions never appeared in the report (for coverage auditing). */
export function unresolvedRules(
  definition: AssessmentDefinition,
  recommendations: Recommendation[],
): string[] {
  const used = new Set(recommendations.map((r) => r.ruleId));
  return definition.rules.filter((r) => !used.has(r.id)).map((r) => r.id);
}

export interface ConcernSummary {
  severity: "critical" | "high" | "medium";
  flag: string;
  prompt: string;
}

/** Deduplicated concerns, most severe first. Indeterminate answers never appear here. */
export function summarizeConcerns(result: AssessmentResult): ConcernSummary[] {
  const seen = new Set<string>();
  const out: ConcernSummary[] = [];
  for (const hit of sortFlags(result.flags)) {
    const key = `${hit.flag}|${hit.questionId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      severity: hit.severity,
      flag: hit.flag,
      prompt: hit.questionPrompt,
    });
  }
  return out;
}

export interface RoadmapItem {
  priority: Priority;
  label: string;
  items: Recommendation[];
}

const PRIORITY_LABELS: Record<Priority, string> = {
  immediate: "Immediate — review this week",
  "near-term": "Next 30–90 days",
  planned: "3–12 months",
};

export function buildRoadmap(recommendations: Recommendation[]): RoadmapItem[] {
  return (["immediate", "near-term", "planned"] as Priority[])
    .map((priority) => ({
      priority,
      label: PRIORITY_LABELS[priority],
      items: recommendations.filter((r) => r.priority === priority),
    }))
    .filter((group) => group.items.length > 0);
}
