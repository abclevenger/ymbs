import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { CRM_FIELDS } from "@/lib/crm";

/**
 * Guards the referral partner inquiry form (roadmap item B6).
 *
 * The form must route through the shared `submitLead` helper so the CRM field
 * map, honeypot, throttle and attribution stay in one place. It must not
 * invent custom-field IDs, and it must not imply a commission, referral fee or
 * contractual commitment.
 */

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const form = read("src/components/partners/ReferralPartnerForm.tsx");
const partners = read("src/pages/PartnerNetwork.tsx");

describe("referral partner form wiring", () => {
  it("submits through the shared CRM helper", () => {
    expect(form).toContain("submitLead");
    expect(form).toContain('from "@/lib/crm"');
  });

  it("uses a stable form id", () => {
    expect(form).toContain('formId: "referral-partner-inquiry"');
  });

  it("includes attribution and a honeypot", () => {
    expect(form).toContain("includeAttribution: true");
    expect(form).toContain("<HoneypotField />");
    expect(form).toContain('get("company_website")');
  });

  it("only uses fields already declared in the CRM field map", () => {
    // No hard-coded custom field keys — everything goes through CRM_FIELDS.
    expect(form).not.toMatch(/"contact\.[a-z_]+"/);
    expect(form).toContain("CRM_FIELDS.selectedNeeds");
    expect(form).toContain("CRM_FIELDS.inquiryMessage");
  });

  it("the fields it references actually exist in the field map", () => {
    expect(CRM_FIELDS.selectedNeeds).toBeTruthy();
    expect(CRM_FIELDS.inquiryMessage).toBeTruthy();
  });

  it("labels every custom field in human-readable form", () => {
    expect(form).toContain('"Partner category"');
    expect(form).toContain('"Partnership interest"');
  });

  it("requires explicit consent, unchecked by default", () => {
    expect(form).toContain("consent: false");
    expect(form).toContain('type="checkbox"');
    expect(form).toContain(
      "Please confirm we may contact you about partnering.",
    );
  });

  it("does not promise a commission or referral fee", () => {
    expect(form).toContain(
      "No commission, referral fee or contractual commitment",
    );
    // No affirmative offer of payment anywhere in the form.
    expect(form).not.toMatch(/(earn|paid|payout|revenue share)\s+\d/i);
  });

  it("validates email before submitting", () => {
    expect(form).toContain("EMAIL_RE");
    expect(form).toContain("Please enter a valid email address.");
  });

  it("reports a real failure instead of a silent success", () => {
    // The failure branch must read the message off the discriminated union
    // (`isCrmFailure(result)` → `CrmFailure.error`), never a success-only field.
    expect(form).toContain("isCrmFailure(result)");
    expect(form).toContain("setSubmitError(result.error");
    expect(form).toContain('role="alert"');
    // Success may only be announced after the failure branch has been skipped.
    expect(form.indexOf("isCrmFailure(result)")).toBeLessThan(
      form.indexOf('setStatus("done")'),
    );
  });
});

describe("referral partner form placement", () => {
  it("is rendered on the partner network page", () => {
    expect(partners).toContain("ReferralPartnerForm");
    expect(partners).toContain('id="referral-partner"');
  });

  it("keeps the existing partner positioning and disclaimer intact", () => {
    expect(partners).toContain(
      "YMBS is not a law firm and does not provide legal advice.",
    );
    expect(partners).toContain("Trusted Specialist Network");
  });

  it("does not claim a completed partnership or client relationship", () => {
    expect(partners).not.toMatch(/\d+\s+(active\s+)?partners/i);
  });
});
