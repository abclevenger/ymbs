import { describe, expect, it } from "vitest";
import { resolvePreselectedNeed } from "@/lib/contactPreselect";

const NEED_IDS = [
  "operations",
  "technology",
  "leadership",
  "communications",
  "strategic-messaging",
  "website",
  "seo",
  "general",
];

describe("contact service preselection", () => {
  it("maps the strategic messaging slug to the form option", () => {
    expect(resolvePreselectedNeed("strategic-messaging", NEED_IDS)).toBe(
      "strategic-messaging",
    );
  });

  it("keeps the legacy need=communications links working", () => {
    expect(resolvePreselectedNeed("communications", NEED_IDS)).toBe(
      "communications",
    );
  });

  it("is case and whitespace tolerant", () => {
    expect(resolvePreselectedNeed("  Strategic-Messaging ", NEED_IDS)).toBe(
      "strategic-messaging",
    );
  });

  it("returns null when no service value is supplied", () => {
    expect(resolvePreselectedNeed(null, NEED_IDS)).toBeNull();
    expect(resolvePreselectedNeed(undefined, NEED_IDS)).toBeNull();
    expect(resolvePreselectedNeed("   ", NEED_IDS)).toBeNull();
  });

  it("ignores unrecognized values so the form keeps its default", () => {
    expect(resolvePreselectedNeed("not-a-service", NEED_IDS)).toBeNull();
  });

  it("ignores slugs that map to an option the form does not offer", () => {
    expect(
      resolvePreselectedNeed("strategic-messaging", ["operations"]),
    ).toBeNull();
  });
});
