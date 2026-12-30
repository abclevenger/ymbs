/**
 * Cross-page discovery handoff.
 *
 * The assessments hub and the Get Clarity form are two doors into the same
 * conversation. When a visitor picks challenges on `/assessments` and then asks
 * for a consultation, the selections travel with them so they are never asked
 * the same question twice.
 *
 * Storage is `sessionStorage` (per-tab, cleared when the tab closes) and holds
 * only need ids — no contact details, no assessment answers.
 */

const KEY = "ymbs.discovery.needs";

function safeStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    // Storage can throw in private modes or when blocked by policy.
    return null;
  }
}

/** Persist the visitor's selected need ids for the next page. */
export function writeDiscoveryNeeds(ids: string[]): void {
  const storage = safeStorage();
  if (!storage) return;
  try {
    storage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // Non-fatal: the form still works without the handoff.
  }
}

/** Read and clear the handoff. Returns [] when nothing was stored. */
export function takeDiscoveryNeeds(): string[] {
  const storage = safeStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(KEY);
    storage.removeItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
}
