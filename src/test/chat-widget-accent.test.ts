import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Guards the gold ring on the third-party chat launcher.
 *
 * The launcher is a navy bubble on navy page sections, so it disappears into
 * the background. Its bubble lives in an open shadow root that page CSS cannot
 * reach and it exposes no ::part() hooks, so the accent has to be injected into
 * that shadow root. These assertions keep the accent wired up and keep it
 * brand-gold rather than an arbitrary colour.
 */
const accent = readFileSync(
  resolve(process.cwd(), "src/components/ChatWidgetAccent.tsx"),
  "utf8",
);
const app = readFileSync(resolve(process.cwd(), "src/App.tsx"), "utf8");

describe("chat widget accent", () => {
  it("is mounted exactly once in the app shell", () => {
    expect(app).toContain("ChatWidgetAccent");
    expect(app.match(/<ChatWidgetAccent \/>/g)?.length).toBe(1);
  });

  it("targets the launcher bubble inside the widget shadow root", () => {
    expect(accent).toContain(".lc_text-widget--bubble");
    expect(accent).toContain("shadowRoot");
    expect(accent).toContain("appendChild(style)");
  });

  it("draws the ring with brand gold and box-shadow, not a border", () => {
    // hsl(41 80% 46%) is --primary, the brand gold used on navy. Accept either
    // the comma or space separated form so the assertion tracks the colour,
    // not the CSS syntax of the day.
    expect(accent).toMatch(/hsl\(\s*41[,\s]+80%[,\s]+46%\s*\)/);
    expect(accent).toContain("box-shadow");
    // A border would shrink the icon inside the fixed 58px circle. Check the
    // injected stylesheet itself — the doc comment above it mentions "border:".
    const css = accent.slice(accent.indexOf("function accentCss"));
    expect(css).not.toContain("border:");
  });

  it("keeps a visible focus indicator for keyboard users", () => {
    expect(accent).toContain(":focus-visible");
    expect(accent).toContain("outline-offset");
  });

  it("re-applies the sheet if the widget rebuilds its shadow root", () => {
    expect(accent).toContain("MutationObserver");
    expect(accent).toContain("data-ymbs-chat-accent");
  });
});
