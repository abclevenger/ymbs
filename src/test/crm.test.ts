import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  submitLead,
  CRM_FIELDS,
  splitFullName,
  validateFile,
  captureAttachments,
  serializeAttachments,
  ATTACHMENT_LIMITS,
  __resetThrottleForTesting,
} from "@/lib/crm";

// ---------------------------------------------------------------------------
// fetch mock helpers
// ---------------------------------------------------------------------------
function mockFetchOk() {
  return vi.fn().mockResolvedValue(
    new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }),
  );
}

function mockFetchStatus(status: number, body = "Bad Request") {
  return vi
    .fn()
    .mockResolvedValue(
      new Response(body, { status, headers: { "Content-Type": "text/plain" } }),
    );
}

const baseInput = {
  formId: "Test Form",
  source: "Test Source",
  firstName: "Jane",
  lastName: "Doe",
  email: "jane@example.com",
  phone: "555-1234",
  organization: "Acme",
};

let fetchSpy: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchSpy = mockFetchOk();
  vi.stubGlobal("fetch", fetchSpy);
  // Guarantee throttle-state isolation between tests.
  __resetThrottleForTesting();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

// ---------------------------------------------------------------------------
// submitLead
// ---------------------------------------------------------------------------
describe("submitLead — successful submission", () => {
  it("returns ok:true on HTTP 200", async () => {
    const result = await submitLead(baseInput);
    expect(result.ok).toBe(true);
  });

  it("sends a POST to the LeadConnector endpoint with correct envelope", async () => {
    await submitLead(baseInput);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe(
      "https://backend.leadconnectorhq.com/external-tracking/events",
    );
    expect(init.method).toBe("POST");
    expect(init.headers["Content-Type"]).toBe("application/json");
    expect(init.headers.version).toBe("2021-07-28");

    const body = JSON.parse(init.body);
    expect(body.type).toBe("external_form_submission");
    expect(body.formId).toBe("Test Form");
    expect(body.source).toBe("Test Source");
    expect(body.trackingId).toBe("tk_0c9cb01afb344d2cb49ff2c3af4fb9ba");
    expect(body.locationId).toBe("Qox9LgP4rnP1Zvis428l");
    expect(body.formData.first_name).toBe("Jane");
    expect(body.formData.last_name).toBe("Doe");
    expect(body.formData.email).toBe("jane@example.com");
  });

  it("maps SCALE custom fields using registered CRM field IDs", async () => {
    await submitLead({
      ...baseInput,
      customFields: {
        [CRM_FIELDS.scaleScore]: "72",
        [CRM_FIELDS.scaleAnswers]: '{"S":[3,2]}',
      },
    });
    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.formData["NwWqffKEn8vxG07oj8T2"]).toBe("72");
    expect(body.formData["A4xFZ7sRUJwl8ygRCSB5"]).toBe('{"S":[3,2]}');
  });

  it("includes human-readable formLabels parallel to formData", async () => {
    await submitLead({
      ...baseInput,
      customFields: { [CRM_FIELDS.cyberScore]: "45" },
      fieldLabels: { [CRM_FIELDS.cyberScore]: "Cyber Score" },
    });
    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.formLabels["contact.cyber_score"]).toBe("Cyber Score");
    expect(body.formLabels.first_name).toBe("first name");
  });

  it("drops empty values so existing CRM data is not overwritten with blanks", async () => {
    await submitLead({ ...baseInput, phone: "", organization: "" });
    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body.formData).not.toHaveProperty("phone");
    expect(body.formData).not.toHaveProperty("organization");
  });
});

describe("submitLead — failure handling", () => {
  it("returns ok:false with status on non-200 response", async () => {
    vi.stubGlobal("fetch", mockFetchStatus(400, "Bad field"));
    const result = await submitLead(baseInput);
    expect(result.ok).toBe(false);
    const failure = result as Extract<typeof result, { ok: false }>;
    expect(failure.status).toBe(400);
    expect(failure.error).toContain("400");
  });

  it("returns ok:false on network error (never silently swallows)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
    );
    const result = await submitLead(baseInput);
    expect(result.ok).toBe(false);
    const failure = result as Extract<typeof result, { ok: false }>;
    expect(failure.error).toBe("Failed to fetch");
  });

  it("logs error detail to console in development", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", mockFetchStatus(500, "Server boom"));
    await submitLead(baseInput);
    expect(errorSpy).toHaveBeenCalled();
    const logged = errorSpy.mock.calls[0][0];
    expect(logged).toContain("Test Form");
  });
});

// ---------------------------------------------------------------------------
// splitFullName
// ---------------------------------------------------------------------------
describe("splitFullName", () => {
  it("splits a two-word name", () => {
    expect(splitFullName("Jane Doe")).toEqual({
      firstName: "Jane",
      lastName: "Doe",
    });
  });

  it("handles multi-word last names", () => {
    expect(splitFullName("Mary Jane Watson")).toEqual({
      firstName: "Mary",
      lastName: "Jane Watson",
    });
  });

  it("handles single-word names (no crash, empty last name)", () => {
    expect(splitFullName("Prince")).toEqual({
      firstName: "Prince",
      lastName: "",
    });
  });

  it("handles empty input", () => {
    expect(splitFullName("")).toEqual({ firstName: "", lastName: "" });
  });
});

// ---------------------------------------------------------------------------
// Assessment score mapping (field map integrity)
// ---------------------------------------------------------------------------
describe("CRM field map — assessment scores", () => {
  it("defines a score + answers field for every scored assessment", () => {
    expect(CRM_FIELDS.cyberScore).toBe("contact.cyber_score");
    expect(CRM_FIELDS.cyberAnswers).toBe("contact.cyber_answers");
    expect(CRM_FIELDS.seoScore).toBe("contact.seo_score");
    expect(CRM_FIELDS.seoAnswers).toBe("contact.seo_answers");
    expect(CRM_FIELDS.technologyScore).toBe("contact.technology_score");
    expect(CRM_FIELDS.technologyAnswers).toBe("contact.technology_answers");
    expect(CRM_FIELDS.systemHealthScore).toBe("contact.system_health_score");
  });

  it("defines all seven SCALE fields with registered CRM IDs", () => {
    expect(CRM_FIELDS.scaleScore).toBe("NwWqffKEn8vxG07oj8T2");
    expect(CRM_FIELDS.scaleStructureScore).toBe("0Zsw4UlMjYSMXymuw5Uz");
    expect(CRM_FIELDS.scaleCultureScore).toBe("FeNTIPS1k10EjBiOvgVw");
    expect(CRM_FIELDS.scaleAlignmentScore).toBe("ZLJURnFP4llENc8kCZUZ");
    expect(CRM_FIELDS.scaleLiabilityGovernanceScore).toBe(
      "LvPzihNTrjT2jEgA8GwH",
    );
    expect(CRM_FIELDS.scaleExecutionScore).toBe("0W8c85WlI7mHxdEBW6Mq");
    expect(CRM_FIELDS.scaleAnswers).toBe("A4xFZ7sRUJwl8ygRCSB5");
  });

  it("defines assessment type and result with registered CRM IDs", () => {
    expect(CRM_FIELDS.assessmentType).toBe("Vvt1cTv7xKfUFjPOHY5r");
    expect(CRM_FIELDS.assessmentResult).toBe("syvXHNJXoO5iQRzrnW2k");
  });

  it("defines discrete support dynamic-field mappings (not flattened)", () => {
    expect(CRM_FIELDS.supportPlatform).toBe("contact.support_platform");
    expect(CRM_FIELDS.supportUrl).toBe("contact.support_url");
    expect(CRM_FIELDS.supportTrigger).toBe("contact.support_trigger");
    expect(CRM_FIELDS.supportIssueType).toBe("contact.support_issue_type");
    expect(CRM_FIELDS.supportPriority).toBe("contact.support_priority");
  });

  it("defines executive readiness booking fields", () => {
    expect(CRM_FIELDS.executiveReadinessType).toBe(
      "contact.executive_readiness_type",
    );
    expect(CRM_FIELDS.executiveReadinessScenario).toBe(
      "contact.executive_readiness_scenario",
    );
    expect(CRM_FIELDS.executiveReadinessDate).toBe(
      "contact.executive_readiness_target_date",
    );
  });
});

// ---------------------------------------------------------------------------
// Attachment handling
// ---------------------------------------------------------------------------
describe("validateFile", () => {
  it("accepts a valid image under the size limit", () => {
    const file = new File(["x"], "shot.png", { type: "image/png" });
    expect(validateFile(file)).toBeNull();
  });

  it("rejects files over the size limit", () => {
    const big = new File(
      [new Uint8Array(ATTACHMENT_LIMITS.maxSizeBytes + 1)],
      "big.png",
      { type: "image/png" },
    );
    expect(validateFile(big)).toContain("10 MB");
  });

  it("rejects unsupported file types", () => {
    const file = new File(["x"], "evil.exe", {
      type: "application/x-msdownload",
    });
    expect(validateFile(file)).toContain("not a supported file type");
  });
});

describe("captureAttachments", () => {
  it("returns empty list for no files", async () => {
    const result = await captureAttachments(null);
    expect(result.ok).toBe(true);
    expect(result.attachments).toEqual([]);
  });

  it("captures metadata for valid files", async () => {
    const files = [
      new File(["x"], "a.png", { type: "image/png" }),
      new File(["y"], "b.pdf", { type: "application/pdf" }),
    ];
    const result = await captureAttachments(files);
    expect(result.ok).toBe(true);
    expect(result.attachments).toHaveLength(2);
    expect(result.attachments![0].name).toBe("a.png");
    expect(result.attachments![0].type).toBe("image/png");
  });

  it("rejects more than the max file count", async () => {
    const files = Array.from(
      { length: ATTACHMENT_LIMITS.maxFiles + 1 },
      (_, i) => new File(["x"], `${i}.png`, { type: "image/png" }),
    );
    const result = await captureAttachments(files);
    expect(result.ok).toBe(false);
    expect(result.error).toContain("maximum");
  });

  it("fails on an invalid file type", async () => {
    const files = [
      new File(["x"], "bad.exe", { type: "application/octet-stream" }),
    ];
    const result = await captureAttachments(files);
    expect(result.ok).toBe(false);
  });
});

describe("serializeAttachments", () => {
  it("serializes to JSON", () => {
    const serialized = serializeAttachments([
      { name: "a.png", type: "image/png", size: 1024 },
    ]);
    expect(JSON.parse(serialized)[0].name).toBe("a.png");
  });

  it("returns empty string for no attachments", () => {
    expect(serializeAttachments([])).toBe("");
  });
});

// ---------------------------------------------------------------------------
// Duplicate-submit prevention (contract)
// ---------------------------------------------------------------------------
describe("duplicate submit prevention contract", () => {
  it("submitLead is idempotent at the call level — caller controls gating", async () => {
    // The utility itself performs a single fetch per call. Duplicate prevention
    // is the caller's responsibility (disabled submit button while submitting).
    // This test documents that contract: each call = exactly one fetch.

    await submitLead(baseInput);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});

// ---------------------------------------------------------------------------
// Client-side throttle (per formId)
// ---------------------------------------------------------------------------
// Uses deterministic fake timers so throttle windows are exact and tests do
// not depend on real wall-clock latency.
// ---------------------------------------------------------------------------
describe("client-side submission throttle", () => {
  const THROTTLE_MS = 4000;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    __resetThrottleForTesting();
    vi.stubGlobal("fetch", mockFetchOk());
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("allows the first submission within the permitted limit", async () => {
    const result = await submitLead(baseInput);
    expect(result.ok).toBe(true);
  });

  it("blocks a second submission that exceeds the limit (same formId)", async () => {
    await submitLead(baseInput);
    // Advance just under the window — still throttled.
    vi.setSystemTime(new Date("2026-01-01T00:00:03Z")); // +3s
    const result = await submitLead(baseInput);
    expect(result.ok).toBe(false);
    const failure = result as Extract<typeof result, { ok: false }>;
    expect(failure.error).toContain("wait");
  });

  it("recovers after the throttle window expires", async () => {
    await submitLead(baseInput);
    // Advance past the window.
    vi.setSystemTime(new Date("2026-01-01T00:00:05Z")); // +5s > 4s
    const result = await submitLead(baseInput);
    expect(result.ok).toBe(true);
  });

  it("keeps independent throttle keys per formId", async () => {
    await submitLead({ ...baseInput, formId: "Contact Form" });
    // A different formId submitted immediately should NOT be throttled.
    const result = await submitLead({
      ...baseInput,
      formId: "SCALE Assessment",
    });
    expect(result.ok).toBe(true);
  });

  it("prevents duplicate rapid submissions of the same formId", async () => {
    await submitLead({ ...baseInput, formId: "Support Request" });
    const immediate = await submitLead({
      ...baseInput,
      formId: "Support Request",
    });
    expect(immediate.ok).toBe(false);
  });

  it("isolates throttle state between tests (reset clears prior state)", async () => {
    // Even though the previous test throttled "Support Request", the
    // beforeEach reset means a fresh submission succeeds immediately.
    const result = await submitLead({
      ...baseInput,
      formId: "Support Request",
    });
    expect(result.ok).toBe(true);
  });

  it("does not make a network request when throttled", async () => {
    const localFetch = mockFetchOk();
    vi.stubGlobal("fetch", localFetch);
    await submitLead(baseInput);
    vi.setSystemTime(new Date("2026-01-01T00:00:01Z")); // +1s, within window
    await submitLead(baseInput);
    // Only the first (allowed) call hit the network.
    expect(localFetch).toHaveBeenCalledTimes(1);
  });

  it("throttle window is measured from the last successful submission", async () => {
    await submitLead(baseInput); // t=0
    vi.setSystemTime(new Date("2026-01-01T00:00:05Z")); // +5s → allowed, resets clock
    await submitLead(baseInput);
    vi.setSystemTime(new Date("2026-01-01T00:00:07Z")); // +2s from reset → throttled
    const result = await submitLead(baseInput);
    expect(result.ok).toBe(false);
  });
});
