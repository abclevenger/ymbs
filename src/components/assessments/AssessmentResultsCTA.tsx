/**
 * AssessmentResultsCTA — standardized closing CTA for assessment result screens.
 *
 * Fixes a conversion-critical defect: the legacy assessment result buttons
 * rendered "Get Clarity" as a bare <Button> with no navigation, so clicking
 * did nothing. This component wraps the primary and secondary actions in
 * real <Link>s and optionally surfaces approved related services from the
 * commercial registry as contextual next-step links.
 *
 * CTA hierarchy preserved:
 *   Primary:   Get Clarity            → /contact
 *   Secondary: Take the SCALE™ Assessment → /scale/assessment
 *
 * No fabricated outcomes, pricing, or contractual commitments.
 */
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { track } from "@/lib/analytics";
import type { CommercialService } from "@/lib/commercialServices";
import { SchedulingPanel } from "@/components/contact/SchedulingPanel";
import type { CalendarKey } from "@/lib/discovery/calendars";

export interface RecommendedServiceLink {
  id: string;
  name: string;
  ctaDestination: string;
}

interface AssessmentResultsCTAProps {
  /** Analytics source label, e.g. "technology_assessment". */
  sourcePage: string;
  /** Optional approved services to recommend as contextual next steps. */
  recommendedServices?: RecommendedServiceLink[];
  /** Optional retake handler (assessments keep their own retake logic). */
  onRetake?: () => void;
  /** Retake button label. */
  retakeLabel?: string;
  /** Compact theme for inline use inside an existing card. */
  theme?: "light" | "dark";
  /**
   * Optional advisor-specific calendar offered after results. Resolved through
   * the centralized calendar registry, never hard-coded per assessment.
   */
  calendarKey?: CalendarKey;
}

export default function AssessmentResultsCTA({
  sourcePage,
  recommendedServices = [],
  onRetake,
  retakeLabel = "Retake Assessment",
  theme = "light",
  calendarKey = "get-clarity",
}: AssessmentResultsCTAProps) {
  const isDark = theme === "dark";
  const hasRecs = recommendedServices.length > 0;

  return (
    <div className="w-full">
      {hasRecs && (
        <div
          className={`mb-6 rounded-xl p-6 text-left ${
            isDark
              ? "bg-white/[0.03] border border-white/10"
              : "bg-zinc-50 border border-zinc-200"
          }`}
        >
          <p
            className={`text-xs font-bold uppercase tracking-widest mb-3 ${
              isDark ? "text-primary" : "text-primary"
            }`}
          >
            Recommended YMBS Services
          </p>
          <ul className="space-y-3">
            {recommendedServices.map((s) => (
              <li key={s.id} className="flex items-start gap-3">
                <ArrowUpRight
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    isDark ? "text-primary" : "text-primary"
                  }`}
                />
                <span className={isDark ? "text-white/85" : "text-zinc-700"}>
                  <Link
                    to={s.ctaDestination}
                    onClick={() =>
                      track.assessmentReviewBooked(`${sourcePage}_${s.id}`)
                    }
                    className="font-semibold underline-offset-2 hover:underline"
                  >
                    {s.name}
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
        <Link
          to="/contact"
          onClick={() =>
            track.discoveryCallClick(`${sourcePage}_results_cta`, sourcePage)
          }
          className="flex-1 sm:flex-none"
        >
          <Button
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-6 h-auto rounded-full transition-all hover:-translate-y-0.5"
          >
            Get Clarity <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
        <Link
          to="/scale/assessment"
          onClick={() => track.assessmentStarted(`${sourcePage}_results_scale`)}
          className="flex-1 sm:flex-none"
        >
          <Button
            size="lg"
            variant="outline"
            className="w-full font-bold px-8 py-6 h-auto rounded-full border-zinc-300 hover:bg-zinc-50"
          >
            Take the SCALE™ Assessment
          </Button>
        </Link>
        {onRetake && (
          <Button
            size="lg"
            variant="outline"
            onClick={onRetake}
            className="font-bold px-8 py-6 h-auto rounded-full border-zinc-300 hover:bg-zinc-50"
          >
            {retakeLabel}
          </Button>
        )}
      </div>

      <p className="text-sm text-muted-foreground text-center">
        30 minutes · No obligation · Leave with clearer priorities
      </p>

      {/* Optional scheduling, resolved through the calendar registry. A
          configured calendar shows the booking embed; an unconfigured one shows
          the conversation-request fallback rather than a dead calendar. */}
      <SchedulingPanel
        calendarKey={calendarKey}
        heading="Or pick a time now"
        reason="Same conversation, booked directly. The calendar confirms the time — you'll get a confirmation once it's reserved."
        className="mt-6"
      />
    </div>
  );
}

/** Type re-export for callers that build recommendation lists from the registry. */
export type { CommercialService };
