import type { PortfolioProject } from "./types";

/**
 * Projects that may be listed publicly by name only.
 *
 * INTENTIONALLY EMPTY.
 *
 * An earlier revision of this file listed nine projects by name with
 * `*.vibepreview.com` preview URLs and one-line descriptions. None of those
 * names appear on the business owner's candidate list, and none of the URLs,
 * scopes or descriptions could be traced to repository evidence. They were
 * invented, which is exactly the failure mode this registry exists to prevent:
 * a preview deployment is not a public site, and an unverified project name
 * published as client work is a false claim.
 *
 * Nothing is added here until the business owner confirms, in writing:
 *   1. the project is a real YMBS engagement (not a prospect or demo build),
 *   2. the client permits being named publicly,
 *   3. the scope of work stated is accurate.
 *
 * Until then every unverified name lives in `projects-candidates.ts` as
 * `publicationStatus: "draft"` and is never rendered.
 *
 * When a project is cleared for name-only listing, add it here with
 * `publicationStatus: "approval-required"`, no metrics, no testimonial and no
 * outbound link. `previewUrl` may be stored for internal reference but the
 * projection in types.ts drops it, and portfolio.test.ts fails if it ever
 * reaches a rendered component.
 */
export const LISTED_PROJECTS: PortfolioProject[] = [];
