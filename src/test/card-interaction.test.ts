import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Guards the reusable interactive-card pattern (`.card-interactive`).
 *
 * The pattern is CSS-only by design: no JavaScript, no animation library, and
 * no layout-affecting properties. The rules that matter and must not drift:
 *
 *  - Movement is transform-only, so hovering never reflows the grid.
 *  - The 1px border is reserved at rest; only its colour changes, so the card
 *    cannot grow or shrink by a pixel.
 *  - Hover is gated behind `(hover: hover) and (pointer: fine)` so touch
 *    devices never latch a stuck hover state.
 *  - `:focus-within` gives keyboard users identical feedback.
 *  - `prefers-reduced-motion` removes the movement but keeps colour and
 *    shadow, so the affordance survives.
 *
 * It also guards the component wiring: the Framer Motion entrance wrapper
 * writes an inline `transform`, which would beat a stylesheet rule. The card
 * therefore lives on an inner element, never on the animated wrapper.
 */
const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");
const engagement = readFileSync(
  resolve(process.cwd(), "src/components/home/EngagementModels.tsx"),
  "utf8",
);
const catalog = readFileSync(
  resolve(process.cwd(), "src/components/assessments/AssessmentCatalog.tsx"),
  "utf8",
);
const assessBuildLead = readFileSync(
  resolve(process.cwd(), "src/components/home/AssessBuildLead.tsx"),
  "utf8",
);

const start = css.indexOf(".card-interactive {");
/** The `.card-interactive` rules, from the opening brace through the
 *  reduced-motion override. Sliced to the end of that media block rather than
 *  a fixed character count, so adding accent hooks cannot push it out of view. */
const reduceStart = css.indexOf(
  "@media (prefers-reduced-motion: reduce)",
  start,
);
const block =
  start === -1
    ? ""
    : css.slice(start, reduceStart === -1 ? undefined : reduceStart + 320);

describe("interactive card CSS", () => {
  it("defines the pattern", () => {
    expect(start).toBeGreaterThan(-1);
    expect(block.length).toBeGreaterThan(200);
  });

  it("reserves a 1px border at rest so hover cannot resize the card", () => {
    expect(block).toContain("border: 1px solid");
  });

  it("moves with transform only — no layout properties in the transition", () => {
    const transition = block.match(/transition:\s*([\s\S]*?);/)?.[1] ?? "";
    expect(transition).toContain("transform 250ms ease-out");
    expect(transition).toContain("box-shadow 250ms ease-out");
    expect(transition).toContain("border-color 250ms ease-out");
    for (const forbidden of [
      "width",
      "height",
      "margin",
      "padding",
      "top:",
      "left:",
    ]) {
      expect(transition).not.toContain(forbidden);
    }
  });

  it("applies the specified lift, scale and gold border", () => {
    expect(block).toContain("translateY(-6px) scale(1.035)");
    expect(block).toContain("border-color: rgba(212, 160, 23");
  });

  it("deepens the shadow using the navy brand colour", () => {
    expect(block).toContain("rgba(11, 29, 51");
  });

  it("lifts the active card above its neighbours", () => {
    expect(block).toContain("z-index: 2");
  });

  it("gates hover to hover-capable fine pointers", () => {
    const hoverIndex = block.indexOf(".card-interactive:hover");
    const mediaIndex = block.indexOf(
      "@media (hover: hover) and (pointer: fine)",
    );
    expect(mediaIndex).toBeGreaterThan(-1);
    expect(hoverIndex).toBeGreaterThan(mediaIndex);
  });

  it("gives keyboard users the same feedback via focus-within", () => {
    expect(block).toContain(".card-interactive:focus-within");
  });

  it("respects prefers-reduced-motion", () => {
    expect(block).toContain("@media (prefers-reduced-motion: reduce)");
    expect(block).toContain("transform: none");
  });

  it("avoids will-change so cards are not all promoted to their own layer", () => {
    expect(block).not.toContain("will-change");
  });
});

describe("interactive card wiring", () => {
  it("keeps the animated wrapper free of card styling", () => {
    // Framer writes an inline transform on this element; a card class here
    // would be overridden and the hover effect would silently do nothing.
    expect(engagement).toContain(
      'variants={fadeUp} key={i} className="h-full"',
    );
  });

  it("applies the pattern to the four engagement model cards", () => {
    expect(engagement).toContain("card-light card-interactive group/card");
  });

  it("underlines the CTA and nudges its arrow on hover and focus", () => {
    expect(engagement).toContain("group-hover/card:underline");
    expect(engagement).toContain("group-focus-within/card:underline");
    expect(engagement).toContain("group-hover/card:translate-x-1");
    expect(engagement).toContain("group-focus-within/card:translate-x-1");
  });

  it("reuses the pattern on the actionable assessment cards", () => {
    expect(catalog).toContain("card-interactive group/card");
  });
});

describe("Assess → Build → Lead cards", () => {
  it("keeps the animated wrapper free of card styling", () => {
    expect(assessBuildLead).toContain(
      'variants={fadeUp} key={i} className="h-full"',
    );
  });

  it("applies the shared pattern to the three stage cards", () => {
    expect(assessBuildLead).toContain("card-light card-interactive");
  });

  it("wires the icon, step-number and heading accent hooks", () => {
    for (const hook of ["card-icon", "card-step", "card-heading"]) {
      expect(assessBuildLead).toContain(hook);
    }
  });

  it("does not make the informational cards focusable or clickable", () => {
    // No link/button/handler inside the stage cards: :focus-within can never
    // fire, so keyboard users are not offered a non-existent action.
    expect(assessBuildLead).not.toContain("onClick");
    expect(assessBuildLead).not.toContain("tabIndex");
    expect(assessBuildLead).not.toContain("<Link");
  });

  it("states the engagement-model distinction exactly once", () => {
    const occurrences =
      assessBuildLead
        .toLowerCase()
        .split("engagement models define how you work with us").length - 1;
    expect(occurrences).toBe(1);
  });
});
