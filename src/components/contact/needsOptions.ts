export type ContactNeedTier = "primary" | "secondary";

export type ContactNeedOption = {
  id: string;
  label: string;
  desc: string;
  /**
   * `primary` options are the four YMBS disciplines plus "not sure". `secondary`
   * options are specific interests that sit *under* a discipline rather than
   * competing with it — website, SEO and cybersecurity are technology
   * specialties, strategic messaging is a communications specialty.
   */
  tier: ContactNeedTier;
};

/**
 * Areas of help offered on the contact form. `id` values are what get sent to
 * the CRM as "Selected Needs", and are also the slugs accepted by
 * `/contact?service=<slug>` (see src/lib/contactPreselect.ts).
 */
export const NEEDS_OPTIONS: ContactNeedOption[] = [
  {
    id: "operations",
    label: "Operations",
    desc: "Workflows, governance, process, accountability",
    tier: "primary",
  },
  {
    id: "technology",
    label: "Technology",
    desc: "Systems, integrations, security, automation",
    tier: "primary",
  },
  {
    id: "communications",
    label: "Communications",
    desc: "Reputation, stakeholder and internal communication",
    tier: "primary",
  },
  {
    id: "leadership",
    label: "Leadership",
    desc: "Alignment, accountability, planning",
    tier: "primary",
  },
  {
    id: "not-sure",
    label: "I'm not sure — help me identify it",
    desc: "We'll start by working out what the real constraint is",
    tier: "primary",
  },

  // Secondary interests — specialties, not competing disciplines.
  {
    id: "strategic-messaging",
    label: "Strategic messaging",
    desc: "Positioning and message clarity (a communications specialty)",
    tier: "secondary",
  },
  {
    id: "website",
    label: "Website",
    desc: "Design, development, rebuilds (a technology specialty)",
    tier: "secondary",
  },
  {
    id: "seo",
    label: "SEO",
    desc: "Search visibility and content performance",
    tier: "secondary",
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    desc: "Risk, readiness, incident planning",
    tier: "secondary",
  },
  {
    id: "crm-automation",
    label: "CRM & automation",
    desc: "Pipelines, follow-up, workflow automation",
    tier: "secondary",
  },
  {
    id: "ai-automation",
    label: "AI & AI automation",
    desc: "Readiness, adoption, practical implementation",
    tier: "secondary",
  },
  {
    id: "general",
    label: "Something else",
    desc: "Other inquiries or questions",
    tier: "secondary",
  },
];

export const NEEDS_IDS = NEEDS_OPTIONS.map((option) => option.id);

export const PRIMARY_NEEDS = NEEDS_OPTIONS.filter(
  (option) => option.tier === "primary",
);

export const SECONDARY_NEEDS = NEEDS_OPTIONS.filter(
  (option) => option.tier === "secondary",
);

/** "Not sure" is mutually exclusive with naming a specific discipline. */
export const UNSURE_NEED_ID = "not-sure";

export const needLabel = (id: string): string =>
  NEEDS_OPTIONS.find((option) => option.id === id)?.label ?? id;
