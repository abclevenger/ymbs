import type { PortfolioProject } from "./types";

/**
 * Candidate project inventory.
 *
 * These names come from the business owner's candidate list and from
 * PORTFOLIO-PUBLICATION-CHECKLIST.md. None of them can be classified from
 * repository evidence alone, so every entry is `engagementType:
 * "unclassified"` with `publicationStatus: "draft"` — not rendered anywhere
 * public until the owner confirms what each one actually is.
 *
 * Do not promote an entry here to `published` without:
 *   - a confirmed engagement type,
 *   - written client permission,
 *   - a measurement source for any number published.
 */

const AUDIT_DATE = "2026-12-18";

/** Candidate with no evidence in the repository beyond its name. */
function candidate(
  slug: string,
  name: string,
  industry: string,
  classificationNote = "Candidate project. No deployment, scope or permission evidence in the repository.",
): PortfolioProject {
  return {
    slug,
    name,
    industry,
    services: [],
    technologies: [],
    engagementType: "unclassified",
    deploymentStatus: "none",
    publicationStatus: "draft",
    clientPermission: "not-sought",
    evidenceLevel: 1,
    featured: false,
    lastAuditDate: AUDIT_DATE,
    classificationNote,
  };
}

export const CANDIDATE_PROJECTS: PortfolioProject[] = [
  candidate(
    "el-meson-de-pepe",
    "El Mesón de Pepe",
    "Hospitality",
    "Named in PORTFOLIO-PUBLICATION-CHECKLIST.md as awaiting business-owner approval. No deployment or scope evidence in the repository.",
  ),
  candidate("vent-doctor", "Vent Doctor", "Home Services"),
  candidate(
    "dirty-dryer-vent-cleaning",
    "Dirty Dryer Vent Cleaning",
    "Home Services",
  ),
  candidate("signs-by-asap", "Signs By ASAP", "Signage & Manufacturing"),
  candidate("on-site-towing", "On-Site Towing", "Automotive Services"),
  candidate("iceberg-heating-cooling", "Iceberg Heating & Cooling", "HVAC"),
  candidate("top-sliding-door", "Top Sliding Door", "Home Services"),
  candidate("florida-internet", "Florida Inter.net", "Telecommunications"),
  candidate("aquanauts", "AQUANAUTS", "Marine & Recreation"),
  candidate("igolf4vets", "iGolf4VETS", "Nonprofit / Veterans"),
  candidate(
    "learning-gate",
    "Learning Gate",
    "Education",
    "Listed in PORTFOLIO-PUBLICATION-CHECKLIST.md as website modernization, awaiting business-owner approval.",
  ),
  candidate(
    "labelle-downtown-revitalization",
    "LaBelle Downtown Revitalization",
    "Community Development",
  ),
  candidate(
    "mission-impact-legal",
    "Mission Impact Legal Advisors",
    "Legal Services",
    "Listed in PORTFOLIO-PUBLICATION-CHECKLIST.md as legal technology, awaiting business-owner approval. Also a referral partner on /partners.",
  ),
  candidate(
    "alliance-party",
    "Alliance Party",
    "Political Organization",
    "Candidate project. Political affiliation requires explicit owner approval before any public listing.",
  ),
  candidate(
    "range-local",
    "RangeLocal",
    "Software",
    "Listed in PORTFOLIO-PUBLICATION-CHECKLIST.md as software development, awaiting business-owner approval.",
  ),
  {
    slug: "elevation",
    name: "Elevation",
    industry: "Customer Experience Platform",
    services: [],
    technologies: [],
    engagementType: "internal-product",
    deploymentStatus: "none",
    publicationStatus: "internal-only",
    clientPermission: "not-required",
    evidenceLevel: 1,
    featured: false,
    lastAuditDate: AUDIT_DATE,
    classificationNote:
      "YMBS internal platform (see MASTER-PLAN.md brand architecture). Not a client engagement; never listed as one.",
  },
];
