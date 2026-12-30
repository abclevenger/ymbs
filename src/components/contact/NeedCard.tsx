import { CheckCircle2 } from "lucide-react";
import type { ContactNeedOption } from "./needsOptions";

/**
 * One selectable area of help on the Get Clarity form.
 *
 * Declared at module level, not inside `Contact`: a closure component is a new
 * element type on every render, so React unmounts and remounts the card on each
 * toggle — the keyboard focus ring disappears mid-interaction.
 */
export default function NeedCard({
  need,
  isSelected,
  onToggle,
  compact = false,
}: {
  need: ContactNeedOption;
  isSelected: boolean;
  onToggle: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <div
      onClick={() => onToggle(need.id)}
      role="checkbox"
      aria-checked={isSelected}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle(need.id);
        }
      }}
      className={`cursor-pointer rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
        compact ? "p-4" : "p-5"
      } ${
        isSelected
          ? "border-primary bg-primary/5 shadow-sm"
          : "border-border hover:border-primary/50 hover:bg-muted/50"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4
            className={`font-bold text-brand-dark ${compact ? "text-base" : "text-lg"}`}
          >
            {need.label}
          </h4>
          <p className="mt-1 text-sm text-muted-foreground">{need.desc}</p>
        </div>
        <div
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
            isSelected ? "border-primary bg-primary" : "border-muted-foreground"
          }`}
        >
          {isSelected && <CheckCircle2 className="h-3 w-3 text-brand-dark" />}
        </div>
      </div>
    </div>
  );
}
