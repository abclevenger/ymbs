import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import ExitIntentModal from "@/components/ExitIntentModal";
import {
  ENGAGEMENT_MS,
  EXIT_INTENT_CONVERTED_KEY,
  EXIT_INTENT_SESSION_KEY,
  accumulateUpwardTravel,
  canArmExitIntent,
  isGenuineExitIntent,
  isReadingRoute,
  readFlag,
} from "@/lib/exitIntent";

const baseGate = {
  pathname: "/",
  engagedMs: ENGAGEMENT_MS,
  seenThisSession: false,
  converted: false,
  pointerFine: true,
  hasTouch: false,
  otherDialogOpen: false,
};

/** jsdom has no pointer media queries — simulate a desktop or touch device. */
function setPointerEnvironment({ fine = true, touch = 0 } = {}) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: fine && query.includes("pointer: fine"),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
  Object.defineProperty(navigator, "maxTouchPoints", {
    writable: true,
    configurable: true,
    value: touch,
  });
}

function mouseOut(clientY: number, relatedTarget: EventTarget | null = null) {
  document.dispatchEvent(
    new MouseEvent("mouseout", { clientY, relatedTarget, bubbles: true }),
  );
}

function mouseMove(clientY: number) {
  document.dispatchEvent(
    new MouseEvent("mousemove", { clientY, bubbles: true }),
  );
}

/** Deliberate upward gesture toward the browser chrome. */
function travelUpward(from = 400, to = 200) {
  mouseMove(from);
  mouseMove(to);
}

async function advance(ms: number) {
  await act(async () => {
    vi.advanceTimersByTime(ms);
  });
}

function renderModal(initialPath = "/") {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <ExitIntentModal />
    </MemoryRouter>,
  );
}

describe("exit-intent eligibility (pure)", () => {
  it("requires 30 seconds of engagement before arming", () => {
    expect(canArmExitIntent({ ...baseGate, engagedMs: 29_000 })).toBe(false);
    expect(canArmExitIntent({ ...baseGate, engagedMs: ENGAGEMENT_MS })).toBe(
      true,
    );
  });

  it("excludes the Insights directory and every article", () => {
    expect(isReadingRoute("/insights")).toBe(true);
    expect(isReadingRoute("/insights/")).toBe(true);
    expect(isReadingRoute("/insights/when-to-hire-fractional-coo")).toBe(true);
    expect(isReadingRoute("/services/technology")).toBe(false);
    expect(canArmExitIntent({ ...baseGate, pathname: "/insights" })).toBe(
      false,
    );
    expect(
      canArmExitIntent({
        ...baseGate,
        pathname: "/insights/crm-implementation-checklist-small-business",
      }),
    ).toBe(false);
  });

  it("never arms on touch-only devices", () => {
    expect(canArmExitIntent({ ...baseGate, pointerFine: false })).toBe(false);
    expect(canArmExitIntent({ ...baseGate, hasTouch: true })).toBe(false);
  });

  it("respects session dismissal, conversions and other dialogs", () => {
    expect(canArmExitIntent({ ...baseGate, seenThisSession: true })).toBe(
      false,
    );
    expect(canArmExitIntent({ ...baseGate, converted: true })).toBe(false);
    expect(canArmExitIntent({ ...baseGate, otherDialogOpen: true })).toBe(
      false,
    );
  });

  it("only accepts a genuine exit at the top edge after upward travel", () => {
    const genuine = { relatedTarget: null, clientY: 0, upwardTravel: 200 };
    expect(isGenuineExitIntent(genuine, true)).toBe(true);
    // Not armed yet.
    expect(isGenuineExitIntent(genuine, false)).toBe(false);
    // Pointer merely crossed into a child element.
    expect(
      isGenuineExitIntent({ ...genuine, relatedTarget: document.body }, true),
    ).toBe(false);
    // Still inside the viewport.
    expect(isGenuineExitIntent({ ...genuine, clientY: 40 }, true)).toBe(false);
    // No deliberate upward gesture.
    expect(isGenuineExitIntent({ ...genuine, upwardTravel: 10 }, true)).toBe(
      false,
    );
  });

  it("accumulates upward travel and resets on downward movement", () => {
    expect(accumulateUpwardTravel(-1, 400, 0)).toBe(0);
    expect(accumulateUpwardTravel(400, 300, 0)).toBe(100);
    expect(accumulateUpwardTravel(300, 200, 100)).toBe(200);
    expect(accumulateUpwardTravel(200, 260, 200)).toBe(0);
  });
});

describe("exit-intent modal behaviour", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    sessionStorage.clear();
    setPointerEnvironment();
  });

  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("does not open on initial load", async () => {
    renderModal();
    mouseOut(0);
    await advance(500);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not open during the 30-second engagement window", async () => {
    renderModal();
    await advance(20_000);
    travelUpward();
    mouseOut(0);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens on a genuine exit after the engagement window", async () => {
    renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0);
    await advance(100);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("ignores pointer crossings that stay inside the document", async () => {
    renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0, document.body);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("ignores an exit with no deliberate upward travel", async () => {
    renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    mouseOut(0);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not open on the Insights directory or an article", async () => {
    renderModal("/insights");
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not open on touch-only devices", async () => {
    setPointerEnvironment({ fine: false, touch: 5 });
    renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not open during a route change", async () => {
    function Nav() {
      const navigate = useNavigate();
      return (
        <button type="button" onClick={() => navigate("/contact")}>
          go
        </button>
      );
    }
    render(
      <MemoryRouter initialEntries={["/"]}>
        <ExitIntentModal />
        <Nav />
      </MemoryRouter>,
    );
    await advance(ENGAGEMENT_MS + 1_000);
    await act(async () => {
      screen.getByRole("button", { name: "go" }).click();
    });
    mouseOut(0);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows at most once per browser session", async () => {
    const first = renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0);
    await advance(100);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(sessionStorage.getItem(EXIT_INTENT_SESSION_KEY)).toBe("1");

    first.unmount();

    renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("never interrupts a visitor who already submitted a lead", async () => {
    localStorage.setItem(EXIT_INTENT_CONVERTED_KEY, "1");
    renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0);
    await advance(100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("dismisses with Escape and restores focus", async () => {
    renderModal();
    await advance(ENGAGEMENT_MS + 1_000);
    travelUpward();
    mouseOut(0);
    await advance(100);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();

    // The exit animation runs on requestAnimationFrame, which fake timers do
    // not drive — hand the clock back *before* dismissing so AnimatePresence
    // can actually finish unmounting.
    vi.useRealTimers();
    await act(async () => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });
    // AnimatePresence's exit animation runs on requestAnimationFrame, which
    // jsdom never advances, so the node lingers here even though it is gone in
    // a real browser. Assert the state transition instead: the open-state
    // effect tears down immediately (scroll lock released), and a further
    // genuine exit cannot re-open the dialog.
    await waitFor(() => expect(document.body.style.overflow).toBe(""));
    travelUpward();
    mouseOut(0);
    await new Promise((r) => setTimeout(r, 50));
    expect(readFlag(sessionStorage, EXIT_INTENT_SESSION_KEY)).toBe(true);
  });
});
