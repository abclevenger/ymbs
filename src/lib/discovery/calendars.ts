/**
 * Centralized consultation calendar routing.
 *
 * One registry decides which booking calendar a visitor is offered, based on the
 * needs they selected or the assessment they completed. No component may embed a
 * calendar id: everything resolves through `CALENDAR_IDS` below, so a calendar can
 * be swapped or temporarily disabled in one place.
 *
 * Two rules the UI depends on:
 *
 * 1. A conversation request is not an appointment. Submitting Get Clarity only
 *    creates a request; scheduling is a separate, optional step.
 * 2. Nothing here may claim a booking exists. `bookable` only means "a calendar id
 *    is configured and an embed can be shown" — the calendar itself confirms the
 *    time.
 */

import {
  executives,
  type Executive,
  type ExecutiveId,
} from "@/lib/scaleRouting";
import { routeFromNeeds } from "@/lib/discovery/routing";

export type CalendarKey =
  | "get-clarity"
  | "operations"
  | "technology"
  | "communications"
  | "leadership"
  | "scale"
  | "cybersecurity"
  | "technology-assessment"
  | "seo"
  | "system-health";

export type CalendarStatus =
  "configured" | "requires-configuration" | "requires-creation";

/**
 * Approved calendar ids for this CRM location.
 *
 * This is the only place a booking calendar id may appear in the codebase.
 * Leave a key out until that calendar has been approved and its id confirmed;
 * the UI then falls back to a conversation request instead of showing a broken
 * embed. See docs/website-transformation/CALENDAR-ROUTING-INVENTORY.md.
 */
export const CALENDAR_IDS: Partial<Record<CalendarKey, string>> = {
  // "get-clarity": "<approved calendar id>",
  // operations: "<approved calendar id>",
  // technology: "<approved calendar id>",
  // communications: "<approved calendar id>",
  // leadership: "<approved calendar id>",
  // scale: "<approved calendar id>",
  // cybersecurity: "<approved calendar id>",
  // "technology-assessment": "<approved calendar id>",
  // seo: "<approved calendar id>",
  // "system-health": "<approved calendar id>",
};

interface CalendarSeed {
  key: CalendarKey;
  label: string;
  purpose: string;
  /** Executive who hosts the conversation, or null for the shared intake calendar. */
  ownerId: ExecutiveId | null;
  /** Meeting length in minutes. Null until the owner approves a duration. */
  durationMinutes: number | null;
  /** Where this calendar is offered. */
  usedBy: string[];
  /** Status to report while no calendar id is configured. */
  pending: Exclude<CalendarStatus, "configured">;
}

const SEEDS: CalendarSeed[] = [
  {
    key: "get-clarity",
    label: "Get Clarity discovery call",
    purpose:
      "Shared intake calendar for cross-disciplinary, uncertain, or unassigned inquiries.",
    ownerId: null,
    durationMinutes: 30,
    usedBy: ["/contact (default)", "/assessments (unsure)"],
    pending: "requires-configuration",
  },
  {
    key: "operations",
    label: "Operations conversation",
    purpose:
      "Operational readiness, process, governance, and fractional COO work.",
    ownerId: "thania",
    durationMinutes: 30,
    usedBy: ["/contact (operations)", "operational readiness assessment"],
    pending: "requires-configuration",
  },
  {
    key: "technology",
    label: "Technology conversation",
    purpose: "Technology strategy, CRM, automation, and infrastructure work.",
    ownerId: "ashley",
    durationMinutes: 30,
    usedBy: ["/contact (technology)", "technology assessment"],
    pending: "requires-configuration",
  },
  {
    key: "communications",
    label: "Communications conversation",
    purpose: "Messaging, executive communications, and reputation work.",
    ownerId: "michelle",
    durationMinutes: 30,
    usedBy: [
      "/contact (communications)",
      "communications readiness assessment",
    ],
    pending: "requires-configuration",
  },
  {
    key: "leadership",
    label: "Leadership conversation",
    purpose:
      "Leadership alignment, strategic planning, and executive advisory.",
    ownerId: "nestor",
    durationMinutes: 30,
    usedBy: ["/contact (leadership)", "leadership alignment assessment"],
    pending: "requires-configuration",
  },
  {
    key: "scale",
    label: "SCALE™ results review",
    purpose:
      "Walk through SCALE™ pillar scores and agree on the first priority.",
    ownerId: null,
    durationMinutes: 45,
    usedBy: ["/scale/assessment results"],
    pending: "requires-creation",
  },
  {
    key: "cybersecurity",
    label: "Cybersecurity review",
    purpose: "Review cyber readiness findings and agree on remediation order.",
    ownerId: "ashley",
    durationMinutes: 30,
    usedBy: ["/assessments/cyber-readiness results"],
    pending: "requires-creation",
  },
  {
    key: "technology-assessment",
    label: "Technology assessment review",
    purpose: "Review technology assessment findings and scope next steps.",
    ownerId: "ashley",
    durationMinutes: 30,
    usedBy: ["/assessments/technology results"],
    pending: "requires-creation",
  },
  {
    key: "seo",
    label: "Visibility review",
    purpose: "Review SEO and visibility findings and agree on priorities.",
    ownerId: "ashley",
    durationMinutes: 30,
    usedBy: ["/assessments/seo results"],
    pending: "requires-creation",
  },
  {
    key: "system-health",
    label: "System health review",
    purpose: "Review system health findings across disciplines.",
    ownerId: null,
    durationMinutes: 30,
    usedBy: ["/assessments/system-health results"],
    pending: "requires-creation",
  },
];

export interface CalendarDefinition {
  key: CalendarKey;
  label: string;
  purpose: string;
  ownerId: ExecutiveId | null;
  /** Resolved from the advisory registry, never hard-coded in UI. */
  owner: Executive | null;
  calendarId: string | null;
  status: CalendarStatus;
  durationMinutes: number | null;
  usedBy: string[];
}

export const CALENDARS: CalendarDefinition[] = SEEDS.map((seed) => {
  const calendarId = CALENDAR_IDS[seed.key] ?? null;
  return {
    key: seed.key,
    label: seed.label,
    purpose: seed.purpose,
    ownerId: seed.ownerId,
    owner: seed.ownerId ? executives[seed.ownerId] : null,
    calendarId,
    status: calendarId ? "configured" : seed.pending,
    durationMinutes: seed.durationMinutes,
    usedBy: seed.usedBy,
  };
});

const byKey = new Map<CalendarKey, CalendarDefinition>(
  CALENDARS.map((calendar) => [calendar.key, calendar]),
);

export function getCalendar(key: CalendarKey): CalendarDefinition {
  const calendar = byKey.get(key);
  if (!calendar) throw new Error(`Unknown consultation calendar: ${key}`);
  return calendar;
}

/** Executive id → the calendar that executive hosts. */
const ownerCalendar: Record<ExecutiveId, CalendarKey> = {
  thania: "operations",
  ashley: "technology",
  michelle: "communications",
  nestor: "leadership",
};

/** Assessment id → the calendar offered after results. */
const assessmentCalendars: Record<string, CalendarKey> = {
  scale: "scale",
  cybersecurity: "cybersecurity",
  technology: "technology-assessment",
  seo: "seo",
  "system-health": "system-health",
};

export interface CalendarResolution {
  calendar: CalendarDefinition;
  /** Advisor who will lead the conversation, when one is assigned. */
  advisor: Executive | null;
  /** Plain-language explanation of why this calendar was chosen. */
  reason: string;
  /** True only when a calendar id is configured; never implies a confirmed time. */
  bookable: boolean;
}

function resolve(
  key: CalendarKey,
  reason: string,
  advisor?: Executive | null,
): CalendarResolution {
  const calendar = getCalendar(key);
  return {
    calendar,
    advisor: advisor ?? calendar.owner,
    reason,
    bookable: Boolean(calendar.calendarId),
  };
}

/**
 * Resolve the calendar for a set of selected needs.
 *
 * Cross-disciplinary or "not sure" selections go to the shared intake calendar:
 * routing those to one advisor's personal calendar would misrepresent who the
 * visitor will actually meet.
 */
export function calendarForNeeds(selected: string[]): CalendarResolution {
  const routing = routeFromNeeds(selected);
  const crossDisciplinary = routing.secondary.length > 0;

  if (!routing.primary || routing.needsDiagnosis || crossDisciplinary) {
    return resolve(
      "get-clarity",
      routing.reason ||
        "We'll match you with the right advisor before the first conversation.",
      routing.primary,
    );
  }

  return resolve(
    ownerCalendar[routing.primary.id],
    routing.reason,
    routing.primary,
  );
}

/** Resolve the calendar offered after a specific assessment. */
export function calendarForAssessment(
  assessmentId: string,
): CalendarResolution | null {
  const key = assessmentCalendars[assessmentId];
  if (!key) return null;
  return resolve(
    key,
    "A specialist reviews your results before the conversation, so the time is spent on next steps.",
  );
}

/** Booking embed URL for a configured calendar. */
export function buildEmbedUrl(calendarId: string): string {
  return `https://api.leadconnectorhq.com/widget/booking/${encodeURIComponent(
    calendarId,
  )}`;
}

export const CALENDAR_STATUS_LABELS: Record<CalendarStatus, string> = {
  configured: "Configured",
  "requires-configuration": "Requires configuration",
  "requires-creation": "Requires creation",
};
