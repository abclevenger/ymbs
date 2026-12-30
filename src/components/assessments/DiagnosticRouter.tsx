import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DIAGNOSTIC_PROBLEMS,
  diagnose,
  practicesForProblems,
  servicesForProblems,
} from "@/lib/assessments/disciplines";

/**
 * Multi-select diagnostic router.
 *
 * The visitor picks every symptom that sounds familiar; the engine returns a
 * deterministic recommendation. Selection order is irrelevant — the engine
 * always reads problems in canonical order, so the same set of chips always
 * produces the same answer.
 */
export function DiagnosticRouter() {
  const [selected, setSelected] = useState<string[]>([]);

  const diagnosis = useMemo(() => diagnose(selected), [selected]);
  const practices = useMemo(() => practicesForProblems(selected), [selected]);
  const services = useMemo(() => servicesForProblems(selected), [selected]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const hasSelection = selected.length > 0;

  return (
    <section
      aria-labelledby="diagnostic-heading"
      className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Start here
        </p>
        <h2
          id="diagnostic-heading"
          className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl"
        >
          What are you experiencing?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Select everything that sounds familiar. We'll point you to the
          assessment or conversation that fits — and explain why.
        </p>
      </div>

      <div
        role="group"
        aria-label="Business problems"
        className="mt-6 grid gap-3 sm:grid-cols-2"
      >
        {DIAGNOSTIC_PROBLEMS.map((problem) => {
          const isOn = selected.includes(problem.id);
          return (
            <button
              key={problem.id}
              type="button"
              aria-pressed={isOn}
              onClick={() => toggle(problem.id)}
              className={cn(
                "group flex min-h-[44px] w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isOn
                  ? "border-primary bg-primary/10"
                  : "border-border bg-background hover:border-primary/50 hover:bg-muted",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                  isOn
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted-foreground/40 bg-card",
                )}
              >
                {isOn && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className="text-sm font-medium leading-snug text-foreground">
                {problem.label}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-6">
        {!hasSelection ? (
          <p className="rounded-xl border border-dashed border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
            Nothing selected yet. Pick one or more symptoms to see a
            recommendation.
          </p>
        ) : (
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              Recommended starting point
            </div>

            {diagnosis.primary && (
              <div className="mt-3">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {diagnosis.primary.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {diagnosis.primary.reason}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button asChild size="sm">
                    <Link to={diagnosis.primary.href}>
                      {diagnosis.primary.cta}
                      <ArrowRight
                        aria-hidden="true"
                        className="ml-1.5 h-4 w-4"
                      />
                    </Link>
                  </Button>
                  <button
                    type="button"
                    onClick={() => setSelected([])}
                    className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                    Clear selection
                  </button>
                </div>
              </div>
            )}

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              {diagnosis.rationale}
            </p>

            {diagnosis.secondary.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-primary/20 pt-4">
                {diagnosis.secondary.map((rec) => (
                  <li key={rec.href} className="text-sm">
                    <Link
                      to={rec.href}
                      className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                    >
                      {rec.name}
                    </Link>
                    <span className="text-muted-foreground">
                      {" "}
                      — {rec.reason}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {(practices.length > 0 || services.length > 0) && (
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-primary/20 pt-4 text-xs text-muted-foreground">
                {practices.length > 0 && (
                  <span>
                    Assessed areas:{" "}
                    <span className="text-foreground">
                      {practices.map((p) => p.name).join(", ")}
                    </span>
                  </span>
                )}
                {services.length > 0 && (
                  <span>
                    Related services:{" "}
                    <span className="text-foreground">
                      {services.map((s) => s.name).join(", ")}
                    </span>
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
