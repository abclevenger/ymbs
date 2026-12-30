import { CheckCircle2, UserRound } from "lucide-react";
import { needLabel } from "@/components/contact/needsOptions";
import {
  ORG_TYPES,
  ORG_SIZES,
  URGENCY_OPTIONS,
  DESIRED_OUTCOMES,
  labelsFor,
  labelFor,
} from "@/lib/discovery/organization";
import { routeFromNeeds } from "@/lib/discovery/routing";
import type { OrganizationAnswers } from "@/components/contact/ContactOrganizationStep";

type Props = {
  selectedNeeds: string[];
  organization: OrganizationAnswers;
  challenge: string;
  onEditStep: (step: number) => void;
};

/**
 * Review block shown above the contact fields on step 3.
 *
 * Two jobs: let the visitor correct anything before submitting, and show the
 * advisor routing that their own answers produced — so the first conversation
 * arrives with a named discipline instead of a generic queue.
 */
export function ContactReviewSummary({
  selectedNeeds,
  organization,
  challenge,
  onEditStep,
}: Props) {
  const routing = routeFromNeeds(selectedNeeds);

  const orgRows = [
    {
      label: "Organization type",
      value: labelFor(ORG_TYPES, organization.orgType),
    },
    {
      label: "Organization size",
      value: labelFor(ORG_SIZES, organization.orgSize),
    },
    { label: "Timing", value: labelFor(URGENCY_OPTIONS, organization.urgency) },
    {
      label: "Desired outcomes",
      value: labelsFor(DESIRED_OUTCOMES, organization.outcomes).join(", "),
    },
  ].filter((row) => row.value.length > 0);

  return (
    <div className="rounded-xl border border-border bg-muted/30 p-5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-lg font-bold text-foreground">
          Review before you send
        </h3>
        <button
          type="button"
          onClick={() => onEditStep(1)}
          className="rounded text-sm font-semibold text-primary-ink underline underline-offset-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Edit answers
        </button>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-semibold text-foreground">Areas of help</dt>
          <dd className="mt-1 flex flex-wrap gap-1.5">
            {selectedNeeds.map((id) => (
              <span
                key={id}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="h-3 w-3 text-primary-ink"
                />
                {needLabel(id)}
              </span>
            ))}
          </dd>
        </div>

        {orgRows.length > 0 && (
          <div>
            <dt className="font-semibold text-foreground">Organization</dt>
            <dd className="mt-1 text-muted-foreground">
              {orgRows.map((row) => `${row.label}: ${row.value}`).join(" · ")}
            </dd>
          </div>
        )}

        {challenge.trim().length > 0 && (
          <div>
            <dt className="font-semibold text-foreground">
              What you described
            </dt>
            <dd className="mt-1 whitespace-pre-line text-muted-foreground">
              {challenge.trim()}
            </dd>
          </div>
        )}

        {routing.primary && (
          <div>
            <dt className="font-semibold text-foreground">
              Likely first conversation
            </dt>
            <dd className="mt-1 flex items-start gap-2 text-muted-foreground">
              <UserRound
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
              />
              <span>
                <span className="font-medium text-foreground">
                  {routing.primary.name}
                </span>{" "}
                — {routing.primary.role}. {routing.reason}
              </span>
            </dd>
          </div>
        )}
      </dl>

      <p className="mt-4 text-xs text-muted-foreground">
        This is a conversation request, not a confirmed appointment. We'll
        follow up to arrange a time.
      </p>
    </div>
  );
}
