import { describe, it, expect } from "vitest";
import {
  executives,
  routeFromWeakestPillar,
} from "@/lib/scaleRouting";

describe("SCALE executive routing", () => {
  it("routes every pillar letter to a real executive", () => {
    for (const letter of ["S", "C", "A", "L", "E"]) {
      const result = routeFromWeakestPillar(letter);
      expect(result, `pillar ${letter} should route`).not.toBeNull();
      expect(result!.primary.name.length).toBeGreaterThan(0);
      expect(result!.reason.length).toBeGreaterThan(20);
    }
  });

  it("is case-insensitive", () => {
    expect(routeFromWeakestPillar("s")?.primary.id).toBe(
      routeFromWeakestPillar("S")?.primary.id,
    );
  });

  it("returns null for an unknown pillar rather than guessing", () => {
    expect(routeFromWeakestPillar("X")).toBeNull();
    expect(routeFromWeakestPillar("")).toBeNull();
  });

  it("covers all four YMBS disciplines across the five pillars", () => {
    const ids = new Set(
      ["S", "C", "A", "L", "E"].map(
        (l) => routeFromWeakestPillar(l)!.primary.id,
      ),
    );
    expect(ids.size).toBe(4);
  });

  it("uses unique, internal profile paths", () => {
    const paths = Object.values(executives).map((e) => e.profilePath);
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) {
      expect(path.startsWith("/")).toBe(true);
      expect(path).not.toContain("http");
    }
  });

  it("only pairs a secondary executive when the pillar spans disciplines", () => {
    expect(routeFromWeakestPillar("A")?.secondary?.id).toBe("nestor");
    expect(routeFromWeakestPillar("E")?.secondary?.id).toBe("thania");
    expect(routeFromWeakestPillar("S")?.secondary).toBeUndefined();
    expect(routeFromWeakestPillar("C")?.secondary).toBeUndefined();
    expect(routeFromWeakestPillar("L")?.secondary).toBeUndefined();
  });

  it("never recommends the same person as both primary and secondary", () => {
    for (const letter of ["S", "C", "A", "L", "E"]) {
      const r = routeFromWeakestPillar(letter)!;
      if (r.secondary) expect(r.secondary.id).not.toBe(r.primary.id);
    }
  });
});
