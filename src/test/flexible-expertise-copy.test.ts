import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("YMBS flexible expertise messaging", () => {
  const hero = read("src/components/home/HeroSection.tsx");
  const fractional = read("src/components/home/FractionalModel.tsx");

  it("explains flexible support without consultant jargon in the hero card", () => {
    expect(hero).toContain('label: "Senior expertise, on your terms."');
    expect(hero).toContain(
      "The right experience for a project, ongoing guidance",
    );
    expect(hero).not.toContain('label: "Fractional engagement"');
  });

  it("presents the explanation on desktop and mobile", () => {
    // One responsive row serves every breakpoint, so the detail is rendered
    // exactly once. The earlier design shipped a desktop copy and a mobile
    // copy, which is two sources of truth for one sentence.
    expect(
      hero.split("proofPoints.map(({ icon: Icon, label }, i) => (").length - 1,
    ).toBe(1);
    expect(hero.split("{proofPoints[0].detail &&").length - 1).toBe(1);

    // The detail must not be hidden at small widths — it is the whole point of
    // the row, and mobile is where the copy matters most.
    const detail = hero.slice(hero.indexOf("{proofPoints[0].detail &&"));
    expect(detail.slice(0, 300)).not.toContain("hidden");
  });

  it("avoids unverified guarantees that YMBS has already fixed client problems", () => {
    expect(fractional).not.toContain("— and fixed them.");
    expect(fractional).toContain("Our specialists bring experience");
  });
});
