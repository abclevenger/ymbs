import type { AnswerMap, AnswerValue, Condition } from "./types";

/** True when a question has a usable answer (not blank, not empty selection). */
export function isAnswered(value: AnswerValue | undefined): boolean {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "string") return value.trim().length > 0;
  return true;
}

export function evaluateCondition(
  condition: Condition | undefined,
  answers: AnswerMap,
): boolean {
  if (!condition) return true;
  if ("all" in condition)
    return condition.all.every((c) => evaluateCondition(c, answers));
  if ("any" in condition)
    return condition.any.some((c) => evaluateCondition(c, answers));
  const value = answers[condition.question];
  if ("equals" in condition) return value === condition.equals;
  if ("includes" in condition) {
    if (Array.isArray(value)) return value.includes(condition.includes);
    return value === condition.includes;
  }
  if ("oneOf" in condition) {
    if (Array.isArray(value))
      return value.some((v) => condition.oneOf.includes(v));
    return typeof value === "string" && condition.oneOf.includes(value);
  }
  return true;
}
