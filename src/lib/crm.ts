// Centralized CRM submission utility for Lead Connector (external-tracking/events).
// Every form on the site MUST route through `submitLead` so that:
//   - credentials live in one place
//   - the field map is declared once
//   - errors are never silently swallowed
//   - success is only returned when the CRM actually accepts the request

import { buildAttributionPayload } from "@/lib/attribution";
import { markExitIntentConverted } from "@/lib/exitIntent";

// ---------------------------------------------------------------------------
// Configuration (public, browser-side tracking credentials)
// ---------------------------------------------------------------------------
const CRM_ENDPOINT =
  "https://backend.leadconnectorhq.com/external-tracking/events";
const TRACKING_ID = "tk_0c9cb01afb344d2cb49ff2c3af4fb9ba";
const LOCATION_ID = "Qox9LgP4rnP1Zvis428l";
const API_VERSION = "2021-07-28";

// ---------------------------------------------------------------------------
// Central field map
// ---------------------------------------------------------------------------
// Standard Contact fields use plain keys. Custom fields use the `contact.*`
// convention already established in the app. Fields marked
// REQUIRES_CRM_FIELD_CONFIRMATION are new custom fields that must be created
// in the CRM location before they will populate — see FORM_AUDIT_AFTER_FIX.md.
// ---------------------------------------------------------------------------
export const CRM_FIELDS = {
  // Standard fields
  firstName: "first_name",
  lastName: "last_name",
  email: "email",
  phone: "phone",
  organization: "organization",

  // Contact form
  inquiryMessage: "contact.inquiry_message", // REQUIRES_CRM_FIELD_CONFIRMATION
  selectedNeeds: "contact.selected_needs", // REQUIRES_CRM_FIELD_CONFIRMATION

  // Executive Readiness
  executiveReadinessType: "contact.executive_readiness_type", // REQUIRES_CRM_FIELD_CONFIRMATION
  executiveReadinessScenario: "contact.executive_readiness_scenario", // REQUIRES_CRM_FIELD_CONFIRMATION
  executiveReadinessDate: "contact.executive_readiness_target_date", // REQUIRES_CRM_FIELD_CONFIRMATION

  // SCALE assessment — registered custom fields (IDs from CRM location Qox9LgP4rnP1Zvis428l)
  scaleScore: "NwWqffKEn8vxG07oj8T2",
  scaleStructureScore: "0Zsw4UlMjYSMXymuw5Uz",
  scaleCultureScore: "FeNTIPS1k10EjBiOvgVw",
  scaleAlignmentScore: "ZLJURnFP4llENc8kCZUZ",
  scaleLiabilityGovernanceScore: "LvPzihNTrjT2jEgA8GwH",
  scaleExecutionScore: "0W8c85WlI7mHxdEBW6Mq",
  scaleAnswers: "A4xFZ7sRUJwl8ygRCSB5",

  // Assessment scores
  cyberScore: "contact.cyber_score", // REQUIRES_CRM_FIELD_CONFIRMATION
  cyberAnswers: "contact.cyber_answers", // REQUIRES_CRM_FIELD_CONFIRMATION
  seoScore: "contact.seo_score", // REQUIRES_CRM_FIELD_CONFIRMATION
  seoAnswers: "contact.seo_answers", // REQUIRES_CRM_FIELD_CONFIRMATION
  technologyScore: "contact.technology_score", // REQUIRES_CRM_FIELD_CONFIRMATION
  technologyAnswers: "contact.technology_answers", // REQUIRES_CRM_FIELD_CONFIRMATION
  systemHealthScore: "contact.system_health_score", // REQUIRES_CRM_FIELD_CONFIRMATION
  assessmentType: "Vvt1cTv7xKfUFjPOHY5r",
  assessmentResult: "syvXHNJXoO5iQRzrnW2k",

  // Support portal
  supportService: "contact.support_service", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportPriority: "contact.support_priority", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportIssueType: "contact.support_issue_type", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportDescription: "contact.support_description", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportPlatform: "contact.support_platform", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportWorkflowName: "contact.support_workflow_name", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportLoginIssue: "contact.support_login_issue", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportUrl: "contact.support_url", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportBrowser: "contact.support_browser", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportDesiredChange: "contact.support_desired_change", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportTrigger: "contact.support_trigger", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportExpectedVsActual: "contact.support_expected_vs_actual", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportInvoiceNumber: "contact.support_invoice_number", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportBillingContact: "contact.support_billing_contact", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportSystemDown: "contact.support_system_down", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportUsersAffected: "contact.support_users_affected", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportRevenueImpact: "contact.support_revenue_impact", // REQUIRES_CRM_FIELD_CONFIRMATION
  supportAttachments: "contact.support_attachments", // REQUIRES_CRM_FIELD_CONFIRMATION

  // Team application — registered custom fields (IDs from CRM location Qox9LgP4rnP1Zvis428l)
  teamApplicationExpertise: "UzzFnkOMeaEr1G71dXNt",
  teamApplicationPortfolio: "fPdClJ1Xw5xGsAWu6p6r",
} as const;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export interface SubmitLeadInput {
  formId: string;
  source: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  organization?: string;
  /** Custom fields keyed by the full CRM field name (e.g. "contact.scale_score"). */
  customFields?: Record<string, string>;
  /** Human-readable labels parallel to every formData key, for the CRM UI. */
  fieldLabels?: Record<string, string>;
  /** Include UTM first/last-touch attribution custom fields. */
  includeAttribution?: boolean;
  /** Extra metadata merged into the top-level tracking payload. */
  metadata?: Record<string, unknown>;
  /** Honeypot field value — if non-empty, the submission is silently dropped (bot trap). */
  honeypot?: string;
}

/**
 * Lightweight client-side submission throttle to deter rapid duplicate/bot
 * submissions. This is a UX safeguard only — enforceable rate limiting must
 * live at the edge layer (Cloudflare Worker). See SECURITY-HARDENING-PLAN.md.
 *
 * Throttling is keyed per `formId` so submitting one form (e.g. Contact) does
 * not block an unrelated form (e.g. SCALE Assessment).
 */
const MIN_SUBMIT_INTERVAL_MS = 4000;
const throttleStore = new Map<string, number>();

/** Returns true if a submission is allowed for the given key; false if too soon. */
function submissionThrottleAllows(key: string): boolean {
  const now = Date.now();
  const last = throttleStore.get(key) ?? 0;
  if (now - last < MIN_SUBMIT_INTERVAL_MS) return false;
  throttleStore.set(key, now);
  return true;
}

/**
 * Test-only throttle reset. In production builds `import.meta.env.MODE` is
 * "production" (or "development"), so this is a no-op — the reset can never be
 * triggered from a browser global or public endpoint. It exists solely so the
 * vitest suite can guarantee throttle-state isolation between tests.
 */
export function __resetThrottleForTesting(): void {
  if (import.meta.env?.MODE !== "test") return;
  throttleStore.clear();
}

export interface CrmSuccess {
  ok: true;
}

export interface CrmFailure {
  ok: false;
  error: string;
  status?: number;
}

export type CrmResult = CrmSuccess | CrmFailure;

/**
 * Type-predicate guard for `CrmResult`.
 *
 * This project compiles with `strict: false`, so without `strictNullChecks`
 * the boolean literals in `ok` widen to `boolean` and TypeScript can no longer
 * discriminate the union via `if (!result.ok)`. Accessing `result.error` in
 * that branch then fails to compile. A predicate narrows the union explicitly
 * and keeps working regardless of the strictness flags.
 */
export function isCrmFailure(result: CrmResult): result is CrmFailure {
  return result.ok === false;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function isMobile(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Mobile|Android|iPhone/i.test(navigator.userAgent);
}

/** Split a full name into first / last, handling multi-word first names gracefully. */
export function splitFullName(fullName: string): {
  firstName: string;
  lastName: string;
} {
  const trimmed = (fullName || "").trim();
  if (!trimmed) return { firstName: "", lastName: "" };
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

function buildLabels(
  formData: Record<string, string>,
  explicit: Record<string, string> = {},
): Record<string, string> {
  const labels: Record<string, string> = { ...explicit };
  for (const key of Object.keys(formData)) {
    if (labels[key]) continue;
    labels[key] = key.replace(/^contact\./, "").replace(/_/g, " ");
  }
  return labels;
}

// ---------------------------------------------------------------------------
// Core submission
// ---------------------------------------------------------------------------
export async function submitLead(input: SubmitLeadInput): Promise<CrmResult> {
  const {
    formId,
    source,
    firstName = "",
    lastName = "",
    email = "",
    phone = "",
    organization = "",
    customFields = {},
    fieldLabels = {},
    includeAttribution = false,
    metadata = {},
    honeypot = "",
  } = input;

  // Honeypot: a hidden field that real users never fill. If populated, drop
  // the submission silently (return a fake success so bots don't retry).
  if (honeypot.trim() !== "") {
    return { ok: true };
  }

  // Client-side throttle to deter rapid duplicate/bot submissions (per formId).
  if (!submissionThrottleAllows(formId)) {
    return {
      ok: false,
      error: "Please wait a few seconds before submitting again.",
    };
  }

  const formData: Record<string, string> = {
    first_name: firstName,
    last_name: lastName,
    email,
    phone,
    organization,
    ...customFields,
  };

  if (includeAttribution) {
    Object.assign(formData, buildAttributionPayload());
  }

  // Drop empty values so we don't overwrite existing CRM data with blanks.
  const cleanedFormData = Object.fromEntries(
    Object.entries(formData).filter(
      ([, v]) => v !== undefined && v !== null && v !== "",
    ),
  );

  const payload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId,
    source,
    formData: cleanedFormData,
    formLabels: buildLabels(cleanedFormData, fieldLabels),
    url: typeof window !== "undefined" ? window.location.href : "",
    title: typeof document !== "undefined" ? document.title : "",
    path: typeof window !== "undefined" ? window.location.pathname : "",
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    // Reuse the site's analytics session (set by /__vibe/analytics.js) so the
    // submission joins the visit's page views; fall back to a fresh id when
    // the cookie is absent or unreadable (sandboxed iframe).
    sessionId: (() => {
      try {
        const sid = document.cookie.match(
          /(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/,
        )?.[1];
        if (sid) return sid;
      } catch {
        // document.cookie can throw in sandboxed iframes — fall through.
      }
      return typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`;
    })(),
    properties: {
      deviceType: isMobile() ? "mobile" : "desktop",
      source,
      ...metadata,
    },
  };

  try {
    const response = await fetch(CRM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        version: API_VERSION,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `[crm] ${formId} submission failed: HTTP ${response.status}`,
        errorText,
      );
      return {
        ok: false,
        error: `CRM rejected submission (HTTP ${response.status})`,
        status: response.status,
      };
    }

    // A confirmed lead opts this visitor out of exit-intent interruption.
    markExitIntentConverted();
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown network error";
    console.error(`[crm] ${formId} submission network error:`, err);
    return { ok: false, error: message };
  }
}

// ---------------------------------------------------------------------------
// Attachment handling
// ---------------------------------------------------------------------------
// This project is frontend-only (no backend / no storage provider such as S3,
// Firebase, or Cloudinary is configured). The LeadConnector external-tracking
// endpoint accepts JSON only and does NOT support file binaries, so we must
// NOT embed file bytes in the payload.
//
// `captureAttachments` reads + validates the selected files and returns
// structured metadata (name, type, size) that is sent to the CRM as a custom
// field. When a storage provider is later configured, replace the body of
// `uploadAttachment` to return a hosted URL per file — the rest of the flow
// (validation, CRM field, success gating) already supports it.
// ---------------------------------------------------------------------------
export interface CapturedAttachment {
  name: string;
  type: string;
  size: number;
  /** Hosted URL once a storage provider is configured; empty until then. */
  url?: string;
}

export const ATTACHMENT_LIMITS = {
  maxFiles: 5,
  maxSizeBytes: 10 * 1024 * 1024, // 10 MB per file
  acceptedTypes: [
    "image/png",
    "image/jpeg",
    "image/gif",
    "image/webp",
    "application/pdf",
    "video/mp4",
    "video/quicktime",
    "video/webm",
  ],
};

export interface AttachmentResult {
  ok: boolean;
  attachments?: CapturedAttachment[];
  error?: string;
}

export function validateFile(file: File): string | null {
  if (file.size > ATTACHMENT_LIMITS.maxSizeBytes) {
    return `${file.name} exceeds the 10 MB limit.`;
  }
  if (!ATTACHMENT_LIMITS.acceptedTypes.includes(file.type)) {
    return `${file.name} is not a supported file type.`;
  }
  return null;
}

export async function captureAttachments(
  files: FileList | File[] | null,
): Promise<AttachmentResult> {
  if (!files || files.length === 0) {
    return { ok: true, attachments: [] };
  }
  const list = Array.from(files);

  if (list.length > ATTACHMENT_LIMITS.maxFiles) {
    return {
      ok: false,
      error: `You can attach a maximum of ${ATTACHMENT_LIMITS.maxFiles} files.`,
    };
  }

  for (const file of list) {
    const err = validateFile(file);
    if (err) return { ok: false, error: err };
  }

  // No storage provider configured — capture metadata only.
  // See note above: plug a hosted-upload implementation in here when available.
  const attachments: CapturedAttachment[] = list.map((f) => ({
    name: f.name,
    type: f.type,
    size: f.size,
  }));

  return { ok: true, attachments };
}

/** Serialize captured attachments for the CRM custom field. */
export function serializeAttachments(
  attachments: CapturedAttachment[],
): string {
  if (attachments.length === 0) return "";
  return JSON.stringify(attachments);
}
