/**
 * Portfolio data model — types and the public (rendered) projection.
 *
 * The registry is split across focused modules so no single file carries the
 * whole inventory:
 *
 *   types.ts               — this file: types + the public projection
 *   projects-published.ts  — projects with a detail page and measurements
 *   projects-listed.ts     — projects listed by name only (permission pending)
 *   projects-candidates.ts — inventory awaiting owner classification
 *   index.ts               — assembly + selectors
 *
 * WHY THE PROJECTION EXISTS
 * -------------------------
 * `toPublicProject()` is the only path from registry data to a component. It
 * strips private fields (preview URL, account identifiers) and drops
 * unapproved testimonials, so a component cannot accidentally render them.
 * `src/test/portfolio.test.ts` fails if a private field reaches a public view.
 */

/** How the project is currently reachable. Objectively verifiable. */
export type DeploymentStatus = "live" | "preview" | "none";

/**
 * What the project actually is. `unclassified` is the honest default until the
 * business owner confirms — never guess a client engagement.
 */
export type EngagementType =
  | "client-engagement"
  | "active-development"
  | "internal-product"
  | "prospect"
  | "demonstration-build"
  | "unclassified";

/**
 * `published`         — may render publicly with full detail and measurements.
 * `approval-required` — may be listed by name only; no metrics, no links.
 * `draft`             — internal only, not rendered.
 * `internal-only`     — never rendered anywhere public.
 */
export type PublicationStatus =
  | "published"
  | "approval-required"
  | "draft"
  | "internal-only";

export type ClientPermission =
  | "granted"
  | "pending"
  | "not-sought"
  | "not-required";

/** Publication evidence level, per PORTFOLIO-PUBLICATION-CHECKLIST.md. */
export type EvidenceLevel = 1 | 2 | 3 | 4;

export interface PortfolioMeasurement {
  label: string;
  value: string;
  /**
   * `true`  — reproduced from the repository or a recorded tool run.
   * `false` — reported by the owner but not independently re-measured.
   * Unverified measurements render with an explicit "Reported" label.
   */
  verified: boolean;
  source: string;
  measuredAt: string;
}

export interface PortfolioTestimonial {
  quote: string;
  author: string;
  title: string;
  /** Only `true` testimonials are ever rendered. */
  approved: boolean;
}

export interface PortfolioScreenshots {
  desktop?: string;
  tablet?: string;
  mobile?: string;
}

export interface PortfolioProject {
  slug: string;
  name: string;
  industry: string;
  /** Services delivered, as short labels used for filtering. */
  services: string[];
  technologies: string[];
  engagementType: EngagementType;
  deploymentStatus: DeploymentStatus;
  publicationStatus: PublicationStatus;
  clientPermission: ClientPermission;
  evidenceLevel: EvidenceLevel;
  featured: boolean;
  /** Public production domain only. Never a preview host. */
  liveUrl?: string;
  /** PRIVATE. Never rendered. Guarded by portfolio.test.ts. */
  previewUrl?: string;
  /** PRIVATE account identifiers. Never rendered. */
  highLevelLocationId?: string;
  aiStudioProjectId?: string;
  /** Short scope description. Existing approved copy for listed projects. */
  description?: string;
  /** Required for published projects. */
  challenge?: string;
  scope?: string;
  deliverables?: string[];
  measurements?: PortfolioMeasurement[];
  /** Verified business outcomes only. Empty until evidence exists. */
  outcomes?: string[];
  testimonial?: PortfolioTestimonial;
  screenshots?: PortfolioScreenshots;
  /** Slug of a related case study under /case-studies/. */
  caseStudySlug?: string;
  lastAuditDate: string;
  relatedServices?: { label: string; link: string }[];
  /** Why the classification is what it is. Internal docs only. */
  classificationNote?: string;
}

/* ----------------------------------------------------------------------- */
/* Public (rendered) shape                                                 */
/* ----------------------------------------------------------------------- */

export interface PublicPortfolioProject {
  slug: string;
  name: string;
  industry: string;
  services: string[];
  technologies: string[];
  engagementType: EngagementType;
  deploymentStatus: DeploymentStatus;
  liveUrl?: string;
  description?: string;
  challenge?: string;
  scope?: string;
  deliverables: string[];
  measurements: PortfolioMeasurement[];
  outcomes: string[];
  testimonial?: PortfolioTestimonial;
  screenshots?: PortfolioScreenshots;
  caseStudySlug?: string;
  lastAuditDate: string;
  relatedServices: { label: string; link: string }[];
  featured: boolean;
  /** True when the project has a detail page and full published detail. */
  documented: boolean;
}

/**
 * Listing-only view: name, industry and deployment status. Deliberately
 * carries no measurements, no links and no preview URL.
 */
export interface ListedProject {
  slug: string;
  name: string;
  industry: string;
  services: string[];
  description?: string;
  deploymentStatus: DeploymentStatus;
  documented: boolean;
}

/* ----------------------------------------------------------------------- */
/* Projection                                                              */
/* ----------------------------------------------------------------------- */

/**
 * Strip a project down to what is safe to render.
 *
 * Returns `null` for anything that is not published — callers must handle the
 * null rather than falling back to raw registry data.
 */
export function toPublicProject(
  project: PortfolioProject,
): PublicPortfolioProject | null {
  if (project.publicationStatus !== "published") return null;

  return {
    slug: project.slug,
    name: project.name,
    industry: project.industry,
    services: project.services,
    technologies: project.technologies,
    engagementType: project.engagementType,
    deploymentStatus: project.deploymentStatus,
    liveUrl: project.liveUrl,
    description: project.description,
    challenge: project.challenge,
    scope: project.scope,
    deliverables: project.deliverables ?? [],
    measurements: project.measurements ?? [],
    outcomes: project.outcomes ?? [],
    testimonial:
      project.testimonial && project.testimonial.approved
        ? project.testimonial
        : undefined,
    screenshots: project.screenshots,
    caseStudySlug: project.caseStudySlug,
    lastAuditDate: project.lastAuditDate,
    relatedServices: project.relatedServices ?? [],
    featured: project.featured,
    documented: true,
  };
}

/** Human-readable deployment label. Never exposes the preview host. */
export function deploymentLabel(status: DeploymentStatus): string {
  switch (status) {
    case "live":
      return "Live site";
    case "preview":
      return "Preview build";
    default:
      return "Not deployed";
  }
}
