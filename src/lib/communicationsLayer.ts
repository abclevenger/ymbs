/**
 * Communications as a shared layer across the SCALE™ pillars.
 *
 * Public-facing content only. Internal operating detail (KPI reporting owners,
 * partner-agreement IP terms, internal product roadmap) is intentionally
 * excluded from this module.
 */

export const communicationsFrameworkLine =
  "Strategic communications runs across every pillar, so that what the organization builds is understood, adopted and trusted.";

export interface PillarCommunications {
  letter: string;
  pillar: string;
  adds: string;
}

export const pillarCommunications: PillarCommunications[] = [
  {
    letter: "S",
    pillar: "Structure",
    adds: "Clear internal channels, ready-to-use message templates, a brand voice guide, communications SOPs and smooth approval workflows.",
  },
  {
    letter: "C",
    pillar: "Culture",
    adds: "Confident leadership messaging, well-supported transitions, clear delegation announcements, and executive presence coaching for presentations, media and community meetings.",
  },
  {
    letter: "A",
    pillar: "Alignment",
    adds: "Distinctive positioning, consistent key messages and a strong brand promise — V.I.T.A.L.™ campaigns that turn growth goals into visibility.",
  },
  {
    letter: "L",
    pillar: "Liability & Governance Readiness",
    adds: "Reputation stewardship, prepared responses, thoughtful disclosure practices, and timely collaboration with counsel (for example, attorney advertising standards).",
  },
  {
    letter: "E",
    pillar: "Execution",
    adds: "A concise communications plan for each major initiative, so the right people hear the right message at the right time.",
  },
];

export interface VitalConnection {
  method: string;
  connection: string;
}

export const vitalConnections: VitalConnection[] = [
  {
    method: "Discovery",
    connection:
      "Communications questions inside the SCALE™ Assessment give a fuller picture from day one, alongside the operational and technology findings.",
  },
  {
    method: "V.I.T.A.L.™",
    connection:
      "Visibility, Interest, Trial, Acceptance and Loyalty become milestones in a communications workstream — from core messaging and brand voice, to a launch or visibility campaign, to thought leadership and reputation stewardship.",
  },
  {
    method: "Packaged offerings",
    connection:
      "Industry-specific communications packages fit as overlays on the same method: self-guided resources for teams who want to run it themselves, and done-for-you engagements for teams who want it delivered.",
  },
  {
    method: "Measurement",
    connection:
      "Communications results are tracked on the same scorecard as the rest of the engagement — brand voice consistency, message clarity, internal reach, executive readiness, response preparedness, visibility, engagement, inquiries, conversion, retention and referrals.",
  },
];

export interface CommunicationsOpportunity {
  title: string;
  body: string;
}

export const communicationsLeadershipOpportunities: CommunicationsOpportunity[] =
  [
    {
      title: "Onboarding communications",
      body: "Welcoming a team into a new engagement is the moment to set the tone. Communications can draft onboarding messages, notification copy and response-time commitments for approval.",
    },
    {
      title: "Human review of AI-assisted drafts",
      body: "Meeting summaries and draft executive reports benefit from a reviewer. A senior communications voice keeps client-facing output true to the brand.",
    },
    {
      title: "Executive reporting format",
      body: "A consistent structure that leads with results, then decisions, then next priorities — so leadership reads the same story every time.",
    },
    {
      title: "Positioning and launch story",
      body: "A short boilerplate and launch narrative that explains the framework, the expertise and the technology in plain language.",
    },
    {
      title: "Methodology ownership",
      body: "V.I.T.A.L.™, the discovery method and the communications templates are documented and attributed alongside SCALE™ so ownership is clear as they are shared.",
    },
];

export interface CommunicationsKpi {
  n: number;
  stage: string;
  kpi: string;
  measurement: string;
  pillar: string;
  owner: string;
}

/**
 * Brand Voice and Messaging Scorecard — public-facing measurement view.
 *
 * Owner labels are intentionally generic (engagement roles, not staff names) so
 * this can be published without exposing internal assignments.
 */
export const communicationsKpis: CommunicationsKpi[] = [
  {
    n: 1,
    stage: "Brand voice",
    kpi: "Brand voice consistency",
    measurement:
      "Share of sampled client-facing content — website, releases, team messages — that meets the brand voice guide.",
    pillar: "Structure",
    owner: "YMBS communications lead",
  },
  {
    n: 2,
    stage: "Brand voice",
    kpi: "AI draft approval rate",
    measurement:
      "Share of AI-assisted drafts approved with only light voice edits.",
    pillar: "Structure",
    owner: "YMBS communications lead, with automation lead",
  },
  {
    n: 3,
    stage: "Messaging",
    kpi: "Key message clarity",
    measurement:
      "Share of leaders and staff who can state the core messages accurately in a short pulse check.",
    pillar: "Alignment",
    owner: "YMBS communications lead, with client owner",
  },
  {
    n: 4,
    stage: "Internal alignment",
    kpi: "Internal message reach",
    measurement:
      "Share of staff who open or confirm key announcements.",
    pillar: "Culture",
    owner: "Client operations lead",
  },
  {
    n: 5,
    stage: "Internal alignment",
    kpi: "Executive readiness",
    measurement:
      "Leaders coached and rated ready for presentations, media and community meetings.",
    pillar: "Culture",
    owner: "YMBS communications lead",
  },
  {
    n: 6,
    stage: "Internal alignment",
    kpi: "Response preparedness",
    measurement:
      "Prepared response plan in place and reviewed on schedule.",
    pillar: "Liability & Governance Readiness",
    owner: "YMBS communications lead, with counsel as needed",
  },
  {
    n: 7,
    stage: "Visibility",
    kpi: "Reach and share of voice",
    measurement:
      "Media placements, audience reach and share of voice in the client's market.",
    pillar: "Alignment",
    owner: "YMBS communications lead",
  },
  {
    n: 8,
    stage: "Interest",
    kpi: "Audience engagement",
    measurement:
      "Website visits, content engagement and newsletter sign-ups.",
    pillar: "Alignment",
    owner: "Client operations lead",
  },
  {
    n: 9,
    stage: "Trial",
    kpi: "Inquiries and consults",
    measurement:
      "New inquiries and consultation bookings attributed to campaigns.",
    pillar: "Execution",
    owner: "Client operations lead",
  },
  {
    n: 10,
    stage: "Acceptance",
    kpi: "Inquiry-to-client conversion",
    measurement: "Share of inquiries that become clients.",
    pillar: "Execution",
    owner: "Client leadership",
  },
  {
    n: 11,
    stage: "Loyalty",
    kpi: "Retention and referrals",
    measurement: "Client retention, referrals and positive reviews.",
    pillar: "Alignment",
    owner: "Client leadership, with YMBS communications lead",
  },
];

export const scorecardNote =
  "Baselines are set during discovery and reviewed at each SCALE™ reassessment. Indicators are scoped to the engagement, and not every organization tracks all eleven.";
