import { describe, it, expect } from "vitest";
import {
  COMMERCIAL_SERVICES,
  APPROVED_SERVICES,
  PROPOSED_SERVICES,
  SERVICES_BY_LAYER,
  COMMERCIAL_SERVICES as ALL,
} from "../lib/commercialServices";

describe("Commercial Service Registry", () => {
  it("every service has a unique id", () => {
    const ids = COMMERCIAL_SERVICES.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every approved service has a valid CTA destination starting with /", () => {
    for (const s of APPROVED_SERVICES) {
      expect(s.ctaDestination.startsWith("/")).toBe(true);
    }
  });

  it("no proposed service appears in the approved list", () => {
    const approvedIds = new Set(APPROVED_SERVICES.map((s) => s.id));
    for (const p of PROPOSED_SERVICES) {
      expect(approvedIds.has(p.id)).toBe(false);
    }
  });

  it("every service belongs to exactly one layer", () => {
    for (const s of COMMERCIAL_SERVICES) {
      expect(["assess", "build", "lead"]).toContain(s.layer);
    }
  });

  it("every service has a valid engagement model", () => {
    for (const s of COMMERCIAL_SERVICES) {
      expect(["project", "fractional", "advisory", "implementation"]).toContain(
        s.engagementModel,
      );
    }
  });

  it("every service has a valid approval status", () => {
    for (const s of COMMERCIAL_SERVICES) {
      expect(["approved", "proposed", "rd", "unavailable"]).toContain(
        s.approvalStatus,
      );
    }
  });

  it("services are grouped correctly by layer", () => {
    expect(SERVICES_BY_LAYER.assess.every((s) => s.layer === "assess")).toBe(
      true,
    );
    expect(SERVICES_BY_LAYER.build.every((s) => s.layer === "build")).toBe(
      true,
    );
    expect(SERVICES_BY_LAYER.lead.every((s) => s.layer === "lead")).toBe(true);
  });

  it("every service has at least one deliverable", () => {
    for (const s of COMMERCIAL_SERVICES) {
      expect(s.deliverables.length).toBeGreaterThan(0);
    }
  });

  it("every service has at least one related assessment or service", () => {
    for (const s of COMMERCIAL_SERVICES) {
      const hasRelation =
        s.relatedAssessments.length > 0 || s.relatedServices.length > 0;
      expect(hasRelation).toBe(true);
    }
  });

  it("registry is non-empty", () => {
    expect(COMMERCIAL_SERVICES.length).toBeGreaterThan(10);
  });

  it("approved services are the majority of the registry", () => {
    expect(APPROVED_SERVICES.length).toBeGreaterThan(PROPOSED_SERVICES.length);
  });

  it("no service name is empty", () => {
    for (const s of COMMERCIAL_SERVICES) {
      expect(s.name.trim().length).toBeGreaterThan(0);
    }
  });

  it("ALL alias equals COMMERCIAL_SERVICES", () => {
    expect(ALL).toBe(COMMERCIAL_SERVICES);
  });
});
