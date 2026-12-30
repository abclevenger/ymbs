import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCALE_FLAGSHIP } from "@/lib/assessments/disciplines";

const PILLARS = [
  { letter: "S", name: "Structure" },
  { letter: "C", name: "Culture" },
  { letter: "A", name: "Alignment" },
  { letter: "L", name: "Liability & Governance" },
  { letter: "E", name: "Execution" },
];

/**
 * SCALE™ is the flagship: it is the only assessment that reads the whole
 * organization, so it gets the full-width card rather than a slot in the grid.
 */
export function ScaleFlagship() {
  return (
    <section
      aria-labelledby="scale-flagship-heading"
      className="overflow-hidden rounded-2xl border border-primary/30 bg-dark-section text-white shadow-lg"
    >
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Flagship assessment
          </p>
          <h2
            id="scale-flagship-heading"
            className="mt-2 font-display text-2xl font-semibold sm:text-3xl"
          >
            {SCALE_FLAGSHIP.name}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
            {SCALE_FLAGSHIP.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {PILLARS.map((pillar) => (
              <span
                key={pillar.letter}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/90"
              >
                <span className="font-semibold text-primary">
                  {pillar.letter}
                </span>
                {pillar.name}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:justify-self-end">
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link to={SCALE_FLAGSHIP.href}>
                {SCALE_FLAGSHIP.cta}
                <ArrowRight aria-hidden="true" className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
            <span className="inline-flex items-center gap-1.5 text-xs text-white/70">
              <Clock aria-hidden="true" className="h-3.5 w-3.5" />
              About {SCALE_FLAGSHIP.minutes} minutes
            </span>
          </div>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/60">
            No contact information required to see your results.
          </p>
        </div>
      </div>
    </section>
  );
}
