import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HoneypotField } from "@/components/HoneypotField";
import {
  CRM_FIELDS,
  isCrmFailure,
  splitFullName,
  submitLead,
} from "@/lib/crm";
import { track } from "@/lib/analytics";

/**
 * Referral partner inquiry form (roadmap item B6).
 *
 * Design constraints, all deliberate:
 *   - Routes through `submitLead` like every other form, so the CRM field map,
 *     honeypot, throttle and attribution live in one place.
 *   - Reuses only fields already declared in CRM_FIELDS. No new custom-field
 *     IDs are invented here; `contact.selected_needs` and
 *     `contact.inquiry_message` are the existing declared fields and remain
 *     flagged REQUIRES_CRM_FIELD_CONFIRMATION in CRM-FIELD-REGISTRY.md.
 *   - No commission, fee, revenue-share or contractual language. This is a
 *     relationship inquiry, not a reseller agreement.
 *   - Marketing consent is an explicit, unchecked-by-default checkbox.
 */

const PARTNER_TYPES = [
  "MSP / Managed IT",
  "Accounting & Tax",
  "Legal",
  "Marketing agency",
  "Business consultant",
  "Professional association",
  "Software vendor",
  "Nonprofit organization",
] as const;

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  partnerType: string;
  message: string;
  consent: boolean;
}

const EMPTY: FormState = {
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  partnerType: "",
  message: "",
  consent: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ReferralPartnerForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "done" | "error"
  >("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your name.";
    if (!form.organization.trim())
      next.organization = "Please enter your organization.";
    if (!EMAIL_RE.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.partnerType)
      next.partnerType = "Please choose the closest partner category.";
    if (!form.consent)
      next.consent = "Please confirm we may contact you about partnering.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    const honeypot =
      (new FormData(event.currentTarget).get("company_website") as string) ??
      "";

    setStatus("submitting");
    setSubmitError(null);

    const { firstName, lastName } = splitFullName(form.fullName);

    const result = await submitLead({
      formId: "referral-partner-inquiry",
      source: "partners",
      firstName,
      lastName,
      email: form.email.trim(),
      phone: form.phone.trim(),
      organization: form.organization.trim(),
      customFields: {
        [CRM_FIELDS.selectedNeeds]: `Referral partner — ${form.partnerType}`,
        [CRM_FIELDS.inquiryMessage]: form.message.trim(),
      },
      fieldLabels: {
        [CRM_FIELDS.selectedNeeds]: "Partner category",
        [CRM_FIELDS.inquiryMessage]: "Partnership interest",
      },
      includeAttribution: true,
      metadata: {
        formName: "Referral Partner Inquiry",
        partnerType: form.partnerType,
        consentToContact: "granted",
      },
      honeypot,
    });

    if (isCrmFailure(result)) {
      setStatus("error");
      // Narrowed to `CrmFailure` by the predicate, which carries the
      // server/vendor message.
      setSubmitError(result.error || "Something went wrong. Please try again.");
      return;
    }

    track.contactFormSubmitted("Referral partner", form.partnerType);
    setStatus("done");
    setForm(EMPTY);
  };

  if (status === "done") {
    return (
      <div
        className="rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center"
        role="status"
      >
        <CheckCircle2
          className="w-10 h-10 text-primary mx-auto mb-4"
          aria-hidden="true"
        />
        <h3
          className="text-2xl font-bold text-zinc-900 mb-3"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Thank you — that came through.
        </h3>
        <p className="text-zinc-600 max-w-md mx-auto">
          We review partnership inquiries personally. Expect a reply from a
          member of the YMBS team, not an automated sequence.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <HoneypotField />

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="partner-name">Your name *</Label>
          <Input
            id="partner-name"
            name="name"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "partner-name-error" : undefined
            }
            className="mt-2"
          />
          {errors.fullName && (
            <p id="partner-name-error" className="mt-1.5 text-sm text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="partner-organization">Organization *</Label>
          <Input
            id="partner-organization"
            name="organization"
            autoComplete="organization"
            value={form.organization}
            onChange={(e) => set("organization", e.target.value)}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={
              errors.organization ? "partner-organization-error" : undefined
            }
            className="mt-2"
          />
          {errors.organization && (
            <p
              id="partner-organization-error"
              className="mt-1.5 text-sm text-red-600"
            >
              {errors.organization}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="partner-email">Email *</Label>
          <Input
            id="partner-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "partner-email-error" : undefined}
            className="mt-2"
          />
          {errors.email && (
            <p id="partner-email-error" className="mt-1.5 text-sm text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="partner-phone">Phone (optional)</Label>
          <Input
            id="partner-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className="mt-2"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="partner-type">Partner category *</Label>
        <select
          id="partner-type"
          name="partnerType"
          value={form.partnerType}
          onChange={(e) => set("partnerType", e.target.value)}
          aria-invalid={Boolean(errors.partnerType)}
          aria-describedby={
            errors.partnerType ? "partner-type-error" : undefined
          }
          className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <option value="">Select a category…</option>
          {PARTNER_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.partnerType && (
          <p id="partner-type-error" className="mt-1.5 text-sm text-red-600">
            {errors.partnerType}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="partner-message">
          How would you like to work together? (optional)
        </Label>
        <Textarea
          id="partner-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          className="mt-2"
          placeholder="Who you serve, and where a YMBS engagement would complement your work."
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-zinc-600 leading-relaxed">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "partner-consent-error" : undefined
            }
            className="mt-1 h-4 w-4 rounded border-zinc-300 text-primary focus-visible:ring-2 focus-visible:ring-ring"
          />
          <span>
            YMBS may contact me about this inquiry. No mailing list, no
            automated sequence. *
          </span>
        </label>
        {errors.consent && (
          <p id="partner-consent-error" className="mt-1.5 text-sm text-red-600">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && submitError && (
        <div
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
          role="alert"
        >
          <AlertCircle
            className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm text-red-700">
            That didn&apos;t send. {submitError} You can also email us directly.
          </p>
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 h-12 rounded-full w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="mr-2 w-4 h-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Start the conversation"
        )}
      </Button>

      <p className="text-xs text-zinc-500 leading-relaxed">
        No commission, referral fee or contractual commitment is implied by this
        inquiry. Any collaboration is defined in a separate written agreement.
      </p>
    </form>
  );
}
