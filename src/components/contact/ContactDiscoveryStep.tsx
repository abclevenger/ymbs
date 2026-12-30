import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PRIMARY_NEEDS,
  SECONDARY_NEEDS,
  type ContactNeedOption,
} from "@/components/contact/needsOptions";

type Props = {
  selected: string[];
  onToggle: (id: string) => void;
  error?: string;
};

/**
 * Step 1 of Get Clarity: two-tier discovery.
 *
 * Tier 1 is the four YMBS disciplines (plus "not sure"). Tier 2 is specific
 * interests that sit *under* a discipline — website, SEO and cybersecurity are
 * technology specialties; strategic messaging is a communications specialty.
 * Presenting them as tiers instead of one flat list removes the overlap where
 * "Communications" and "Strategic Messaging & Communications" competed.
 */
export function ContactDiscoveryStep({ selected, onToggle, error }: Props) {
  const renderCard = (need: ContactNeedOption) => {
    const isSelected = selected.includes(need.id);
    return (
      <button
        key={need.id}
        type="button"
        role="checkbox"
        aria-checked={isSelected}
        onClick={() => onToggle(need.id)}
        className={cn(
          "group flex w-full flex-col rounded-xl border p-4 text-left transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card",
          isSelected
            ? "border-primary bg-primary/5 shadow-sm"
            : "border-border bg-card hover:border-primary/50 hover:bg-muted/50",
        )}
      >
        <span className="flex w-full items-start justify-between gap-3">
          <span className="text-base font-bold text-foreground">
            {need.label}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
              isSelected
                ? "border-primary bg-primary"
                : "border-muted-foreground/50",
            )}
          >
            {isSelected && (
              <CheckCircle2 className="h-3 w-3 text-primary-foreground" />
            )}
          </span>
        </span>
        <span className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {need.desc}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-2xl font-bold text-foreground">
          What do you need help with?
        </h3>
        <p className="mt-2 text-muted-foreground">
          Pick the area that feels closest. You can add specifics below, and
          nothing here is final — we'll confirm it together.
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-sm font-medium text-destructive"
        >
          <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}

      <div
        role="group"
        aria-label="Primary area of help"
        className="grid gap-3 sm:grid-cols-2"
      >
        {PRIMARY_NEEDS.map(renderCard)}
      </div>

      <fieldset className="rounded-xl border border-border bg-muted/30 p-4">
        <legend className="px-1 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Anything specific you already know? (optional)
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SECONDARY_NEEDS.map((need) => {
            const isSelected = selected.includes(need.id);
            return (
              <button
                key={need.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggle(need.id)}
                title={need.desc}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-muted",
                )}
              >
                {isSelected && (
                  <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                )}
                {need.label}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
