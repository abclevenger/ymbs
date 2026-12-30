import type { Question, Section } from "./types";

export const cyberSections: Section[] = [
  {
    id: "governance",
    letter: "A",
    title: "Security Governance & Strategy",
    summary:
      "Who owns security, and whether there is a plan behind the spending.",
  },
  {
    id: "privacy",
    letter: "B",
    title: "Privacy, Regulatory & Industry Requirements",
    summary:
      "Obligations you have told us about. We do not determine applicability.",
  },
  {
    id: "network",
    letter: "C",
    title: "Network & Infrastructure Security",
    summary: "What stands between the internet and your systems.",
  },
  {
    id: "endpoint",
    letter: "D",
    title: "Endpoint & Device Protection",
    summary:
      "Laptops, desktops and servers — the machines people actually use.",
  },
  {
    id: "identity",
    letter: "E",
    title: "Identity & Access Management",
    summary: "How people prove who they are, and what they can reach.",
  },
  {
    id: "email",
    letter: "F",
    title: "Email & Collaboration Security",
    summary: "The most common way an attacker gets a foothold.",
  },
  {
    id: "awareness",
    letter: "G",
    title: "Employee Security Awareness",
    summary: "Your team is either a control or a gap. Usually both.",
  },
  {
    id: "data",
    letter: "H",
    title: "Data Protection & Recovery",
    summary:
      "Backups, recovery objectives, and what downtime actually costs you.",
  },
  {
    id: "cloud",
    letter: "I",
    title: "Cloud & Application Security",
    summary: "The systems you run outside your own building.",
  },
  {
    id: "monitoring",
    letter: "J",
    title: "Monitoring & Incident Response",
    summary: "Whether you would notice, and what you would do next.",
  },
  {
    id: "goals",
    letter: "K",
    title: "Budget, Insurance & Business Goals",
    summary: "What you are prepared to invest, and what matters most.",
  },
];

const ladder = (noLabels: Partial<Record<string, string>> = {}) => [
  { value: "yes", label: "Yes", score: 5 },
  { value: "partial", label: "Partially", score: 3 },
  { value: "no", label: noLabels.no ?? "No", score: 0 },
  { value: "unsure", label: "Not sure", unknown: true },
  { value: "na", label: "Not applicable", exclude: true },
];

/** Domains A–E. */
export const cyberQuestionsAE: Question[] = [
  {
    id: "gov-owner",
    section: "governance",
    weight: 2,
    prompt:
      "Does someone in the organization clearly own information security?",
    help: "Ownership means a named person accountable for security decisions — not just someone who fixes computers.",
    kind: "single",
    options: [
      {
        value: "dedicated",
        label: "A dedicated security role or leader",
        score: 5,
      },
      { value: "shared", label: "Shared among IT and leadership", score: 3 },
      {
        value: "informal",
        label: "Whoever handles technology generally",
        score: 1,
      },
      {
        value: "nobody",
        label: "No one is clearly responsible",
        score: 0,
        flags: ["no-owner"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "gov-policies",
    section: "governance",
    prompt:
      "Do you have written security policies your staff are expected to follow?",
    kind: "single",
    options: [
      { value: "current", label: "Yes, written and reviewed", score: 5 },
      { value: "draft", label: "Yes, but outdated or unreviewed", score: 2 },
      {
        value: "none",
        label: "No written policies",
        score: 0,
        flags: ["no-policies"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "gov-risk",
    section: "governance",
    prompt:
      "Has the organization completed a security risk assessment in the last two years?",
    kind: "single",
    options: [
      { value: "yes", label: "Yes", score: 5 },
      { value: "older", label: "Yes, but longer ago", score: 2 },
      {
        value: "no",
        label: "No",
        score: 0,
        flags: ["no-risk-assessment"],
        severity: "medium",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "gov-ir-plan",
    section: "governance",
    weight: 2,
    prompt:
      "Is there a written incident response plan, and has it been exercised?",
    help: "An incident response plan says who to call, what to shut down, and who talks to customers when something goes wrong.",
    kind: "single",
    options: [
      {
        value: "exercised",
        label: "Plan exists and has been tested",
        score: 5,
      },
      {
        value: "written",
        label: "Plan exists but has never been tested",
        score: 3,
      },
      {
        value: "none",
        label: "No written plan",
        score: 0,
        flags: ["no-ir-plan"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "gov-budget",
    section: "governance",
    prompt:
      "Is security funded through a recurring budget line rather than one-off purchases?",
    kind: "single",
    options: [
      { value: "recurring", label: "Recurring budget line", score: 5 },
      { value: "project", label: "Project-by-project only", score: 2 },
      {
        value: "none",
        label: "No security budget",
        score: 0,
        flags: ["no-security-budget"],
        severity: "medium",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "priv-data",
    section: "privacy",
    modes: ["comprehensive"],
    prompt: "What kinds of sensitive data does the organization handle?",
    kind: "multi",
    options: [
      { value: "pii", label: "Customer or donor personal information" },
      {
        value: "payment",
        label: "Payment card data",
        flags: ["regulated-payment"],
        severity: "high",
      },
      {
        value: "health",
        label: "Health information",
        flags: ["regulated-health"],
        severity: "high",
      },
      {
        value: "legal",
        label: "Legal case files or privileged material",
        flags: ["regulated-legal"],
        severity: "high",
      },
      {
        value: "education",
        label: "Student education records",
        flags: ["regulated-education"],
        severity: "high",
      },
      {
        value: "gov",
        label: "Government or defense contract data",
        flags: ["regulated-gov"],
        severity: "high",
      },
      { value: "financial", label: "Financial account information" },
      { value: "none", label: "None of the above", exclude: true },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "priv-requirements",
    section: "privacy",
    modes: ["comprehensive"],
    prompt: "Which obligations apply to you?",
    help: "Select anything you have been told applies. We do not determine applicability — that is a conversation, and often a legal one.",
    kind: "multi",
    options: [
      {
        value: "contract",
        label: "Customer contractual security requirements",
        flags: ["contract-requirements"],
        severity: "medium",
      },
      {
        value: "insurance",
        label: "Cyber insurance conditions",
        flags: ["insurance-conditions"],
        severity: "medium",
      },
      { value: "regulation", label: "A specific law or regulation" },
      { value: "framework", label: "A voluntary framework we follow" },
      { value: "none", label: "None that we know of", exclude: true },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "priv-ask",
    section: "privacy",
    modes: ["comprehensive"],
    prompt:
      "Have clients, partners or insurers sent security questionnaires in the past year?",
    kind: "single",
    options: [
      {
        value: "handled",
        label: "Yes, and we answered them comfortably",
        score: 5,
      },
      {
        value: "struggled",
        label: "Yes, and answering was difficult",
        score: 1,
        flags: ["questionnaire-struggle"],
        severity: "medium",
      },
      { value: "no", label: "No", score: 4 },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "net-firewall",
    section: "network",
    weight: 2,
    prompt:
      "Is the network protected by a business-grade firewall that is managed and updated?",
    kind: "single",
    options: [
      { value: "managed", label: "Yes, managed and updated", score: 5 },
      {
        value: "basic",
        label: "Yes, but consumer-grade or unmanaged",
        score: 2,
        flags: ["unmanaged-firewall"],
        severity: "high",
      },
      {
        value: "none",
        label: "No firewall",
        score: 0,
        flags: ["no-firewall"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "net-segmentation",
    section: "network",
    prompt:
      "Are networks separated so guest Wi-Fi, phones and payment devices cannot reach internal systems?",
    kind: "single",
    options: ladder().map((o) =>
      o.value === "no"
        ? { ...o, flags: ["no-segmentation"], severity: "high" as const }
        : o,
    ),
  },
  {
    id: "net-remote",
    section: "network",
    modes: ["comprehensive"],
    prompt: "How do people connect to your systems from outside the office?",
    kind: "single",
    options: [
      {
        value: "vpn-mfa",
        label: "Managed VPN or zero-trust access with multi-factor",
        score: 5,
      },
      {
        value: "vpn",
        label: "VPN without multi-factor",
        score: 2,
        flags: ["remote-without-mfa"],
        severity: "high",
      },
      {
        value: "exposed",
        label: "Directly exposed services or remote desktop",
        score: 0,
        flags: ["exposed-remote-access"],
        severity: "critical",
      },
      { value: "none", label: "No remote access", score: 4 },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "net-dns",
    section: "network",
    prompt: "Is there filtering for malicious websites and domains?",
    kind: "single",
    options: [
      { value: "yes", label: "Yes, actively filtered", score: 5 },
      { value: "partial", label: "Partially", score: 2 },
      {
        value: "no",
        label: "No",
        score: 0,
        flags: ["no-web-filtering"],
        severity: "medium",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "net-eol",
    section: "network",
    weight: 2,
    prompt:
      "Are any systems or devices running software the vendor no longer supports?",
    help: "Unsupported software no longer receives security fixes. This is one of the most common ways into a small network.",
    kind: "single",
    options: [
      { value: "no", label: "No, everything is supported", score: 5 },
      {
        value: "some",
        label: "Yes, a few",
        score: 2,
        flags: ["unsupported-systems"],
        severity: "high",
      },
      {
        value: "many",
        label: "Yes, several",
        score: 0,
        flags: ["unsupported-systems"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "end-av",
    section: "endpoint",
    weight: 2,
    prompt: "Do all workstations and servers run managed endpoint protection?",
    kind: "single",
    options: [
      {
        value: "managed-edr",
        label: "Yes, with endpoint detection and response",
        score: 5,
      },
      { value: "antivirus", label: "Basic antivirus only", score: 3 },
      {
        value: "partial",
        label: "On some devices only",
        score: 2,
        flags: ["partial-endpoint"],
        severity: "high",
      },
      {
        value: "none",
        label: "No",
        score: 0,
        flags: ["no-endpoint"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "end-patch",
    section: "endpoint",
    prompt:
      "Are operating system and application updates applied automatically?",
    kind: "single",
    options: [
      { value: "automated", label: "Yes, automated and reported", score: 5 },
      { value: "manual", label: "Manually, when someone remembers", score: 2 },
      {
        value: "no",
        label: "No",
        score: 0,
        flags: ["no-patching"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "end-encryption",
    section: "endpoint",
    modes: ["comprehensive"],
    prompt: "Are laptops encrypted in case one is lost or stolen?",
    kind: "single",
    options: ladder(),
  },
  {
    id: "end-byod",
    section: "endpoint",
    modes: ["comprehensive"],
    prompt: "Do staff use personal devices for work email or files?",
    kind: "single",
    options: [
      { value: "managed", label: "Yes, with device management", score: 4 },
      {
        value: "unmanaged",
        label: "Yes, unmanaged",
        score: 1,
        flags: ["unmanaged-byod"],
        severity: "medium",
      },
      { value: "no", label: "No", score: 5 },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },

  {
    id: "id-mfa",
    section: "identity",
    weight: 3,
    prompt:
      "Is multi-factor authentication required for email, remote access and cloud applications?",
    help: "Multi-factor authentication asks for a second proof of identity — a code or approval prompt — so a stolen password is not enough.",
    kind: "single",
    options: [
      { value: "everywhere", label: "Yes, required everywhere", score: 5 },
      {
        value: "some",
        label: "On some systems only",
        score: 2,
        flags: ["partial-mfa"],
        severity: "high",
      },
      {
        value: "none",
        label: "No",
        score: 0,
        flags: ["no-mfa"],
        severity: "critical",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "id-offboarding",
    section: "identity",
    prompt:
      "When someone leaves, is their access removed promptly and reliably?",
    kind: "single",
    options: [
      { value: "checklist", label: "Yes, there is a checklist", score: 5 },
      {
        value: "informal",
        label: "Usually, but informally",
        score: 2,
        flags: ["informal-offboarding"],
        severity: "medium",
      },
      {
        value: "no",
        label: "No consistent process",
        score: 0,
        flags: ["no-offboarding"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "id-admin",
    section: "identity",
    modes: ["comprehensive"],
    prompt:
      "Do day-to-day accounts have administrative rights on their own computers?",
    kind: "single",
    options: [
      { value: "no", label: "No, admin rights are restricted", score: 5 },
      { value: "some", label: "Some people do", score: 2 },
      {
        value: "all",
        label: "Yes, everyone does",
        score: 0,
        flags: ["broad-admin-rights"],
        severity: "high",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
  {
    id: "id-shared",
    section: "identity",
    modes: ["comprehensive"],
    prompt: "Are shared accounts used for critical systems?",
    kind: "single",
    options: [
      { value: "no", label: "No, everyone has their own", score: 5 },
      { value: "some", label: "A few", score: 2 },
      {
        value: "many",
        label: "Yes, several",
        score: 0,
        flags: ["shared-accounts"],
        severity: "medium",
      },
      { value: "unsure", label: "Not sure", unknown: true },
    ],
  },
];
