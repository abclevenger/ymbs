/**
 * ServiceRelatedLinks — surfaces related assessments and services
 * from the commercial service registry as contextual internal links.
 *
 * Driven by the Phase 3.1 commercial registry so related offerings
 * stay in sync without manual maintenance.
 */

import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, Layers } from "lucide-react";
import {
  APPROVED_SERVICES,
  type CommercialService,
} from "@/lib/commercialServices";
import { track } from "@/lib/analytics";

interface ServiceRelatedLinksProps {
  /** The commercial service ID to look up relationships for. */
  serviceId: string;
  /** Optional override heading. */
  heading?: string;
}

function lookupById(id: string): CommercialService | undefined {
  return APPROVED_SERVICES.find((s) => s.id === id);
}

export default function ServiceRelatedLinks({
  serviceId,
  heading = "Where this fits",
}: ServiceRelatedLinksProps) {
  const service = lookupById(serviceId);
  if (!service) return null;

  const assessments = service.relatedAssessments
    .map(lookupById)
    .filter(Boolean) as CommercialService[];

  const related = service.relatedServices
    .map(lookupById)
    .filter(Boolean) as CommercialService[];

  if (assessments.length === 0 && related.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-light-section">
      <div className="max-w-6xl mx-auto px-6">
        <h2
          className="text-2xl md:text-3xl font-bold mb-3 text-foreground"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {heading}
        </h2>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          One coordinated team means the expertise you need is never far away.
        </p>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {assessments.length > 0 && (
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-primary mb-4 flex items-center gap-2">
                <ClipboardList className="w-4 h-4" />
                Recommended Assessments
              </p>
              <div className="space-y-3">
                {assessments.map((a) => (
                  <Link
                    key={a.id}
                    to={a.ctaDestination}
                    onClick={() =>
                      track.discoveryCallClick(
                        `related-assessment-${a.id}`,
                        a.name,
                      )
                    }
                    className="group flex items-start gap-3 p-4 rounded-lg border border-border hover:border-primary/40 transition-colors bg-card"
                  >
                    <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {a.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {a.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-primary mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Related Services
              </p>
              <div className="space-y-3">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    to={r.ctaDestination}
                    onClick={() =>
                      track.discoveryCallClick(
                        `related-service-${r.id}`,
                        r.name,
                      )
                    }
                    className="group flex items-start gap-3 p-4 rounded-lg border border-border hover:border-primary/40 transition-colors bg-card"
                  >
                    <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {r.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {r.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
