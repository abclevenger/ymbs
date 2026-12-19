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
const layout = readFileSync(
  resolve(process.cwd(), "src/components/layout/Layout.tsx"),
  "utf8",
);

describe("chat widget accent", () => {
  it("is mounted once in the global layout", () => {
    expect(layout).toContain("ChatWidgetAccent");
    expect(layout.match(/<ChatWidgetAccent \/>/g)?.length).toBe(1);
  });

  it("targets the launcher bubble inside the widget shadow root", () => {
    expect(accent).toContain(".lc_text-widget--bubble");
    expect(accent).toContain("shadowRoot");
    expect(accent).toContain("appendChild(style)");
  });

  it("draws the ring with brand gold and box-shadow, not a border", () => {
    // hsl(41, 80%, 46%) is --primary, the brand gold used on navy.
    expect(accent).toContain("hsl(41, 80%, 46%)");
    expect(accent).toContain("box-shadow");
    // A border would shrink the icon inside the fixed 58px circle.
    expect(accent).not.toContain("border:");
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
