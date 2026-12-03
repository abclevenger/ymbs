import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Phase 3.2 Batch C — Assessment retake reset regression tests.
 *
 * Verifies every assessment's retake handler fully resets state so previous
 * results cannot reappear, and that SCALE clears its persisted draft.
 * Source-level assertions (mirrors implementation-deliverables.test.ts style).
 */

const root = resolve(import.meta.dirname, "../..");

const source = (rel: string) => readFileSync(resolve(root, rel), "utf8");

const assessments = [
  { file: "src/pages/TechAssessment.tsx", resultState: "setIsComplete(false)" },
  {
    file: "src/pages/CyberAssessment.tsx",
    resultState: "setIsComplete(false)",
  },
  { file: "src/pages/SeoAssessment.tsx", resultState: "setIsComplete(false)" },
  {
    file: "src/pages/SystemHealthAssessment.tsx",
    resultState: "setShowResults(false)",
  },
];

describe("Assessment retake reset behavior", () => {
  it.each(assessments)(
    "%s retake resets results, step, and answers",
    ({ file, resultState }) => {
      const src = source(file);
      const block = src.match(/onRetake=\{\(\) => \{([\s\S]*?)\}\}/);
      expect(block, `${file} has no retake handler`).toBeTruthy();
      const body = block![1];
      expect(body, `${file} retake must hide results`).toContain(resultState);
      expect(body, `${file} retake must reset step`).toContain(
        "setCurrentStep(0)",
      );
      expect(body, `${file} retake must clear answers`).toContain(
        "setAnswers({})",
      );
    },
  );

  it.each(assessments.slice(0, 3))(
    "%s retake clears lead-capture flag",
    ({ file }) => {
      const src = source(file);
      const block = src.match(/onRetake=\{\(\) => \{([\s\S]*?)\}\}/);
      expect(block![1], `${file} retake must reset lead capture`).toContain(
        "setIsLeadCaptured(false)",
      );
    },
  );

  it("SCALE retake clears the persisted draft", () => {
    const src = source("src/pages/ScaleAssessment.tsx");
    const block = src.match(/const reset = \(\) => \{([\s\S]*?)\n  \};/);
    expect(block, "SCALE has no reset function").toBeTruthy();
    const body = block![1];
    expect(body).toContain("setAnswers({})");
    expect(body).toContain('localStorage.removeItem("ymbs_scale_draft")');
    expect(body).toContain('setStage("intro")');
  });

  it("retake handlers do not submit to CRM", () => {
    for (const { file } of assessments) {
      const block = source(file).match(/onRetake=\{\(\) => \{([\s\S]*?)\}\}/);
      expect(block![1], `${file} retake must not submit to CRM`).not.toContain(
        "submitLead",
      );
    }
  });
});
