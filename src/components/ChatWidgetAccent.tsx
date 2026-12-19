import { useEffect } from "react";

/**
 * Gives the third-party chat launcher a brand-gold ring.
 *
 * The launcher is a navy bubble (#0B1D33) sitting on navy page sections, so it
 * visually disappears into the background. The widget renders its bubble inside
 * an open shadow root, which page-level CSS cannot reach, and it exposes no
 * ::part() hooks — so the only supported way to restyle it is to append a
 * stylesheet to that shadow root.
 *
 * The ring is drawn with box-shadow rather than border: the bubble is a fixed
 * 58px circle, and a border would shrink the icon inside it. A shadow ring adds
 * no layout, so nothing shifts and nothing is clipped (the bubble sits 20px from
 * the viewport edge, the halo extends 7px).
 *
 * The widget mounts lazily (first interaction, or a 10s fallback) and repaints
 * its bubble several times, so this watches the document for the host element
 * and re-applies the sheet if the shadow root is ever rebuilt.
 */

/** Brand gold, read from the design token so the ring tracks the palette. */
function goldToken(): string {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--primary")
    .trim();
  // --primary is stored as raw HSL channels, e.g. "41 80% 46%".
  return /^\d+(\.\d+)?\s+\d+(\.\d+)?%\s+\d+(\.\d+)?%$/.test(raw)
    ? `hsl(${raw})`
    : "hsl(41 80% 46%)";
}

function accentCss(gold: string): string {
  return `
.lc_text-widget--bubble {
  box-shadow:
    0 0 0 3px ${gold},
    0 0 0 7px color-mix(in srgb, ${gold} 22%, transparent),
    0 10px 24px hsla(215, 56%, 8%, 0.45) !important;
}
.lc_text-widget--bubble:hover,
.lc_text-widget--bubble:focus-visible {
  box-shadow:
    0 0 0 3px color-mix(in srgb, ${gold} 82%, white),
    0 0 0 8px color-mix(in srgb, ${gold} 28%, transparent),
    0 12px 28px hsla(215, 56%, 8%, 0.5) !important;
}
.lc_text-widget--bubble:focus-visible {
  outline: 2px solid color-mix(in srgb, ${gold} 82%, white);
  outline-offset: 5px;
}
`;
}

const MARKER = "data-ymbs-chat-accent";

function decorate(host: Element): boolean {
  const root = (host as HTMLElement).shadowRoot;
  if (!root) return false;
  if (root.querySelector(`style[${MARKER}]`)) return true;
  const style = document.createElement("style");
  style.setAttribute(MARKER, "");
  style.textContent = accentCss(goldToken());
  root.appendChild(style);
  return true;
}

export default function ChatWidgetAccent() {
  useEffect(() => {
    const decorated = new WeakSet<Element>();

    const scan = () => {
      document.querySelectorAll("chat-widget").forEach((host) => {
        if (!decorate(host)) return;
        if (decorated.has(host)) return;
        decorated.add(host);
        // Re-apply if the widget rebuilds its shadow root contents.
        const root = (host as HTMLElement).shadowRoot;
        if (!root) return;
        new MutationObserver(() => decorate(host)).observe(root, {
          childList: true,
        });
      });
    };

    scan();
    const observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return null;
}
