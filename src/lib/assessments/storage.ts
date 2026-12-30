/**
 * Assessment draft persistence.
 *
 * Scope, stated plainly: this is a frontend-only application. Drafts are held
 * in the visitor's own browser (sessionStorage), never on a YMBS server, and
 * they expire automatically. That is deliberate — the questionnaire must never
 * collect credentials, keys, or detailed network configurations, so there is
 * nothing in a draft that would require restricted server-side storage.
 *
 * The functions are defensive: private browsing, disabled storage, quota
 * errors, and corrupt JSON must never break the assessment, they simply fall
 * back to an in-memory draft for the current tab.
 */

import type { AnswerMap, AssessmentMode, BusinessProfile } from "./types";

const KEY_PREFIX = "ymbs.assessment.v1.";
const TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

export interface AssessmentDraft {
  assessmentId: string;
  version: string;
  mode: AssessmentMode;
  answers: AnswerMap;
  profile: BusinessProfile;
  step: number;
  updatedAt: string;
}

const memory = new Map<string, AssessmentDraft>();

function keyFor(assessmentId: string): string {
  return KEY_PREFIX + assessmentId;
}

function read(assessmentId: string): AssessmentDraft | null {
  try {
    const raw = window.sessionStorage.getItem(keyFor(assessmentId));
    if (!raw) return memory.get(assessmentId) ?? null;
    const draft = JSON.parse(raw) as AssessmentDraft;
    if (!draft || typeof draft !== "object" || !draft.answers) return null;
    if (Date.now() - Date.parse(draft.updatedAt) > TTL_MS) {
      clearDraft(assessmentId);
      return null;
    }
    return draft;
  } catch {
    return memory.get(assessmentId) ?? null;
  }
}

export function loadDraft(
  assessmentId: string,
  version: string,
): AssessmentDraft | null {
  const draft = read(assessmentId);
  if (!draft) return null;
  // A template version change invalidates the draft rather than silently
  // scoring old answers against new questions.
  if (draft.version !== version) {
    clearDraft(assessmentId);
    return null;
  }
  return draft;
}

export function saveDraft(draft: AssessmentDraft): void {
  const payload: AssessmentDraft = {
    ...draft,
    updatedAt: new Date().toISOString(),
  };
  memory.set(draft.assessmentId, payload);
  try {
    window.sessionStorage.setItem(
      keyFor(draft.assessmentId),
      JSON.stringify(payload),
    );
  } catch {
    /* storage unavailable — memory draft still works for this tab */
  }
}

export function clearDraft(assessmentId: string): void {
  memory.delete(assessmentId);
  try {
    window.sessionStorage.removeItem(keyFor(assessmentId));
  } catch {
    /* ignore */
  }
}

/** A visitor's stored business profile, reused across assessments. */
const PROFILE_KEY = "ymbs.assessment.profile";

export function loadProfile(): BusinessProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as BusinessProfile;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProfile(profile: BusinessProfile): void {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    /* ignore */
  }
}

export function clearProfile(): void {
  try {
    window.localStorage.removeItem(PROFILE_KEY);
  } catch {
    /* ignore */
  }
}
