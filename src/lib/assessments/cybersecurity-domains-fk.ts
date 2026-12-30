import type { Question } from "./types";

/** Domains F–K: email, awareness, data, cloud, monitoring, goals. */
export const cyberQuestionsFK: Question[] = [
  {
    id: "mail-platform",
    section: "email",
    prompt: "Where does your email run?",
    kind: "single",
    options: [
      { value: "m365", label: "Microsoft 365" },
      { value: "google", label: "Google Workspace" },
      { value: "hosted", label: "Hosted Exchange or another provider" },
      { value: "onprem", label: "On-premises server" },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "mail-protection",
    section: "email",
    weight: 2,
    prompt:
      "Is email filtered for phishing and malicious attachments beyond the platform default?",
    kind: "single",
    options: [
      { value: "advanced", label: "Yes, advanced filtering", score: 5 },
      {
        value: "default",
        label: "Platform default only",
        score: 2,
        flags: ["default-email-filtering"],
        severity: "medium",
      },
      {
        value: "none",
        label: "No filtering",
        score: 0,
        flags: ["no-email-filtering"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "mail-auth",
    section: "email",
    modes: ["comprehensive"],
    prompt: "Are SPF, DKIM and DMARC configured for your domain?",
    help: "These three settings make it much harder for someone to send email that appears to come from your business.",
    kind: "single",
    options: [
      { value: "enforced", label: "All three, with DMARC enforcing", score: 5 },
      {
        value: "partial",
        label: "Some of them",
        score: 2,
        flags: ["partial-email-auth"],
        severity: "medium",
      },
      {
        value: "none",
        label: "None",
        score: 0,
        flags: ["no-email-auth"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "mail-backup",
    section: "email",
    modes: ["comprehensive"],
    prompt: "Is cloud email backed up independently of the provider?",
    kind: "single",
    options: [
      { value: "yes", label: "Yes", score: 5 },
      {
        value: "no",
        label: "No",
        score: 0,
        flags: ["no-email-backup"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "aware-training",
    section: "awareness",
    weight: 2,
    prompt: "Do staff receive security awareness training on an ongoing basis?",
    kind: "single",
    options: [
      { value: "ongoing", label: "Yes, recurring training", score: 5 },
      { value: "once", label: "Once at onboarding", score: 3 },
      {
        value: "none",
        label: "No training",
        score: 0,
        flags: ["no-training"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "aware-phishing",
    section: "awareness",
    prompt: "Have staff been through an authorized phishing simulation?",
    help: "A simulation uses a harmless test email to find out where training is needed — not to catch anyone out.",
    kind: "single",
    options: [
      { value: "recent", label: "Yes, in the last year", score: 5 },
      { value: "old", label: "Yes, but longer ago", score: 2 },
      {
        value: "no",
        label: "No",
        score: 0,
        flags: ["no-phishing-test"],
        severity: "medium",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "aware-report",
    section: "awareness",
    prompt:
      "If someone spots something suspicious, do they know exactly who to tell and how?",
    kind: "single",
    options: [
      { value: "documented", label: "Yes, a documented route", score: 4 },
      {
        value: "informal",
        label: "They would tell someone, informally",
        score: 2,
      },
      {
        value: "no",
        label: "There is no process",
        score: 0,
        flags: ["no-reporting-route"],
        severity: "medium",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "aware-ai",
    section: "awareness",
    modes: ["comprehensive"],
    prompt: "Is there a rule about what staff may paste into AI tools?",
    kind: "single",
    options: [
      { value: "policy", label: "Yes, a written rule", score: 5 },
      {
        value: "informal",
        label: "Informal guidance",
        score: 2,
        flags: ["informal-ai-policy"],
        severity: "medium",
      },
      {
        value: "none",
        label: "No rule",
        score: 0,
        flags: ["no-ai-policy"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "data-backup",
    section: "data",
    weight: 3,
    prompt: "How would you describe your backups today?",
    kind: "single",
    options: [
      {
        value: "immutable",
        label: "Automated, offsite and immutable",
        score: 5,
      },
      { value: "offsite", label: "Automated and offsite", score: 4 },
      {
        value: "local",
        label: "Automated but only on site",
        score: 2,
        flags: ["local-only-backups"],
        severity: "high",
      },
      {
        value: "manual",
        label: "Manual or irregular",
        score: 0,
        flags: ["manual-backups"],
        severity: "critical",
      },
      {
        value: "none",
        label: "No backups",
        score: 0,
        flags: ["no-backups"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "data-test",
    section: "data",
    prompt: "Have backups been test-restored in the last year?",
    help: "A backup you have never restored is a hope, not a control.",
    kind: "single",
    options: [
      { value: "yes", label: "Yes", score: 5 },
      {
        value: "no",
        label: "No",
        score: 1,
        flags: ["untested-backups"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "data-downtime",
    section: "data",
    prompt: "If systems were unavailable for a full day, what would happen?",
    kind: "single",
    options: [
      { value: "minor", label: "Inconvenient, we would manage" },
      { value: "significant", label: "Lost revenue and missed commitments" },
      {
        value: "severe",
        label: "We would stop operating",
        flags: ["high-downtime-impact"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "data-loss",
    section: "data",
    modes: ["comprehensive"],
    prompt: "If a day of records were lost, could you reconstruct them?",
    kind: "single",
    options: [
      { value: "yes", label: "Yes", score: 5 },
      { value: "partial", label: "Partially", score: 2 },
      {
        value: "no",
        label: "No",
        score: 0,
        flags: ["data-loss-risk"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "cloud-inventory",
    section: "cloud",
    modes: ["comprehensive"],
    prompt:
      "Do you have an up-to-date list of the cloud applications the business uses?",
    kind: "single",
    options: [
      { value: "yes", label: "Yes, maintained", score: 5 },
      {
        value: "rough",
        label: "A rough idea",
        score: 2,
        flags: ["no-app-inventory"],
        severity: "medium",
      },
      {
        value: "no",
        label: "No",
        score: 0,
        flags: ["no-app-inventory"],
        severity: "medium",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "cloud-shadow",
    section: "cloud",
    modes: ["comprehensive"],
    prompt:
      "How often do staff sign up for their own tools without IT or leadership knowing?",
    kind: "single",
    options: [
      { value: "never", label: "Rarely or never", score: 5 },
      {
        value: "sometimes",
        label: "Sometimes",
        score: 2,
        flags: ["shadow-it"],
        severity: "medium",
      },
      {
        value: "often",
        label: "Often",
        score: 0,
        flags: ["shadow-it"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "cloud-public",
    section: "cloud",
    modes: ["comprehensive"],
    prompt:
      "Do you operate a public website or online service that accepts customer input?",
    kind: "single",
    options: [
      {
        value: "managed",
        label: "Yes, and it is actively maintained",
        score: 4,
      },
      {
        value: "neglected",
        label: "Yes, but updates are irregular",
        score: 1,
        flags: ["neglected-web-app"],
        severity: "high",
      },
      { value: "no", label: "No", score: 5 },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "mon-active",
    section: "monitoring",
    weight: 2,
    prompt:
      "Is anyone actively watching for security events across your systems?",
    kind: "single",
    options: [
      {
        value: "managed",
        label: "Yes, a managed service watches continuously",
        score: 5,
      },
      {
        value: "internal",
        label: "Yes, but only during business hours",
        score: 3,
      },
      {
        value: "reactive",
        label: "Only when something seems wrong",
        score: 1,
        flags: ["reactive-monitoring"],
        severity: "high",
      },
      {
        value: "none",
        label: "No",
        score: 0,
        flags: ["no-monitoring"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "mon-incident",
    section: "monitoring",
    prompt:
      "Has the organization experienced a security incident in the last two years?",
    kind: "single",
    options: [
      { value: "no", label: "No" },
      {
        value: "contained",
        label: "Yes, and it was contained",
        flags: ["prior-incident"],
        severity: "medium",
      },
      {
        value: "significant",
        label: "Yes, and it caused significant disruption",
        flags: ["prior-incident"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "mon-active-incident",
    section: "monitoring",
    prompt:
      "Are you reporting a security incident that is happening right now?",
    help: "If something is happening now, do not rely on this questionnaire. Use the urgent contact route on the results page.",
    kind: "single",
    options: [
      { value: "no", label: "No" },
      {
        value: "yes",
        label: "Yes — something is happening now",
        flags: ["active-incident"],
        severity: "critical",
      },
    ],
  },

  {
    id: "goals-spend",
    section: "goals",
    prompt:
      "What is the organization's current annual spend on security tools and services?",
    kind: "single",
    options: [
      { value: "under5", label: "Under $5,000" },
      { value: "5to15", label: "$5,000 – $15,000" },
      { value: "15to50", label: "$15,000 – $50,000" },
      { value: "over50", label: "Over $50,000" },
      { value: "unknown", label: "Unknown", unknown: true },
    ],
  },
  {
    id: "goals-invest",
    section: "goals",
    prompt:
      "Is there budget available in the next twelve months to close gaps?",
    kind: "single",
    options: [
      { value: "approved", label: "Yes, approved" },
      { value: "possible", label: "Possibly, needs a business case" },
      { value: "none", label: "No" },
      { value: "unknown", label: "Not established yet", unknown: true },
    ],
  },
  {
    id: "goals-insurance",
    section: "goals",
    prompt: "Does the organization carry cyber insurance?",
    kind: "single",
    options: [
      { value: "current", label: "Yes, current policy" },
      { value: "renewing", label: "Yes, renewing soon" },
      { value: "none", label: "No" },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "goals-priority",
    section: "goals",
    prompt: "Which concern matters most to leadership right now?",
    kind: "single",
    options: [
      {
        value: "ransomware",
        label: "Ransomware or data loss",
        flags: ["priority-ransomware"],
        severity: "medium",
      },
      {
        value: "phishing",
        label: "Phishing and email compromise",
        flags: ["priority-phishing"],
        severity: "medium",
      },
      { value: "compliance", label: "Client or insurer requirements" },
      { value: "downtime", label: "Downtime and recovery" },
      { value: "unsure", label: "We have not decided", unknown: true },
    ],
  },
  {
    id: "goals-timeline",
    section: "goals",
    prompt: "How soon would you want to act on the findings?",
    kind: "single",
    options: [
      {
        value: "now",
        label: "Immediately",
        flags: ["urgent-timeline"],
        severity: "medium",
      },
      { value: "quarter", label: "This quarter" },
      { value: "year", label: "Within the year" },
      { value: "exploring", label: "Just exploring" },
    ],
  },
];
