import { DIAGNOSTIC_PROBLEMS } from "@/lib/assessments/disciplines";
import { NEEDS_IDS, NEEDS_OPTIONS } from "@/components/contact/needsOptions";

/**
 * Shared, versioned discovery session.
 *
 * The assessments page and Get Clarity are two views of the same conversation:
 * a visitor names symptoms on one page and should not have to re-enter them on
 * the other. This module is the single place that state lives, so neither page
 * owns a private copy of the other's answers.
 *
 * Storage is `sessionStorage`: the state is useful for the length of a visit,
 * not beyond it, and nothing here is sensitive enough to warrant persistence.
 * Every access is wrapped — private-mode browsers and blocked storage must not
 * throw into a render.
 */
export const DISCOVERY_VERSION = 1;
const STORAGE_KEY = "ymbs.discovery";

export interface OrgProfile {
  orgType: string;
  orgSize: string;
  urgency: string;
  outcomes: string[];
  context: string;
}

export const EMPTY_ORG: OrgProfile = {
  orgType: "",
  orgSize: "",
  urgency: "",
  outcomes: [],
  context: "",
};

/** Assessment result carried into the consultation request, where authorized. */
export interface DiscoveryAssessmentContext {
  assessmentId: string;
  assessmentName: string;
  score: number | null;
  href: string | null;
  completedAt: string;
}

export interface DiscoveryState {
  version: number;
  /** Symptom ids from DIAGNOSTIC_PROBLEMS (assessments page). */
  challenges: string[];
  /** Contact-form need ids (Get Clarity). */
  needs: string[];
  org: OrgProfile;
  assessment: DiscoveryAssessmentContext | null;
  updatedAt: string;
}

export const EMPTY_DISCOVERY: DiscoveryState = {
  version: DISCOVERY_VERSION,
  challenges: [],
  needs: [],
  org: EMPTY_ORG,
  assessment: null,
  updatedAt: "",
};

const CHALLENGE_IDS = new Set(DIAGNOSTIC_PROBLEMS.map((p) => p.id));
const NEED_ID_SET = new Set(NEEDS_IDS);
const PRIMARY_NEED_IDS = new Set(
  NEEDS_OPTIONS.filter((o) => o.tier === "primary").map((o) => o.id),
);

/**
 * Symptom → area of help.
 *
 * A symptom is more specific than a discipline, so several symptoms can land on
 * the same area. The map is deliberately one-directional: it seeds the contact
 * form, it never rewrites the visitor's own selections.
 */
const CHALLENGE_TO_NEEDS: Record<string, string[]> = {
  "not-sure": ["not-sure"],
  workflows: ["operations"],
  "follow-up": ["operations", "crm-automation"],
  tools: ["technology"],
  security: ["technology", "cybersecurity"],
  downtime: ["technology"],
  cost: ["technology"],
  visibility: ["seo"],
  messaging: ["communications", "strategic-messaging"],
  decisions: ["leadership"],
  growth: ["operations", "leadership"],
};

/** Translate selected symptoms into contact-form areas of help. */
export function challengesToNeeds(challengeIds: string[]): string[] {
  const out: string[] = [];
  for (const id of challengeIds) {
    for (const need of CHALLENGE_TO_NEEDS[id] ?? []) {
      if (NEED_ID_SET.has(need) && !out.includes(need)) out.push(need);
    }
  }
  return out;
}

/** Union of need lists, order preserved, unknown ids dropped. */
export function mergeNeeds(...lists: string[][]): string[] {
  const out: string[] = [];
  for (const list of lists) {
    for (const id of list) {
      if (NEED_ID_SET.has(id) && !out.includes(id)) out.push(id);
    }
  }
  return out;
}

function stringArray(value: unknown, allowed?: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") continue;
    if (allowed && !allowed.has(item)) continue;
    if (!out.includes(item)) out.push(item);
  }
  return out;
}

function sanitizeOrg(value: unknown): OrgProfile {
  if (!value || typeof value !== "object") return EMPTY_ORG;
  const raw = value as Record<string, unknown>;
  return {
    orgType: typeof raw.orgType === "string" ? raw.orgType : "",
    orgSize: typeof raw.orgSize === "string" ? raw.orgSize : "",
    urgency: typeof raw.urgency === "string" ? raw.urgency : "",
    outcomes: stringArray(raw.outcomes),
    context: typeof raw.context === "string" ? raw.context.slice(0, 2000) : "",
  };
}

function sanitizeAssessment(value: unknown): DiscoveryAssessmentContext | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  if (
    typeof raw.assessmentId !== "string" ||
    typeof raw.assessmentName !== "string"
  ) {
    return null;
  }
  return {
    assessmentId: raw.assessmentId,
    assessmentName: raw.assessmentName,
    score:
      typeof raw.score === "number" && Number.isFinite(raw.score)
        ? raw.score
        : null,
    href: typeof raw.href === "string" ? raw.href : null,
    completedAt: typeof raw.completedAt === "string" ? raw.completedAt : "",
  };
}

/**
 * Coerce anything read back from storage into a valid state.
 *
 * A stale payload from an older build must degrade to "no discovery yet", never
 * to a half-populated form: unknown ids are dropped and a version mismatch
 * discards the record.
 */
function sanitize(value: unknown): DiscoveryState {
  if (!value || typeof value !== "object") return EMPTY_DISCOVERY;
  const raw = value as Record<string, unknown>;
  if (raw.version !== DISCOVERY_VERSION) return EMPTY_DISCOVERY;
  return {
    version: DISCOVERY_VERSION,
    challenges: stringArray(raw.challenges, CHALLENGE_IDS),
    needs: stringArray(raw.needs, NEED_ID_SET),
    org: sanitizeOrg(raw.org),
    assessment: sanitizeAssessment(raw.assessment),
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : "",
  };
}

function storage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function readDiscovery(): DiscoveryState {
  const store = storage();
  if (!store) return EMPTY_DISCOVERY;
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_DISCOVERY;
    return sanitize(JSON.parse(raw));
  } catch {
    return EMPTY_DISCOVERY;
  }
}

export function writeDiscovery(next: DiscoveryState): DiscoveryState {
  const store = storage();
  if (!store) return next;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Quota or blocked storage — the in-memory state still works for this page.
  }
  return next;
}

export function updateDiscovery(
  patch: Partial<Omit<DiscoveryState, "version" | "updatedAt">>,
): DiscoveryState {
  const current = readDiscovery();
  return writeDiscovery({
    ...current,
    ...patch,
    version: DISCOVERY_VERSION,
    updatedAt: new Date().toISOString(),
  });
}

export function clearDiscovery(): void {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

/**
 * Contact URL that carries the discovery session forward.
 *
 * The `service` parameter is the existing preselection contract, so a visitor
 * arriving from an assessment lands on the form with the right area already
 * chosen — no new query format, no second source of truth.
 */
export function discoveryContactHref(needs?: string[]): string {
  const list = needs ?? readDiscovery().needs;
  const primary = list.find((id) => PRIMARY_NEED_IDS.has(id));
  return primary
    ? `/contact?service=${encodeURIComponent(primary)}`
    : "/contact";
}
