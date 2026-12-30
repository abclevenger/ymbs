import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  ORG_TYPES,
  ORG_SIZES,
  URGENCY_OPTIONS,
  DESIRED_OUTCOMES,
  type DiscoveryOption,
} from "@/lib/discovery/organization";

export interface OrganizationAnswers {
  orgType: string;
  orgSize: string;
  urgency: string;
  outcomes: string[];
}

export const EMPTY_ORGANIZATION: OrganizationAnswers = {
  orgType: "",
  orgSize: "",
  urgency: "",
  outcomes: [],
};

type Props = {
  value: OrganizationAnswers;
  onChange: (next: OrganizationAnswers) => void;
};

/**
 * Step 2 of Get Clarity: just enough context to route the conversation.
 *
 * Every field is optional except the challenge text (which lives in the parent
 * form). Asking for a full intake before a first conversation is the fastest way
 * to lose the request, so nothing here blocks submission.
 */
export function ContactOrganizationStep({ value, onChange }: Props) {
  const set = <K extends keyof OrganizationAnswers>(
    key: K,
    next: OrganizationAnswers[K],
  ) => onChange({ ...value, [key]: next });

  const toggleOutcome = (id: string) => {
    set(
      "outcomes",
      value.outcomes.includes(id)
        ? value.outcomes.filter((o) => o !== id)
        : [...value.outcomes, id],
    );
  };

  const renderSelect = (
    id: keyof OrganizationAnswers,
    label: string,
    options: DiscoveryOption[],
    hint?: string,
  ) => (
    <div className="space-y-2">
      <Label
        htmlFor={`org-${id}`}
        className="text-sm font-semibold text-foreground"
      >
        {label}
      </Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      <select
        id={`org-${id}`}
        value={value[id] as string}
        onChange={(e) => set(id, e.target.value as never)}
        className={cn(
          "w-full rounded-lg border border-border bg-card px-3 py-2.5 text-base text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        )}
      >
        <option value="">Prefer not to say</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-2xl font-bold text-foreground">
          A little context about the organization
        </h3>
        <p className="mt-2 text-muted-foreground">
          Optional, and only used to prepare for the conversation. Skip anything
          that does not apply.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {renderSelect("orgType", "Organization type", ORG_TYPES)}
        {renderSelect("orgSize", "Organization size", ORG_SIZES)}
      </div>

      {renderSelect(
        "urgency",
        "How soon does this matter?",
        URGENCY_OPTIONS,
        "Helps us decide who should be in the first conversation.",
      )}

      <fieldset className="rounded-xl border border-border bg-muted/30 p-4">
        <legend className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          What would a good outcome look like? (optional)
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {DESIRED_OUTCOMES.map((option) => {
            const isSelected = value.outcomes.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleOutcome(option.value)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-muted",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
