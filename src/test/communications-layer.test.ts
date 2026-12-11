import { describe, it, expect } from "vitest";
import {
  communicationsFrameworkLine,
  communicationsLeadershipOpportunities,
  pillarCommunications,
  vitalConnections,
} from "@/lib/communicationsLayer";

/**
 * Communications-as-a-shared-layer content integrity.
 *
 * Guards the SCALE™ pillar mapping so a pillar cannot be dropped, duplicated,
 * or left without explanatory copy when the content module is edited.
 */

describe("communications layer content", () => {
  it("maps all five SCALE pillars in order", () => {
    expect(pillarCommunications.map((p) => p.letter)).toEqual([
      "S",
      "C",
      "A",
      "L",
      "E",
    ]);
  });

  it("gives every pillar a name and a contribution", () => {
    for (const p of pillarCommunications) {
      expect(p.pillar.length).toBeGreaterThan(2);
      expect(p.adds.length).toBeGreaterThan(30);
    }
  });

  it("keeps Liability framed as readiness, not legal advice", () => {
    const l = pillarCommunications.find((p) => p.letter === "L");
    expect(l?.pillar).toContain("Readiness");
    expect(l?.adds.toLowerCase()).toContain("counsel");
  });

  it("states the framework line used on the page", () => {
    expect(communicationsFrameworkLine).toContain("across every pillar");
    expect(communicationsFrameworkLine).toContain("trusted");
  });

  it("connects the V.I.T.A.L. method to discovery, roadmap, offerings and measurement", () => {
    expect(vitalConnections).toHaveLength(4);
    const methods = vitalConnections.map((v) => v.method).join(" ");
    expect(methods).toContain("Discovery");
    expect(methods).toContain("V.I.T.A.L.");
    expect(methods).toContain("Packaged offerings");
    expect(methods).toContain("Measurement");
  });

  it("lists five distinct communications leadership opportunities", () => {
    const titles = communicationsLeadershipOpportunities.map((o) => o.title);
    expect(titles).toHaveLength(5);
    expect(new Set(titles).size).toBe(5);
    for (const o of communicationsLeadershipOpportunities) {
      expect(o.body.length).toBeGreaterThan(40);
    }
  });

  it("does not publish internal reporting owners or pricing", () => {
    const blob = JSON.stringify([
      pillarCommunications,
      vitalConnections,
      communicationsLeadershipOpportunities,
    ]);
    expect(blob).not.toMatch(/\$\d/);
    expect(blob.toLowerCase()).not.toContain("reporting owner");
  });
});
