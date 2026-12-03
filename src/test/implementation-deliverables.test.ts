import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const source = (path: string) =>
  readFileSync(join(process.cwd(), path), "utf8");

/**
 * Phase 3.2 Batch B — Implementation service deliverables.
 *
 * Verifies that every implementation service page passes typed
 * `deliverables` data through the reusable SubServicePage component
 * and that the SubServicePage renders the section when deliverables
 * are present.
 */

const implementationPages = [
  "src/pages/services/CrmWorkflow.tsx",
  "src/pages/services/AiAutomation.tsx",
  "src/pages/services/Cybersecurity.tsx",
  "src/pages/services/WebsiteSeo.tsx",
  "src/pages/services/Connectivity.tsx",
  "src/pages/services/SoftwareSolutions.tsx",
  "src/pages/services/IotPhysicalSecurity.tsx",
  "src/pages/services/DigitalSignage.tsx",
  "src/pages/services/MobilityWorkforce.tsx",
];

const communicationsLeadershipPages = [
  "src/pages/services/CommunityEngagement.tsx",
  "src/pages/services/ExecutiveCommunications.tsx",
  "src/pages/services/Governance.tsx",
  "src/pages/services/ReputationManagement.tsx",
];

describe("Implementation service deliverables", () => {
  it("SubServicePage type supports optional deliverables", () => {
    const cmp = source("src/components/SubServicePage.tsx");
    expect(cmp).toContain("deliverables?: string[]");
  });

  it("SubServicePage renders the deliverables section when provided", () => {
    const cmp = source("src/components/SubServicePage.tsx");
    expect(cmp).toContain("props.deliverables");
    expect(cmp).toContain("What You'll Receive");
  });

  for (const page of implementationPages) {
    it(`${page} passes deliverables`, () => {
      const src = source(page);
      expect(src).toContain("deliverables={[");
      expect(src).toContain("]}");
    });
  }

  it("every implementation page passes at least 4 deliverables", () => {
    for (const page of implementationPages) {
      const src = source(page);
      const block = src.match(/deliverables=\{\[([\s\S]*?)\]\}/);
      expect(block, `${page} has no deliverables block`).toBeTruthy();
      const count = block![1]
        .split("\n")
        .filter((l) => l.trim().startsWith('"')).length;
      expect(
        count,
        `${page} should have ≥4 deliverables`,
      ).toBeGreaterThanOrEqual(4);
    }
  });

  for (const page of communicationsLeadershipPages) {
    it(`${page} passes deliverables`, () => {
      const src = source(page);
      expect(src).toContain("deliverables={[");
      expect(src).toContain("]}");
    });
  }

  it("every communications/leadership page passes at least 4 deliverables", () => {
    for (const page of communicationsLeadershipPages) {
      const src = source(page);
      const block = src.match(/deliverables=\{\[([\s\S]*?)\]\}/);
      expect(block, `${page} has no deliverables block`).toBeTruthy();
      const count = block![1]
        .split("\n")
        .filter((l) => l.trim().startsWith('"')).length;
      expect(
        count,
        `${page} should have ≥4 deliverables`,
      ).toBeGreaterThanOrEqual(4);
    }
  });

  it("all 13 SubServicePage routes carry deliverables (100% coverage)", () => {
    const allPages = [...implementationPages, ...communicationsLeadershipPages];
    expect(allPages).toHaveLength(13);
    for (const page of allPages) {
      expect(source(page)).toContain("deliverables={[");
    }
  });

  it("main implementation pages link to ongoing advisory pathways", () => {
    const advisoryPages = [
      "src/pages/services/CrmWorkflow.tsx",
      "src/pages/services/AiAutomation.tsx",
      "src/pages/services/Cybersecurity.tsx",
      "src/pages/services/WebsiteSeo.tsx",
      "src/pages/services/Connectivity.tsx",
      "src/pages/services/SoftwareSolutions.tsx",
    ];
    for (const page of advisoryPages) {
      const src = source(page);
      expect(src, `${page} should link to strategic-planning`).toContain(
        "/strategic-planning",
      );
    }
  });

  it("no internal pricing or delivery costs are exposed in public service pages", () => {
    const allPages = [...implementationPages, ...communicationsLeadershipPages];
    for (const page of allPages) {
      const src = source(page);
      expect(src).not.toContain("Pricing-");
      expect(src).not.toContain("deliveryCost");
      expect(src).not.toContain("hourlyRate");
    }
  });
});
