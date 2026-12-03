/**
 * Commercial Service Registry — single source of truth for YMBS
 * commercial service offerings.
 *
 * This registry classifies existing YMBS capabilities into a three-layer
 * commercial architecture (Assess / Build / Lead) and tracks approval status
 * so unapproved or proposed services are never exposed in customer-facing
 * components.
 *
 * PUBLIC-FACING COMPONENTS MUST only surface services with
 * `approvalStatus === "approved"`.
 *
 * Internal pricing assumptions and delivery costs live ONLY in
 * PRICING-STRATEGY-INTERNAL.md — never in the public bundle.
 */

export type CommercialLayer = "assess" | "build" | "lead";

export type ApprovalStatus =
  | "approved" // existing & approved — may appear publicly
  | "proposed" // candidate offer — requires business-owner approval
  | "rd" // research / not currently deliverable
  | "unavailable"; // not currently offered

export type EngagementModel =
  "project" | "fractional" | "advisory" | "implementation";

export interface CommercialService {
  id: string;
  name: string;
  layer: CommercialLayer;
  category: string;
  industries: string[];
  engagementModel: EngagementModel;
  customerProblem: string;
  description: string;
  deliverables: string[];
  relatedAssessments: string[];
  relatedServices: string[];
  ctaDestination: string;
  approvalStatus: ApprovalStatus;
  recurringRevenuePotential: boolean;
  specialist: string;
}

/* ----------------------------------------------------------------------- */
/* ASSESS — customer acquisition layer                                    */
/* ----------------------------------------------------------------------- */

const ASSESS_SERVICES: CommercialService[] = [
  {
    id: "scale-assessment",
    name: "SCALE™ Organizational Readiness Assessment",
    layer: "assess",
    category: "Organizational",
    industries: ["SMB", "Nonprofit", "Law Firm", "Professional Services"],
    engagementModel: "project",
    customerProblem:
      "We know something needs to change, but we're not sure what to fix first.",
    description:
      "A 26-question diagnostic across Structure, Culture, Alignment, Liability & Governance, and Execution. Surfaces priority gaps and recommends where to focus.",
    deliverables: [
      "SCALE™ readiness scorecard",
      "Pillar-by-pillar findings",
      "Priority action roadmap",
      "Recommended next steps",
    ],
    relatedAssessments: ["scale-assessment"],
    relatedServices: ["operations-consulting", "technology-advisory"],
    ctaDestination: "/scale/assessment",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "YMBS",
  },
  {
    id: "technology-stack-assessment",
    name: "Technology Stack Assessment",
    layer: "assess",
    category: "Technology",
    industries: ["SMB", "Law Firm"],
    engagementModel: "project",
    customerProblem:
      "Our systems don't work together and we're paying for tools we don't fully use.",
    description:
      "A structured review of the technology stack, vendors, integrations, and costs — producing a Living Technology Record and improvement roadmap.",
    deliverables: [
      "Living Technology Record (inventory)",
      "Vendor & subscription review",
      "Integration opportunities",
      "Technology improvement roadmap",
    ],
    relatedAssessments: [
      "technology-stack-assessment",
      "system-health-assessment",
    ],
    relatedServices: ["technology-advisory", "crm-workflow"],
    ctaDestination: "/assessments/technology",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "cyber-readiness-assessment",
    name: "Cybersecurity Readiness Assessment",
    layer: "assess",
    category: "Technology",
    industries: ["SMB", "Law Firm", "Nonprofit"],
    engagementModel: "project",
    customerProblem:
      "We don't know where our security gaps are, and we can't afford a full-time security team.",
    description:
      "A risk-focused, not fear-based, review of cybersecurity readiness with prioritized remediation guidance.",
    deliverables: [
      "Cybersecurity readiness scorecard",
      "Risk identification",
      "Prioritized remediation roadmap",
    ],
    relatedAssessments: ["cyber-readiness-assessment"],
    relatedServices: ["technology-advisory"],
    ctaDestination: "/assessments/cyber-readiness",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "seo-assessment",
    name: "SEO & Digital Visibility Assessment",
    layer: "assess",
    category: "Technology",
    industries: ["SMB", "Professional Services"],
    engagementModel: "project",
    customerProblem: "We're not showing up where our customers are looking.",
    description:
      "A business-outcome-focused review of digital visibility, search performance, and discoverability — with practical improvement recommendations.",
    deliverables: [
      "Digital visibility scorecard",
      "Search performance review",
      "Improvement roadmap",
    ],
    relatedAssessments: ["seo-assessment"],
    relatedServices: ["website-seo", "technology-advisory"],
    ctaDestination: "/assessments/seo",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "system-health-assessment",
    name: "System Health Assessment",
    layer: "assess",
    category: "Technology",
    industries: ["SMB", "Nonprofit"],
    engagementModel: "project",
    customerProblem:
      "Our systems feel slow, fragile, or unreliable and we need a clear diagnosis.",
    description:
      "A diagnostic-first review of system health, performance, and reliability — leading to managed support where appropriate.",
    deliverables: [
      "System health report",
      "Performance & reliability findings",
      "Recommended support path",
    ],
    relatedAssessments: ["system-health-assessment"],
    relatedServices: ["technology-advisory"],
    ctaDestination: "/assessments/system-health",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "executive-readiness-review",
    name: "Executive Readiness Review",
    layer: "assess",
    category: "Communications",
    industries: ["Law Firm", "Nonprofit", "Professional Services"],
    engagementModel: "advisory",
    customerProblem: "Our leaders aren't ready for high-stakes public moments.",
    description:
      "A readiness review preparing leaders for high-stakes communications and public-facing moments.",
    deliverables: [
      "Executive readiness findings",
      "Coaching recommendations",
      "High-stakes preparation plan",
    ],
    relatedAssessments: ["executive-readiness-review"],
    relatedServices: ["communications-advisory", "leadership-advisory"],
    ctaDestination: "/executive-readiness-intensive",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Michelle Griffith, APR",
  },
  {
    id: "business-clarity-review",
    name: "Business Clarity Review",
    layer: "assess",
    category: "Organizational",
    industries: ["SMB", "Nonprofit"],
    engagementModel: "advisory",
    customerProblem:
      "We recognize operational challenges but don't know where to begin.",
    description:
      "An entry-level engagement for organizations that need organizational discovery, priority identification, and a recommended action roadmap before committing to a larger program.",
    deliverables: [
      "Organizational discovery summary",
      "Priority challenge identification",
      "SCALE™ findings overview",
      "Recommended action roadmap",
      "Executive briefing",
    ],
    relatedAssessments: ["scale-assessment"],
    relatedServices: [
      "operations-consulting",
      "technology-advisory",
      "leadership-advisory",
    ],
    ctaDestination: "/contact",
    approvalStatus: "proposed",
    recurringRevenuePotential: true,
    specialist: "YMBS",
  },
  {
    id: "technology-optimization-review",
    name: "Technology Optimization Review",
    layer: "assess",
    category: "Technology",
    industries: ["SMB", "Law Firm"],
    engagementModel: "advisory",
    customerProblem:
      "Disconnected systems, unnecessary technology spend, or inefficient workflows.",
    description:
      "A focused review of technology inventory, vendor and subscription costs, workflow assessment, integration opportunities, and risk identification — producing a technology improvement roadmap.",
    deliverables: [
      "Technology inventory",
      "Vendor & subscription review",
      "Workflow assessment",
      "Integration opportunities",
      "Risk identification",
      "Technology improvement roadmap",
    ],
    relatedAssessments: [
      "technology-stack-assessment",
      "system-health-assessment",
    ],
    relatedServices: ["technology-advisory", "crm-workflow"],
    ctaDestination: "/assessments/technology",
    approvalStatus: "proposed",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "fractional-executive-readiness-review",
    name: "Fractional Executive Readiness Review",
    layer: "assess",
    category: "Leadership",
    industries: ["SMB", "Nonprofit", "Professional Services"],
    engagementModel: "advisory",
    customerProblem:
      "We're considering ongoing executive leadership but aren't sure if a full-time hire makes sense.",
    description:
      "A leadership needs assessment, organizational capacity review, strategic priority clarification, recommended executive engagement model, and proposed accountability framework.",
    deliverables: [
      "Leadership needs assessment",
      "Organizational capacity review",
      "Strategic priorities summary",
      "Recommended executive engagement model",
      "Proposed accountability framework",
    ],
    relatedAssessments: ["scale-assessment"],
    relatedServices: ["fractional-coo", "leadership-advisory"],
    ctaDestination: "/contact",
    approvalStatus: "proposed",
    recurringRevenuePotential: true,
    specialist: "Nestor Ortiz",
  },
  {
    id: "communications-readiness-assessment",
    name: "Communications Readiness Assessment",
    layer: "assess",
    category: "Communications",
    industries: ["Nonprofit", "Law Firm"],
    engagementModel: "advisory",
    customerProblem: "Our messaging is inconsistent across audiences.",
    description:
      "A guided review of current communications materials and stakeholder landscape, producing a communications gap analysis and V.I.T.A.L.™ framework introduction.",
    deliverables: [
      "Communications gap analysis",
      "V.I.T.A.L.™ framework introduction",
      "Recommended next steps",
    ],
    relatedAssessments: ["executive-readiness-review"],
    relatedServices: ["communications-advisory"],
    ctaDestination: "/contact",
    approvalStatus: "proposed",
    recurringRevenuePotential: true,
    specialist: "Michelle Griffith, APR",
  },
];

/* ----------------------------------------------------------------------- */
/* BUILD — project revenue layer                                          */
/* ----------------------------------------------------------------------- */

const BUILD_SERVICES: CommercialService[] = [
  {
    id: "operations-consulting",
    name: "Business Process Improvement & Operations Consulting",
    layer: "build",
    category: "Operations",
    industries: ["SMB", "Nonprofit", "Law Firm"],
    engagementModel: "project",
    customerProblem: "Operations are chaotic, undocumented, or hard to scale.",
    description:
      "Structure, processes, execution, and organizational alignment that help businesses operate more effectively and scale intentionally.",
    deliverables: [
      "Business process maps",
      "Operational improvement roadmap",
      "SOPs and process documentation",
      "Accountability frameworks",
    ],
    relatedAssessments: ["scale-assessment"],
    relatedServices: ["leadership-advisory", "fractional-coo"],
    ctaDestination: "/services/operations",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Thania Clevenger",
  },
  {
    id: "technology-advisory",
    name: "Technology Modernization & Advisory",
    layer: "build",
    category: "Technology",
    industries: ["SMB", "Law Firm"],
    engagementModel: "project",
    customerProblem:
      "Technology is not aligned with how the organization actually works.",
    description:
      "Business technology, automation, cybersecurity, systems, and infrastructure aligned around organizational objectives.",
    deliverables: [
      "Technology roadmap",
      "Vendor evaluation matrices",
      "Systems architecture diagrams",
      "Automation workflows",
      "Living Technology Record",
    ],
    relatedAssessments: [
      "technology-stack-assessment",
      "cyber-readiness-assessment",
    ],
    relatedServices: ["crm-workflow", "website-seo"],
    ctaDestination: "/services/technology",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "crm-workflow",
    name: "CRM & Workflow Implementation",
    layer: "build",
    category: "Technology",
    industries: ["SMB", "Professional Services"],
    engagementModel: "implementation",
    customerProblem:
      "Customer relationships and revenue workflows are managed manually.",
    description:
      "CRM implementation, automation, and revenue-system builds that create visibility and reduce manual work.",
    deliverables: [
      "CRM workflow design",
      "Automation workflows",
      "Integration configuration",
      "Team training & knowledge transfer",
    ],
    relatedAssessments: ["technology-stack-assessment"],
    relatedServices: ["technology-advisory"],
    ctaDestination: "/services/technology",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "website-seo",
    name: "Website & SEO Implementation",
    layer: "build",
    category: "Technology",
    industries: ["SMB", "Law Firm", "Professional Services"],
    engagementModel: "project",
    customerProblem: "Our website isn't converting or being found.",
    description:
      "Website modernization and SEO implementation focused on business outcomes rather than vanity metrics.",
    deliverables: [
      "Website modernization plan",
      "SEO implementation",
      "Performance & accessibility improvements",
    ],
    relatedAssessments: ["seo-assessment"],
    relatedServices: ["technology-advisory"],
    ctaDestination: "/services/seo",
    approvalStatus: "approved",
    recurringRevenuePotential: false,
    specialist: "Ashley Clevenger",
  },
  {
    id: "communications-advisory",
    name: "Strategic Communications & PR Implementation",
    layer: "build",
    category: "Communications",
    industries: ["Nonprofit", "Law Firm", "Professional Services"],
    engagementModel: "project",
    customerProblem:
      "Messaging and stakeholder communications are inconsistent or reactive.",
    description:
      "Strategic communications, public relations, messaging, and brand support that strengthen how organizations communicate internally and externally.",
    deliverables: [
      "Stakeholder communication plans",
      "Messaging frameworks",
      "Strategic communications roadmap",
      "V.I.T.A.L.™ campaign deliverables",
    ],
    relatedAssessments: ["executive-readiness-review"],
    relatedServices: ["leadership-advisory"],
    ctaDestination: "/services/communications",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Michelle Griffith, APR",
  },
  {
    id: "leadership-advisory",
    name: "Leadership & Governance Implementation",
    layer: "build",
    category: "Leadership",
    industries: ["SMB", "Nonprofit", "Law Firm"],
    engagementModel: "implementation",
    customerProblem:
      "Leadership is stuck in day-to-day execution or lacks governance structure.",
    description:
      "Leadership systems, governance readiness, accountability, and decision support for organizations that need experience and direction.",
    deliverables: [
      "Executive briefing documents",
      "Organizational readiness reports",
      "Strategic planning frameworks",
      "Leadership action plans",
    ],
    relatedAssessments: ["scale-assessment"],
    relatedServices: ["fractional-coo", "operations-consulting"],
    ctaDestination: "/services/leadership",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Nestor Ortiz",
  },
];

/* ----------------------------------------------------------------------- */
/* LEAD — recurring revenue layer                                         */
/* ----------------------------------------------------------------------- */

const LEAD_SERVICES: CommercialService[] = [
  {
    id: "fractional-coo",
    name: "Fractional COO",
    layer: "lead",
    category: "Leadership",
    industries: ["SMB", "Nonprofit"],
    engagementModel: "fractional",
    customerProblem:
      "We need senior operational leadership but can't justify a full-time COO.",
    description:
      "Ongoing senior-level operational leadership, executive accountability, organizational alignment, and performance oversight without a full-time executive appointment.",
    deliverables: [
      "Ongoing strategic leadership",
      "Executive accountability frameworks",
      "Operational performance oversight",
    ],
    relatedAssessments: ["scale-assessment"],
    relatedServices: ["operations-consulting", "leadership-advisory"],
    ctaDestination: "/fractional-coo",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Thania Clevenger",
  },
  {
    id: "technology-advisory-retainer",
    name: "Fractional Technology Advisory",
    layer: "lead",
    category: "Technology",
    industries: ["SMB", "Law Firm"],
    engagementModel: "fractional",
    customerProblem:
      "We need ongoing technology leadership but not a full-time CIO.",
    description:
      "Ongoing technology advisory, vendor and stack management, and Living Technology Record maintenance as a recurring engagement.",
    deliverables: [
      "Ongoing technology advisory",
      "Living Technology Record management",
      "Periodic stack reviews",
    ],
    relatedAssessments: ["technology-stack-assessment"],
    relatedServices: ["technology-advisory"],
    ctaDestination: "/services/technology",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Ashley Clevenger",
  },
  {
    id: "communications-advisory-retainer",
    name: "Fractional Communications Advisory (Fractional CCO)",
    layer: "lead",
    category: "Communications",
    industries: ["Nonprofit", "Law Firm"],
    engagementModel: "fractional",
    customerProblem:
      "We need senior communications leadership without a full-time CCO.",
    description:
      "Ongoing senior communications leadership, V.I.T.A.L.™ campaign oversight, stakeholder alignment, and reputation support as a recurring engagement.",
    deliverables: [
      "Ongoing communications advisory",
      "V.I.T.A.L.™ campaign oversight",
      "Stakeholder alignment",
      "Reputation monitoring",
    ],
    relatedAssessments: ["executive-readiness-review"],
    relatedServices: ["communications-advisory"],
    ctaDestination: "/services/communications",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "Michelle Griffith, APR",
  },
  {
    id: "integrated-executive-advisory",
    name: "Integrated Fractional Executive Advisory",
    layer: "lead",
    category: "Leadership",
    industries: ["SMB", "Nonprofit", "Professional Services"],
    engagementModel: "fractional",
    customerProblem:
      "We need coordinated senior leadership across multiple disciplines.",
    description:
      "A coordinated fractional executive team spanning Operations, Technology, Communications, and Leadership — delivering integrated senior support without multiple full-time hires.",
    deliverables: [
      "Cross-discipline executive leadership",
      "Coordinated accountability",
      "Unified strategic direction",
    ],
    relatedAssessments: ["scale-assessment"],
    relatedServices: ["fractional-coo", "leadership-advisory"],
    ctaDestination: "/integrated-executive-advisory",
    approvalStatus: "approved",
    recurringRevenuePotential: true,
    specialist: "YMBS",
  },
];

/* ----------------------------------------------------------------------- */
/* REGISTRY                                                                */
/* ----------------------------------------------------------------------- */

export const COMMERCIAL_SERVICES: CommercialService[] = [
  ...ASSESS_SERVICES,
  ...BUILD_SERVICES,
  ...LEAD_SERVICES,
];

/** Only services that may appear in customer-facing components. */
export const APPROVED_SERVICES = COMMERCIAL_SERVICES.filter(
  (s) => s.approvalStatus === "approved",
);

/** Proposed offers awaiting business-owner approval. */
export const PROPOSED_SERVICES = COMMERCIAL_SERVICES.filter(
  (s) => s.approvalStatus === "proposed",
);

/** Services grouped by commercial layer. */
export const SERVICES_BY_LAYER = {
  assess: ASSESS_SERVICES,
  build: BUILD_SERVICES,
  lead: LEAD_SERVICES,
};

/** Helper for CRM lead qualification mapping (no custom field IDs invented). */
export const CRM_QUALIFICATION_MAP = {
  layer: {
    assess: "contact.commercial_layer",
    build: "contact.commercial_layer",
    lead: "contact.commercial_layer",
  },
  category: "contact.service_category",
  engagementModel: "contact.engagement_model",
  industry: "contact.industry",
  recurringRevenuePotential: "contact.recurring_revenue_potential",
} as const;
