/**
 * Deterministic assessment → recommended approved-service mapping.
 *
 * Uses the commercial service registry as the authoritative source so
 * only approved services are ever recommended. Recommendations are
 * deterministic rules based on assessment type (and, for SCALE, the
 * weakest pillar) — never random or invented.
 *
 * No fabricated outcomes, pricing, or contractual commitments.
 */
import {
  APPROVED_SERVICES,
  type CommercialService,
} from "@/lib/commercialServices";
import type { RecommendedServiceLink } from "@/components/assessments/AssessmentResultsCTA";

/** Approved services keyed by id for O(1) lookup. */
const APPROVED_BY_ID = new Map<string, CommercialService>(
  APPROVED_SERVICES.map((s) => [s.id, s]),
);

/** Resolve a set of approved service ids to public recommendation links. */
function resolve(ids: string[]): RecommendedServiceLink[] {
  return ids
    .map((id) => APPROVED_BY_ID.get(id))
    .filter((s): s is CommercialService => Boolean(s))
    .map((s) => ({
      id: s.id,
      name: s.name,
      ctaDestination: s.ctaDestination,
    }));
}

/** SCALE pillar letters → approved service ids. */
const SCALE_PILLAR_SERVICES: Record<string, string[]> = {
  S: ["operations-consulting"],
  C: ["leadership-advisory"],
  A: ["leadership-advisory", "integrated-executive-advisory"],
  L: ["leadership-advisory"],
  E: ["operations-consulting"],
};

/**
 * Map a SCALE weakest-pillar letter to recommended approved services.
 * Falls back to the integrated executive advisory when the pillar is unknown.
 */
export function scalePillarRecommendations(
  weakestLetter: string,
): RecommendedServiceLink[] {
  const ids = SCALE_PILLAR_SERVICES[weakestLetter] ?? [
    "integrated-executive-advisory",
  ];
  return resolve(ids);
}

/** Map a standalone assessment type to recommended approved services. */
const ASSESSMENT_SERVICES: Record<string, string[]> = {
  technology: ["technology-advisory", "crm-workflow"],
  cyber: ["technology-advisory", "leadership-advisory"],
  seo: ["website-seo"],
  "system-health": ["operations-consulting", "technology-advisory"],
  "executive-readiness": ["leadership-advisory", "communications-advisory"],
};

export function assessmentRecommendations(
  assessmentType: string,
): RecommendedServiceLink[] {
  const ids = ASSESSMENT_SERVICES[assessmentType] ?? [];
  return resolve(ids);
}
