/**
 * Shared discovery state.
 *
 * One versioned record carries what a visitor has already told us about their
 * business — selected disciplines, specific interests, diagnostic symptoms and
 * any assessment context — across `/assessments`, `/contact`, SCALE™ and future
 * onboarding. It is deliberately dependency-free so both the assessment engine
 * and the contact form can import it without a cycle.
 *
 * Storage is `sessionStorage`: the record is scoped to one browser tab, expires
 * with the tab, and never leaves the device. Nothing here is a CRM record — the
 * CRM payload is still assembled by the form at submit time.
 */

export const DISCOVERY_VERSION = 1;
export const DISCOVERY_STORAGE_KEY = "ymbs.discovery.v1";

export type DiscoverySource =
  | "assessments"
  | "assessment-results"
  | "scale"
  | "contact";

export type DiscoveryState = {
  version: typeof DISCOVERY_VERSION;
  /** Contact need ids (see src/components/contact/needsOptions.ts). */
  needs: string[];
  /** Diagnostic problem ids (see src/lib/assessments/disciplines.ts). */
  challenges: string[];
  /** Assessment the visitor completed or started, when known. */
  assessmentId?: string;
  assessmentName?: string;
  /** Preliminary score, only when the assessment produced one. */
  assessmentScore?: number;
  source?: DiscoverySource;
  updatedAt: number;
};

export type DiscoveryPatch = Partial<
  Omit<DiscoveryState, "version" | "updatedAt">
>;

const emptyState = (): DiscoveryState => ({
  version: DISCOVERY_VERSION,
  needs: [],
  challenges: [],
  updatedAt: 0,
});

/** Remove duplicates while preserving first-seen order. */
const unique = (values: readonly string[]): string[] => Array.from(new Set(values));

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

/**
 * Normalize anything read from storage into a valid state.
 *
 * Storage is user-writable and survives across deploys, so a stale or hand-edited
 * record must never crash a page or inject unknown ids into a CRM submission.
 */
export function normalizeDiscovery(raw: unknown): DiscoveryState | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  if (value.version !== DISCOVERY_VERSION) return null;

  const state = emptyState();
  state.needs = isStringArray(value.needs) ? unique(value.needs) : [];
  state.challenges = isStringArray(value.challenges)
    ? unique(value.challenges)
    : [];
  if (typeof value.assessmentId === "string") {
    state.assessmentId = value.assessmentId;
  }
  if (typeof value.assessmentName === "string") {
    state.assessmentName = value.assessmentName;
  }
  if (
    typeof value.assessmentScore === "number" &&
    Number.isFinite(value.assessmentScore)
  ) {
    state.assessmentScore = value.assessmentScore;
  }
  if (typeof value.source === "string") {
    state.source = value.source as DiscoverySource;
  }
  state.updatedAt = typeof value.updatedAt === "number" ? value.updatedAt : 0;
  return state;
}

/** Read the current record, or null when nothing has been captured yet. */
export function readDiscovery(): DiscoveryState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(DISCOVERY_STORAGE_KEY);
    if (!raw) return null;
    return normalizeDiscovery(JSON.parse(raw));
  } catch {
    // Private mode, disabled storage or corrupt JSON — treat as "no record".
    return null;
  }
}

/**
 * Merge a patch into the stored record and return the result.
 *
 * Array patches replace rather than append: the caller always sends the full
 * current selection, so replacing keeps the record equal to what the visitor
 * sees on screen and makes repeated toggles idempotent.
 */
export function saveDiscovery(patch: DiscoveryPatch): DiscoveryState {
  const current = readDiscovery() ?? emptyState();
  const next: DiscoveryState = {
    ...current,
    ...patch,
    version: DISCOVERY_VERSION,
    updatedAt: Date.now(),
  };
  if (patch.needs) next.needs = unique(patch.needs);
  if (patch.challenges) next.challenges = unique(patch.challenges);

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        DISCOVERY_STORAGE_KEY,
        JSON.stringify(next),
      );
    } catch {
      // Storage unavailable — the in-memory value is still returned so the
      // current page keeps working.
    }
  }
  return next;
}

export function clearDiscovery(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(DISCOVERY_STORAGE_KEY);
  } catch {
    /* nothing to clear */
  }
}

/**
 * Keep only ids the contact form actually offers.
 *
 * Guards against a record written by an older build whose option ids have since
 * been renamed or removed.
 */
export function filterKnownNeeds(
  needs: readonly string[],
  knownIds: readonly string[],
): string[] {
  const known = new Set(knownIds);
  return unique(needs).filter((id) => known.has(id));
}

/**
 * Human-readable summary of carried context, used as a prefix on the CRM
 * inquiry message so an advisor sees what the visitor already told us.
 */
export function describeDiscovery(state: DiscoveryState | null): string {
  if (!state) return "";
  const parts: string[] = [];
  if (state.assessmentName) {
    parts.push(
      state.assessmentScore === undefined
        ? `Started ${state.assessmentName}`
        : `Completed ${state.assessmentName} (preliminary score ${state.assessmentScore}/100)`,
    );
  }
  if (state.challenges.length > 0) {
    parts.push(`Reported symptoms: ${state.challenges.join(", ")}`);
  }
  return parts.join(". ");
}
