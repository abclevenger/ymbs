import { ArrowRight, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { routeFromWeakestPillar } from "@/lib/scaleRouting";

interface Props {
  /** Letter of the lowest-scoring SCALE pillar (S, C, A, L or E). */
  weakestLetter: string;
  /** Display name of that pillar, used in the heading. */
  weakestName: string;
}

/**
 * "Who to talk to next" — turns a SCALE result into a named, human next step
 * instead of a generic contact button. Frontend only: no CRM writes, no
 * scoring changes.
 */
export function ScaleExecutiveRouting({ weakestLetter, weakestName }: Props) {
  const routing = routeFromWeakestPillar(weakestLetter);
  if (!routing) return null;

  const { primary, secondary, reason } = routing;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 mb-8">
      <div className="flex items-center gap-3 mb-4">
        <UserRound className="w-5 h-5 text-primary" aria-hidden="true" />
        <h3 className="text-lg font-bold text-foreground">
          Who to talk to first
        </h3>
      </div>

      <p className="text-sm text-muted-foreground mb-5">
        Your lowest score is {weakestName}. {reason}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
        <div className="flex-1">
          <p className="font-bold text-foreground">{primary.name}</p>
          <p className="text-sm text-muted-foreground">
            {primary.role} · {primary.discipline}
          </p>
          {secondary && (
            <p className="text-sm text-muted-foreground mt-1">
              Often paired with {secondary.name} ({secondary.discipline}).
            </p>
          )}
        </div>

        <Link
          to={primary.profilePath}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          View {primary.name.split(" ")[0]}&rsquo;s profile
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <p className="mt-5 text-xs text-muted-foreground leading-relaxed">
        Pillar results are a starting point for the conversation, not a
        professional assessment. Your YMBS lead will confirm the right mix of
        expertise for your organization.
      </p>
    </div>
  );
}

export default ScaleExecutiveRouting;
