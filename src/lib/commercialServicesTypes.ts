/**
 * Types for the commercial service registry.
 * Consumed by commercialServices.ts and commercialServicesData.ts.
 */

export type CommercialLayer = "assess" | "build" | "lead";

export type EngagementModel =
  | "project-based"
  | "fractional-leadership"
  | "strategic-advisory"
  | "implementation"
  | "integrated-advisory";

export type CapabilityCategory =
  | "operations"
  | "technology"
  | "communications"
  | "leadership"
  | "integrated";

export type IndustryApplicability =
  | "smb"
  | "nonprofit"
  | "law-firm"
  | "professional-services"
  | "mission-driven"
  | "all";

export type ApprovalStatus =
  | "approved" // existing and commercially available
  | "proposed" // defined, awaiting business-owner approval
  | "rd" // research and development
  | "not-available"; // intentionally retired / not offered

export interface CommercialService {
  /** Unique slug identifier (e.g. "scale-assessment"). */
  id: string;
  /** Customer-facing display name. */
  name: string;
  /** Capability category. */
  category: CapabilityCategory;
  /** Industries this service applies to. */
  industries: IndustryApplicability[];
  /** Engagement model(s) this service uses. */
  engagementModels: EngagementModel[];
  /** Assess / Build / Lead classification. */
  layer: CommercialLayer;
  /** The customer problem this service solves. */
  customerProblem: string;
  /** Short service description (customer-facing). */
  description: string;
  /** Representative deliverables (customer-facing). */
  deliverables: string[];
  /** Related assessment IDs (if any). */
  relatedAssessments: string[];
  /** Related service IDs (cross-sell / follow-on). */
  relatedServices: string[];
  /** CTA destination URL. */
  ctaHref: string;
  /** Commercial availability — only "approved" appears in public components. */
  approvalStatus: ApprovalStatus;
}
