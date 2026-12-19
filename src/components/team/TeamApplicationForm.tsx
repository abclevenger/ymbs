import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HoneypotField } from "@/components/HoneypotField";
import { CRM_FIELDS, isCrmFailure, splitFullName, submitLead } from "@/lib/crm";
import { track } from "@/lib/analytics";

/**
 * "Join the team" application form.
 *
 * Design constraints, all deliberate:
 *   - Routes through `submitLead` like every other form on the site, so the
 *     CRM field map, honeypot, throttle and attribution stay in one place.
 *   - The two application-specific fields use registered custom-field IDs
 *     (see CRM_FIELDS.teamApplicationExpertise / teamApplicationPortfolio).
 *     Nothing here invents a field key.
 *   - No employment promises, compensation figures or "we're hiring" claims.
 *     This is an introduction, and the copy says so plainly.
 */

const EXPERTISE_AREAS = [
  "Operations & Governance",
  "Technology & Systems",
  "Communications & Reputation",
  "Leadership & Strategy",
  "Other",
] as const;

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  expertise: string;
  portfolioUrl: string;
  message: string;
  consent: boolean;
}

const EMPTY: FormState = {
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  expertise: "",
  portfolioUrl: "",
  message: "",
  consent: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const selectClasses =
  "mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm";

export default function TeamApplicationForm() {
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
    if (!EMAIL_RE.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.expertise)
      next.expertise = "Please choose the discipline closest to your work.";
    if (!form.message.trim())
      next.message =
        "Tell us briefly what you do and what you'd want to build.";
    if (!form.consent)
      next.consent = "Please confirm we may reply to your application.";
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
      formId: "team-application",
      source: "team",
      firstName,
      lastName,
      email: form.email.trim(),
      phone: form.phone.trim(),
      organization: form.organization.trim(),
      customFields: {
        [CRM_FIELDS.teamApplicationExpertise]: form.expertise,
        [CRM_FIELDS.teamApplicationPortfolio]: form.portfolioUrl.trim(),
        [CRM_FIELDS.inquiryMessage]: form.message.trim(),
      },
      fieldLabels: {
        [CRM_FIELDS.teamApplicationExpertise]: "Area of expertise",
        [CRM_FIELDS.teamApplicationPortfolio]: "Portfolio / LinkedIn URL",
        [CRM_FIELDS.inquiryMessage]: "Application note",
      },
      includeAttribution: true,
      metadata: {
        formName: "Team Application",
        expertiseArea: form.expertise,
        consentToContact: "granted",
      },
      honeypot,
    });

    if (isCrmFailure(result)) {
      setStatus("error");
      setSubmitError(result.error || "Something went wrong. Please try again.");
      return;
    }

    track.contactFormSubmitted("Team application", form.expertise);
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
          className="h-sub text-ink mb-3"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Thank you — that came through.
        </h3>
        <p className="text-ink-muted max-w-md mx-auto">
          Applications are read by a member of the team, not a recruiter bot. If
          there's a fit, you'll hear from us directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <HoneypotField />

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="application-name">Your name *</Label>
          <Input
            id="application-name"
            name="name"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "application-name-error" : undefined
            }
            className="mt-2"
          />
          {errors.fullName && (
            <p
              id="application-name-error"
              className="mt-1.5 text-sm text-red-600"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="application-email">Email *</Label>
          <Input
            id="application-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "application-email-error" : undefined
            }
            className="mt-2"
          />
          {errors.email && (
            <p
              id="application-email-error"
              className="mt-1.5 text-sm text-red-600"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="application-phone">Phone (optional)</Label>
          <Input
            id="application-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="application-organization">
            Current firm or practice (optional)
          </Label>
          <Input
            id="application-organization"
            name="organization"
            autoComplete="organization"
            value={form.organization}
            onChange={(e) => set("organization", e.target.value)}
            className="mt-2"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="application-expertise">Area of expertise *</Label>
        <select
          id="application-expertise"
          name="expertise"
          value={form.expertise}
          onChange={(e) => set("expertise", e.target.value)}
          aria-invalid={Boolean(errors.expertise)}
          aria-describedby={
            errors.expertise ? "application-expertise-error" : undefined
          }
          className={selectClasses}
        >
          <option value="">Choose your discipline</option>
          {EXPERTISE_AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
        {errors.expertise && (
          <p
            id="application-expertise-error"
            className="mt-1.5 text-sm text-red-600"
          >
            {errors.expertise}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="application-portfolio">
          LinkedIn or portfolio link (optional)
        </Label>
        <Input
          id="application-portfolio"
          name="portfolio"
          type="url"
          inputMode="url"
          placeholder="https://"
          value={form.portfolioUrl}
          onChange={(e) => set("portfolioUrl", e.target.value)}
          className="mt-2"
        />
      </div>

      <div>
        <Label htmlFor="application-message">
          What do you do, and what would you want to build here? *
        </Label>
        <Textarea
          id="application-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "application-message-error" : undefined
          }
          className="mt-2"
        />
        {errors.message && (
          <p
            id="application-message-error"
            className="mt-1.5 text-sm text-red-600"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-ink-muted">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "application-consent-error" : undefined
            }
            className="mt-0.5 h-4 w-4 rounded border-input accent-primary"
          />
          <span>
            You may contact me about this application. No newsletter, no
            sequence — just a reply. *
          </span>
        </label>
        {errors.consent && (
          <p
            id="application-consent-error"
            className="mt-1.5 text-sm text-red-600"
          >
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && submitError && (
        <div
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-6 h-auto text-base rounded-full btn-glow"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="mr-2 w-5 h-5 animate-spin" aria-hidden="true" />
            Sending application
          </>
        ) : (
          "Send application"
        )}
      </Button>
    </form>
  );
}
