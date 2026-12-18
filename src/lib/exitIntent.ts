/**
 * Exit-intent eligibility logic, kept pure so it can be unit tested.
 *
 * The previous implementation fired on the first `mouseout` that reported
 * `clientY <= 0`. `mouseout` bubbles from every element, so a pointer crossing
 * the top pixel row — or the browser reporting a leave during initial paint —
 * opened the dialog before the visitor had read anything. These helpers make
 * "genuine exit" explicit and require engagement first.
 */

/** Minimum foreground engagement before the dialog may arm. */
export const ENGAGEMENT_MS = 30_000;

/** Minimum cumulative upward pointer travel (px) that reads as "heading for the tab bar". */
export const MIN_UPWARD_TRAVEL = 120;

export const EXIT_INTENT_SESSION_KEY = "ymbs_exit_intent_session";
export const EXIT_INTENT_CONVERTED_KEY = "ymbs_exit_intent_converted";

/** Routes where reading and trust take priority over lead capture. */
export function isReadingRoute(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === "/insights" || path.startsWith("/insights/");
}

export interface ExitIntentGate {
  pathname: string;
  engagedMs: number;
  seenThisSession: boolean;
  converted: boolean;
  pointerFine: boolean;
  hasTouch: boolean;
  otherDialogOpen: boolean;
}

/**
 * Whether the dialog is allowed to arm on this page, for this visitor.
 * Every condition is a hard requirement — there is no partial arming.
 */
export function canArmExitIntent(gate: ExitIntentGate): boolean {
  if (isReadingRoute(gate.pathname)) return false;
  if (gate.seenThisSession) return false;
  if (gate.converted) return false;
  // Touch-only devices have no exit gesture; a scroll fallback interrupted readers.
  if (!gate.pointerFine || gate.hasTouch) return false;
  if (gate.otherDialogOpen) return false;
  if (gate.engagedMs < ENGAGEMENT_MS) return false;
  return true;
}

export interface ExitIntentSignal {
  /** `MouseEvent.relatedTarget` — null means the pointer left the document. */
  relatedTarget: EventTarget | null;
  clientY: number;
  upwardTravel: number;
}

/**
 * A genuine exit: the pointer left the document entirely at the top edge,
 * after enough deliberate upward travel to rule out a stray crossing.
 */
export function isGenuineExitIntent(
  signal: ExitIntentSignal,
  armed: boolean,
): boolean {
  if (!armed) return false;
  if (signal.relatedTarget !== null) return false;
  if (signal.clientY > 0) return false;
  return signal.upwardTravel >= MIN_UPWARD_TRAVEL;
}

/**
 * Accumulate upward pointer travel. Moving down resets the run so only a
 * continuous upward gesture toward the browser chrome counts.
 */
export function accumulateUpwardTravel(
  previousY: number,
  currentY: number,
  accumulated: number,
): number {
  if (previousY < 0) return 0;
  const delta = previousY - currentY;
  if (delta <= 0) return 0;
  return accumulated + delta;
}

type StorageKind = "local" | "session";

/** Storage access that never throws (private mode, blocked cookies, SSR). */
export function safeStorage(kind: StorageKind): Storage | null {
  try {
    return kind === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function readFlag(storage: Storage | null, key: string): boolean {
  try {
    return storage?.getItem(key) === "1";
  } catch {
    return false;
  }
}

export function writeFlag(storage: Storage | null, key: string): void {
  try {
    storage?.setItem(key, "1");
  } catch {
    /* storage unavailable — the in-memory ref still prevents duplicates */
  }
}

/** Called after a confirmed lead so the dialog never interrupts that visitor again. */
export function markExitIntentConverted(): void {
  writeFlag(safeStorage("local"), EXIT_INTENT_CONVERTED_KEY);
}
