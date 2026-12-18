/**
 * YMBS Portfolio Registry — assembly and selectors.
 *
 * WHY THIS EXISTS
 * ---------------
 * The previous /portfolio page hard-coded nine projects with invented
 * performance claims ("+45% Lead Conversion", "Top 3 Local SEO Ranking") and
 * linked every card to a private `*.vibepreview.com` preview URL. Both were
 * wrong:
 *
 *   - A percentage result with no baseline, measurement source or client
 *     approval is a fabricated claim. See PORTFOLIO-PUBLICATION-CHECKLIST.md
 *     Level 3 and EVIDENCE_REGISTRY in verifiedProof.ts.
 *   - A preview deployment is not a public site. Publishing preview URLs
 *     exposes unpublished client work and internal hosting identifiers.
 *
 * This registry replaces that with a governed model. Only
 * `publicationStatus: "published"` projects get a detail page, a sitemap entry
 * and a rendered measurement table.
 *
 * WHAT THIS FILE DOES NOT DO
 * --------------------------
 * It does not decide whether a project is a completed client engagement. That
 * requires the business owner. Projects whose status cannot be established
 * from repository evidence stay `unclassified` and are never described as
 * completed client work.
 */

import {
  PUBLISHED_PROJECTS,
} from "./projects-published";
import { LISTED_PROJECTS } from "./projects-listed";
import { CANDIDATE_PROJECTS } from "./projects-candidates";
import {
  toPublicProject,
  type ListedProject,
  type PortfolioProject,
  type PublicPortfolioProject,
} from "./types";

export * from "./types";

/** Every project in the inventory, published and not. */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  ...PUBLISHED_PROJECTS,
  ...LISTED_PROJECTS,
  ...CANDIDATE_PROJECTS,
];

/* ----------------------------------------------------------------------- */
/* Unverified claims removed from the public portfolio                     */
/* ----------------------------------------------------------------------- */

/**
 * Audit trail for the fabricated results the previous /portfolio page
 * rendered. Kept in the repository so the removal is reviewable and so the
 * claims cannot quietly return. None of these may be re-published without a
 * baseline, a measurement source and written client approval.
 */
export const REMOVED_UNVERIFIED_CLAIMS: {
  project: string;
  claim: string;
  reason: string;
}[] = [
  {
    project: "Davis Wren CPA",
    claim: "+45% Lead Conversion",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "Doctor Mold Pro",
    claim: "+45% Lead Conversion Rate",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "Doctor Mold Pro",
    claim: "-30% Cost Per Lead",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "John T. Floyd Law Firm",
    claim: "+60% Organic Traffic",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "Mar Marina",
    claim: "+35% Quote Requests",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "Carbon Cat Charters",
    claim: "+50% Direct Bookings",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "ASA Corp",
    claim: "+40% Corporate Inquiries",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "BizLaw Lawyers",
    claim: "+55% Consultation Requests",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "BizLaw Lawyers",
    claim: "Top 3 Local SEO Ranking",
    reason: "No rank-tracking source, keyword or date on record",
  },
  {
    project: "Kinsfolk Mortgage",
    claim: "+45% Application Starts",
    reason: "No baseline, measurement source or client approval on record",
  },
  {
    project: "Green Built Alliance",
    claim: "+30% Member Engagement",
    reason: "No baseline, measurement source or client approval on record",
  },
];

/* ----------------------------------------------------------------------- */
/* Selectors                                                               */
/* ----------------------------------------------------------------------- */

/** Projects that may be listed publicly by name (no metrics, no links). */
export function getListedProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter(
    (p) =>
      p.publicationStatus !== "internal-only" &&
      p.publicationStatus !== "draft" &&
      p.deploymentStatus !== "none",
  );
}

/** Projects with a detail page, measurements and a sitemap entry. */
export function getPublishedProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter((p) => p.publicationStatus === "published");
}

/** Slugs that must exist as real routes (registry, edge, sitemap). */
export function getPublishedSlugs(): string[] {
  return getPublishedProjects().map((p) => p.slug);
}

/** Route paths for published detail pages. */
export function getPublishedProjectPaths(): string[] {
  return getPublishedSlugs().map((slug) => `/portfolio/${slug}`);
}

/** Safe public view of every published project. */
export function getPublicProjects(): PublicPortfolioProject[] {
  return getPublishedProjects()
    .map(toPublicProject)
    .filter((p): p is PublicPortfolioProject => p !== null);
}

/** Safe public view of one published project, or null. */
export function getPublicProject(slug: string): PublicPortfolioProject | null {
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  return project ? toPublicProject(project) : null;
}

/** Listing-only view — no measurements, no links, no preview URL. */
export function getPublicListing(): ListedProject[] {
  return getListedProjects().map((p) => ({
    slug: p.slug,
    name: p.name,
    industry: p.industry,
    services: p.services,
    description: p.description,
    deploymentStatus: p.deploymentStatus,
    documented: p.publicationStatus === "published",
  }));
}

/** Filter facets for the portfolio grid. */
export function getPortfolioIndustries(): string[] {
  return Array.from(new Set(getListedProjects().map((p) => p.industry))).sort();
}

export function getPortfolioServices(): string[] {
  return Array.from(
    new Set(getListedProjects().flatMap((p) => p.services)),
  ).sort();
}
