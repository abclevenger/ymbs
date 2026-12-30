import { describe, expect, it } from "vitest";
import {
  DIAGNOSTIC_PROBLEMS,
  DISCIPLINES,
  diagnose,
  practicesForProblems,
  servicesForProblems,
  validateDisciplines,
} from "@/lib/assessments/disciplines";
import { getPractice } from "@/lib/assessments/registry";
import { APPROVED_SERVICES } from "@/lib/commercialServices";

/**
 * Functional acceptance for the problem-discovery recommendation engine.
 *
 * These assert the contract the `/assessments` page depends on: every symptom
 * maps to a real practice, every recommendation points at a route that exists,
 * and the same selection always produces the same answer. They deliberately do
 * not assert copy, so wording can change without breaking the suite.
 */

/** Routes the app actually serves. A recommendation outside this set is a 404. */
const LIVE_ROUTES = new Set([
  "/assessments/technology",
  "/assessments/cyber-readiness",
  "/assessments/seo",
  "/assessments/system-health",
  "/scale/assessment",
  "/contact",
]);

const serviceIds = new Set(APPROVED_SERVICES.map((service) => service.id));

describe("discipline registry integrity", () => {
  it("has no dangling practice or service references", () => {
    expect(validateDisciplines()).toEqual([]);
  });

  it("keeps the four approved disciplines", () => {
    expect(DISCIPLINES.map((d) => d.id)).toEqual([
      "operations",
      "technology",
      "communications",
      "leadership",
    ]);
  });

  it("never exposes an in-development offering as a link", () => {
    for (const discipline of DISCIPLINES) {
      for (const offering of discipline.offerings) {
        if (offering.kind === "in-development") {
          expect(offering.href).toBeUndefined();
        } else {
          expect(offering.href).toBeTruthy();
          expect(LIVE_ROUTES.has(offering.href as string)).toBe(true);
        }
      }
    }
  });
});

describe("diagnostic problem inventory", () => {
  it("has unique ids and a label for every problem", () => {
    const ids = DIAGNOSTIC_PROBLEMS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const problem of DIAGNOSTIC_PROBLEMS) {
      expect(problem.label.trim().length).toBeGreaterThan(0);
      expect(problem.disciplines.length).toBeGreaterThan(0);
    }
  });

  it("resolves every declared practice reference", () => {
    // Leadership has no registered practice yet — its offering is a guided
    // consultation — so an empty list is valid. A *dangling* id is not.
    for (const problem of DIAGNOSTIC_PROBLEMS) {
      for (const practiceId of problem.practiceIds) {
        expect(
          getPractice(practiceId),
          `${problem.id} → ${practiceId}`,
        ).toBeTruthy();
      }
    }
  });

  it("only points at assessment routes that exist", () => {
    for (const problem of DIAGNOSTIC_PROBLEMS) {
      if (!problem.assessmentHref) continue;
      expect(LIVE_ROUTES.has(problem.assessmentHref), problem.id).toBe(true);
    }
  });

  it("covers all four disciplines", () => {
    const covered = new Set(DIAGNOSTIC_PROBLEMS.flatMap((p) => p.disciplines));
    expect(covered).toEqual(
      new Set(["operations", "technology", "communications", "leadership"]),
    );
  });
});

describe("recommendation engine", () => {
  it("returns no recommendation for an empty selection", () => {
    const result = diagnose([]);
    expect(result.primary).toBeNull();
    expect(result.problems).toEqual([]);
  });

  it("recommends a focused assessment for a single-discipline symptom", () => {
    const problem = DIAGNOSTIC_PROBLEMS.find(
      (p) => !p.ambiguous && p.assessmentHref && p.disciplines.length === 1,
    );
    expect(problem).toBeTruthy();

    const result = diagnose([problem!.id]);
    expect(result.primary?.kind).toBe("assessment");
    expect(result.primary?.href).toBe(problem!.assessmentHref);
    expect(result.scaleRecommended).toBe(false);
    expect(result.rationale).toContain(
      DISCIPLINES.find((d) => d.id === problem!.disciplines[0])!.name,
    );
  });

  it("escalates an ambiguous symptom to SCALE™", () => {
    const ambiguous = DIAGNOSTIC_PROBLEMS.find((p) => p.ambiguous);
    expect(ambiguous).toBeTruthy();

    const result = diagnose([ambiguous!.id]);
    expect(result.scaleRecommended).toBe(true);
    expect(result.primary?.href).toBe("/scale/assessment");
  });

  it("escalates a cross-disciplinary selection to SCALE™", () => {
    const picked: string[] = [];
    const seen = new Set<string>();
    for (const problem of DIAGNOSTIC_PROBLEMS) {
      const fresh = problem.disciplines.find((d) => !seen.has(d));
      if (!fresh) continue;
      seen.add(fresh);
      picked.push(problem.id);
      if (seen.size === 3) break;
    }
    expect(picked.length).toBe(3);

    const result = diagnose(picked);
    expect(result.scaleRecommended).toBe(true);
    expect(result.primary?.href).toBe("/scale/assessment");
    expect(result.rationale).toMatch(/3 disciplines|structure/);
  });

  it("is deterministic regardless of selection order", () => {
    const ids = DIAGNOSTIC_PROBLEMS.slice(0, 4).map((p) => p.id);
    const forward = diagnose(ids);
    const reversed = diagnose([...ids].reverse());
    expect(reversed.primary).toEqual(forward.primary);
    expect(reversed.secondary).toEqual(forward.secondary);
    expect(reversed.rationale).toBe(forward.rationale);
  });

  it("explains every recommendation it makes", () => {
    const result = diagnose(DIAGNOSTIC_PROBLEMS.map((p) => p.id));
    const all = [result.primary, ...result.secondary].filter(Boolean);
    expect(all.length).toBeGreaterThan(0);
    for (const recommendation of all) {
      expect(recommendation!.reason.trim().length).toBeGreaterThan(0);
      expect(recommendation!.cta.trim().length).toBeGreaterThan(0);
      expect(LIVE_ROUTES.has(recommendation!.href)).toBe(true);
    }
  });

  it("never recommends the same destination twice", () => {
    const result = diagnose(DIAGNOSTIC_PROBLEMS.map((p) => p.id));
    const hrefs = [result.primary, ...result.secondary]
      .filter(Boolean)
      .map((r) => r!.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});

describe("catalog integration", () => {
  /** Both resolvers take *problem* ids and resolve the practices behind them. */
  const problemIds = DIAGNOSTIC_PROBLEMS.map((p) => p.id);

  it("resolves only approved catalog services", () => {
    const resolved = servicesForProblems(problemIds);
    expect(resolved.length).toBeGreaterThan(0);
    for (const service of resolved) {
      expect(serviceIds.has(service.id), service.id).toBe(true);
    }
  });

  it("resolves only registered practices", () => {
    const resolved = practicesForProblems(problemIds);
    expect(resolved.length).toBeGreaterThan(0);
    for (const practice of resolved) {
      expect(getPractice(practice.id), practice.id).toBeTruthy();
    }
  });

  it("ignores unknown ids instead of inventing services", () => {
    expect(servicesForProblems(["not-a-real-service"])).toEqual([]);
    expect(practicesForProblems(["not-a-real-practice"])).toEqual([]);
  });
});
