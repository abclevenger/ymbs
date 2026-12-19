import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";

const read = (path: string) => readFileSync(join(process.cwd(), path), "utf-8");

describe("Chat launcher gold accent", () => {
  const source = read("src/components/ChatWidgetAccent.tsx");
  const css = source.slice(source.indexOf("function accentCss"));

  it("is mounted once, globally, so the launcher is styled on every route", () => {
    expect(read("src/App.tsx")).toContain("<ChatWidgetAccent />");
    expect(read("src/components/layout/Layout.tsx")).not.toContain(
      "ChatWidgetAccent",
    );
  });

  it("styles the launcher inside the widget's shadow root", () => {
    expect(source).toContain("shadowRoot");
    expect(css).toContain(".lc_text-widget--bubble");
    expect(css).toContain("box-shadow");
    expect(css).toContain("!important");
  });

  it("derives the ring colour from the brand gold design token", () => {
    expect(source).toContain("--primary");
    expect(css).not.toMatch(/#[0-9a-f]{6}/i);
  });

  it("scopes the stylesheet to the shadow root instead of the document head", () => {
    expect(source).toContain("root.appendChild(style)");
    expect(source).not.toContain("document.head");
  });

  it("never blocks the launcher from opening the conversation", () => {
    expect(source).not.toContain("pointer-events: none");
    expect(source).not.toContain("preventDefault");
    expect(source).not.toContain("stopPropagation");
  });
});
