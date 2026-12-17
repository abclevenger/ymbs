export type ContactNeedOption = {
  id: string;
  label: string;
  desc: string;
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
    desc: "Workflows, governance, audits",
  },
  {
    id: "technology",
    label: "Technology",
    desc: "Software, integrations, audits",
  },
  {
    id: "leadership",
    label: "Leadership",
    desc: "Alignment, coaching, planning",
  },
  {
    id: "communications",
    label: "Communications",
    desc: "Messaging, brand clarity",
  },
  {
    id: "strategic-messaging",
    label: "Strategic Messaging & Communications",
    desc: "Positioning, messaging clarity, executive communications",
  },
  {
    id: "website",
    label: "Website",
    desc: "Design, development, maintenance",
  },
  { id: "seo", label: "SEO", desc: "Search visibility, audits, strategy" },
  { id: "general", label: "General", desc: "Other inquiries or questions" },
];

export const NEEDS_IDS = NEEDS_OPTIONS.map((option) => option.id);
