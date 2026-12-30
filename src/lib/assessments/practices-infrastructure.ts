/**
 * Infrastructure practices: business technology, connectivity, networking, cloud.
 *
 * Question ids are prefixed per practice (bt-, cn-, nw-, cl-) so a flag raised
 * in one practice can never be mistaken for another's.
 */

import {
  BUDGET,
  NOT_APPLICABLE,
  OWNERSHIP,
  REVIEW_RHYTHM,
  SATISFACTION,
  UNSURE,
  coverage,
  definePractice,
  q,
  section,
} from "./practiceKit";

export const businessTechnologyAssessment = definePractice({
  id: "business-technology",
  name: "Business Technology Health Check",
  shortName: "Business Technology",
  description:
    "A whole-environment review: what you run, who supports it, what it costs, and where the gaps sit against your growth plans.",
  sections: [
    section("foundation", "A", "Foundation", "Ownership, inventory and planning."),
    section("systems", "B", "Systems", "How the tools fit together and what happens when they stop."),
    section("support", "C", "Support & investment", "Who carries the load and how it is funded."),
  ],
  questions: [
    q("bt-owner", "foundation", "Who is accountable for technology decisions today?", OWNERSHIP, {
      help: "Accountable means a person who can say yes or no — not a committee or a vendor.",
    }),
    q(
      "bt-inventory",
      "foundation",
      "Is there a current list of the devices, software and accounts the business depends on?",
      coverage("no-inventory"),
    ),
    q(
      "bt-plan",
      "foundation",
      "Is there a written technology plan tied to business goals?",
      coverage("no-plan", "medium"),
    ),
    q(
      "bt-integration",
      "systems",
      "Do your main systems share data, or is information re-entered by hand?",
      [
        { value: "integrated", label: "They share data automatically", score: 4 },
        { value: "some", label: "Some do, some don't", score: 2 },
        {
          value: "manual",
          label: "Staff re-enter information between systems",
          score: 0,
          flags: ["manual-reentry"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "bt-aging",
      "systems",
      "Is any equipment or software past the point where it still receives security updates?",
      [
        { value: "none", label: "No, everything is supported", score: 4 },
        { value: "some", label: "One or two items are", score: 2 },
        {
          value: "yes",
          label: "Yes, several are",
          score: 0,
          flags: ["end-of-life"],
          severity: "critical",
        },
        UNSURE,
      ],
      { help: "Unsupported software stops receiving security fixes, which is how most avoidable breaches start." },
    ),
    q(
      "bt-downtime",
      "systems",
      "If your main system went down for a full day, what would that cost the business?",
      [
        { value: "minor", label: "Minor inconvenience", score: 4 },
        { value: "significant", label: "Significant lost work", score: 2 },
        {
          value: "severe",
          label: "We would stop operating",
          score: 0,
          flags: ["high-downtime-risk"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "bt-support",
      "support",
      "Who handles day-to-day technology problems?",
      [
        { value: "internal", label: "An internal person or team", score: 3 },
        { value: "external", label: "An outside provider", score: 4 },
        {
          value: "ad-hoc",
          label: "Whoever is available",
          score: 1,
          flags: ["ad-hoc-support"],
          severity: "high",
        },
        {
          value: "nobody",
          label: "Nobody in particular",
          score: 0,
          flags: ["no-support"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q("bt-budget", "support", "Is technology funded through a planned budget?", BUDGET),
    q(
      "bt-satisfaction",
      "support",
      "Overall, is the current technology helping or hindering the team?",
      SATISFACTION,
    ),
  ],
  rules: [
    {
      id: "bt-no-owner",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-owner"] },
      priority: "immediate",
      reason:
        "No one is accountable for technology decisions, so problems are discovered rather than managed. A standing advisory relationship puts a named owner on the decisions.",
    },
    {
      id: "bt-end-of-life",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["end-of-life"] },
      priority: "immediate",
      reason:
        "Unsupported systems no longer receive security fixes. Replacement options should be evaluated before a failure forces the decision.",
    },
    {
      id: "bt-no-inventory",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["no-inventory"] },
      priority: "near-term",
      reason:
        "Without an inventory there is no way to price support, plan replacements, or answer a client security questionnaire. A stack assessment produces that baseline.",
    },
    {
      id: "bt-manual-reentry",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["manual-reentry"] },
      priority: "near-term",
      reason:
        "Staff re-keying data between systems is the most common source of both wasted hours and customer-facing errors. Integration work removes the re-entry rather than speeding it up.",
    },
    {
      id: "bt-downtime",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["high-downtime-risk"] },
      priority: "near-term",
      reason:
        "A single day of downtime stopping operations means recovery has never been designed. A system health assessment establishes what recovery actually requires.",
    },
    {
      id: "bt-no-support",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["no-support"] },
      priority: "near-term",
      reason:
        "With no support arrangement at all, the first decision is the operating model — who owns technology and what they are responsible for — before any tooling is chosen.",
    },
    {
      id: "bt-low-overall",
      serviceId: "scale-assessment",
      when: { kind: "overallBelow", percent: 50 },
      priority: "planned",
      reason:
        "Several areas came back low at once. When the gaps are spread across the whole environment, an organizational readiness review is more useful than fixing one system at a time.",
    },
  ],
});

export const connectivityAssessment = definePractice({
  id: "connectivity",
  name: "Internet & Connectivity Assessment",
  shortName: "Connectivity",
  description:
    "Circuit type, capacity, redundancy and contract visibility — the layer everything else depends on.",
  sections: [
    section("service", "A", "Service", "What you run on and whether it keeps up."),
    section("resilience", "B", "Resilience", "What happens when the connection fails."),
    section("cost", "C", "Contract & cost", "What you are committed to and what you pay."),
  ],
  questions: [
    q(
      "cn-circuit",
      "service",
      "What kind of internet service does the business run on?",
      [
        { value: "fiber", label: "Fiber", score: 4 },
        { value: "cable", label: "Cable", score: 3 },
        {
          value: "legacy",
          label: "DSL, fixed wireless or satellite",
          score: 1,
          flags: ["legacy-circuit"],
          severity: "high",
        },
        { value: "shared", label: "Shared or consumer-grade service", score: 1, flags: ["legacy-circuit"], severity: "medium" },
        UNSURE,
      ],
    ),
    q(
      "cn-capacity",
      "service",
      "Does the connection keep up with how the team actually works?",
      SATISFACTION,
      { help: "Consider video calls, cloud applications and how many people are online at once." },
    ),
    q(
      "cn-voice",
      "service",
      "Does voice traffic run over the same connection?",
      [
        { value: "managed", label: "Yes, and it is prioritized", score: 4 },
        { value: "unmanaged", label: "Yes, with no prioritization", score: 2, flags: ["voice-unmanaged"], severity: "medium" },
        { value: "separate", label: "No, voice uses a separate service", score: 3 },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q(
      "cn-redundancy",
      "resilience",
      "If the primary connection failed, what happens?",
      [
        { value: "automatic", label: "It fails over automatically", score: 4 },
        { value: "manual", label: "Someone switches to a backup", score: 2 },
        {
          value: "nothing",
          label: "The business goes offline",
          score: 0,
          flags: ["no-redundancy"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "cn-outage",
      "resilience",
      "How often does the connection drop?",
      [
        { value: "rare", label: "Rarely or never", score: 4 },
        { value: "monthly", label: "A few times a month", score: 2 },
        {
          value: "weekly",
          label: "Weekly or more",
          score: 0,
          flags: ["frequent-outage"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "cn-sla",
      "resilience",
      "Do you know what the provider commits to for uptime and repair time?",
      coverage("no-sla", "medium"),
    ),
    q(
      "cn-contract",
      "cost",
      "Do you know when the current contract ends?",
      [
        { value: "yes", label: "Yes, with a date", score: 4 },
        { value: "unsure", label: "Roughly", score: 2 },
        {
          value: "no",
          label: "No",
          score: 0,
          flags: ["unknown-contract"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
    q(
      "cn-spend",
      "cost",
      "Do you know what you pay per circuit and what is included?",
      coverage("no-cost-visibility", "medium"),
    ),
    q(
      "cn-remote",
      "cost",
      "Do remote and hybrid staff have a reliable path to business systems?",
      coverage("remote-gaps"),
    ),
  ],
  rules: [
    {
      id: "cn-no-redundancy",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["no-redundancy"] },
      priority: "immediate",
      reason:
        "A single circuit with no failover is a single point of failure for the entire business. Redundancy options should be compared before the next outage decides it.",
    },
    {
      id: "cn-frequent-outage",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["frequent-outage"] },
      priority: "immediate",
      reason:
        "Weekly drops usually mean a capacity, wiring or equipment problem rather than a provider problem. The health check isolates which before you change carriers.",
    },
    {
      id: "cn-legacy-circuit",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["legacy-circuit"] },
      priority: "near-term",
      reason:
        "Legacy circuits are typically both slower and more expensive than current alternatives. A cost review compares what you pay now against available service.",
    },
    {
      id: "cn-voice-unmanaged",
      serviceId: "communications-advisory",
      when: { kind: "flags", flags: ["voice-unmanaged"] },
      priority: "near-term",
      reason:
        "Voice running unprioritized on a shared connection is the usual cause of 'the phones sound bad'. Communications advisory addresses how voice is carried and configured.",
    },
    {
      id: "cn-cost-visibility",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-cost-visibility"] },
      priority: "planned",
      reason:
        "Without visibility into circuit costs and inclusions, renewals are negotiated blind. Ongoing advisory keeps the contract terms and spend in view.",
    },
    {
      id: "cn-unknown-contract",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["unknown-contract"] },
      priority: "planned",
      reason:
        "Not knowing the contract end date means the renewal decision is made by the calendar instead of by you. A clarity review establishes the commitments you are operating under.",
    },
    {
      id: "cn-remote-gaps",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["remote-gaps"] },
      priority: "near-term",
      reason:
        "Remote staff without a reliable path to business systems work around the problem, which creates both data risk and support load. The stack assessment documents what they actually need to reach.",
    },
  ],
});

export const networkingAssessment = definePractice({
  id: "networking",
  name: "Advanced Networking Assessment",
  shortName: "Networking",
  description:
    "Segmentation, wireless performance, equipment lifecycle and whether anyone would notice unusual activity.",
  sections: [
    section("design", "A", "Design", "How the network is separated and documented."),
    section("wireless", "B", "Wireless & equipment", "Coverage, capacity and lifecycle."),
    section("visibility", "C", "Visibility", "Whether changes and anomalies are seen."),
  ],
  questions: [
    q(
      "nw-segments",
      "design",
      "Is the network separated so guests, staff and sensitive systems don't share one flat segment?",
      coverage("flat-network"),
      { help: "A flat network means one compromised device can reach everything else." },
    ),
    q(
      "nw-guest",
      "design",
      "Is guest Wi-Fi isolated from business systems?",
      coverage("guest-not-isolated"),
    ),
    q(
      "nw-ports",
      "design",
      "Do you know how many switch ports are free and where they are?",
      coverage("no-port-inventory", "medium"),
    ),
    q(
      "nw-wifi",
      "wireless",
      "How is wireless coverage and performance across the space?",
      SATISFACTION,
    ),
    q(
      "nw-age",
      "wireless",
      "Is the network equipment still under manufacturer support?",
      coverage("network-end-of-life"),
    ),
    q("nw-owner", "wireless", "Who manages the network equipment today?", OWNERSHIP),
    q(
      "nw-monitoring",
      "visibility",
      "Would you know if a device on the network started behaving abnormally?",
      coverage("no-network-visibility"),
    ),
    q(
      "nw-changes",
      "visibility",
      "When a network change is made, is it documented?",
      REVIEW_RHYTHM,
    ),
    q(
      "nw-documentation",
      "visibility",
      "Is there a network diagram someone else could work from?",
      coverage("no-network-diagram", "medium"),
    ),
  ],
  rules: [
    {
      id: "nw-flat",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["flat-network"] },
      priority: "near-term",
      reason:
        "A flat network turns one compromised device into a whole-business incident. The security assessment scopes segmentation alongside the other controls it affects.",
    },
    {
      id: "nw-end-of-life",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["network-end-of-life"] },
      priority: "immediate",
      reason:
        "Unsupported network equipment cannot be patched. Replacement should be planned on your schedule rather than after a failure.",
    },
    {
      id: "nw-visibility",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-network-visibility"] },
      priority: "near-term",
      reason:
        "With no visibility into network behaviour, problems are only discovered when a user reports them. Ongoing advisory establishes what gets monitored and who reads it.",
    },
    {
      id: "nw-no-owner",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["no-owner"] },
      priority: "near-term",
      reason:
        "Network ownership sitting with 'whoever has time' is an accountability gap, not a technical one. The readiness review establishes which decisions need an owner.",
    },
    {
      id: "nw-port-inventory",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["no-port-inventory"] },
      priority: "planned",
      reason:
        "Not knowing port capacity makes every addition — a phone, a camera, an access point — a surprise. The stack assessment documents physical capacity.",
    },
    {
      id: "nw-no-diagram",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["no-network-diagram"] },
      priority: "planned",
      reason:
        "Undocumented infrastructure means the business depends on one person's memory. Operations consulting addresses documentation as an operating habit, not a one-off diagram.",
    },
  ],
});

export const cloudAssessment = definePractice({
  id: "cloud",
  name: "Cloud & Data Center Assessment",
  shortName: "Cloud",
  description:
    "Hosting footprint, independent backup, access control, spend visibility and what happens if a provider goes down.",
  sections: [
    section("footprint", "A", "Footprint", "Where the applications run and who administers them."),
    section("protection", "B", "Protection", "Backup, authentication and access."),
    section("cost", "C", "Cost & dependency", "Spend visibility and concentration risk."),
  ],
  questions: [
    q(
      "cl-where",
      "footprint",
      "Where do the main business applications run?",
      [
        { value: "cloud", label: "Almost entirely cloud-hosted", score: 4 },
        { value: "mixed", label: "A mix of cloud and on-site servers", score: 2 },
        { value: "onprem", label: "Mostly on-site servers", score: 2 },
        UNSURE,
      ],
    ),
    q("cl-admin", "footprint", "Who administers cloud accounts and billing?", OWNERSHIP),
    q(
      "cl-stale",
      "footprint",
      "Is anything still running on a server that should be retired or moved?",
      coverage("stale-server", "medium"),
    ),
    q(
      "cl-backup",
      "protection",
      "Are cloud-hosted files and email backed up independently of the provider?",
      coverage("cloud-no-backup"),
      { help: "Most cloud providers protect their infrastructure, not your deleted or overwritten data." },
    ),
    q(
      "cl-mfa",
      "protection",
      "Is multi-factor authentication required on cloud applications?",
      coverage("no-mfa"),
    ),
    q(
      "cl-access",
      "protection",
      "Is access to cloud applications granted and removed centrally?",
      coverage("cloud-access-open"),
    ),
    q(
      "cl-spend",
      "cost",
      "Do you know what you spend monthly across cloud providers?",
      coverage("no-cloud-cost", "medium"),
    ),
    q(
      "cl-resilience",
      "cost",
      "If a cloud provider had an outage today, could the business keep working?",
      [
        { value: "yes", label: "Yes, we have a fallback", score: 4 },
        { value: "partly", label: "Partly", score: 2 },
        {
          value: "no",
          label: "No, we would stop",
          score: 0,
          flags: ["single-cloud-dependency"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "cl-shadow",
      "cost",
      "Do you know which cloud apps staff have signed up for on their own?",
      coverage("shadow-cloud", "medium"),
    ),
  ],
  rules: [
    {
      id: "cl-no-backup",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["cloud-no-backup"] },
      priority: "immediate",
      reason:
        "Cloud-hosted data with no independent backup is one accidental deletion or ransomware event away from being unrecoverable. Recovery scope should be established first.",
    },
    {
      id: "cl-no-mfa",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["no-mfa"] },
      priority: "immediate",
      reason:
        "Cloud applications without multi-factor authentication are the most common way a stolen password becomes a breach.",
    },
    {
      id: "cl-access-open",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["cloud-access-open"] },
      priority: "near-term",
      reason:
        "Access that is granted informally and never removed accumulates risk with every staff change. Advisory work establishes a repeatable grant-and-remove process.",
    },
    {
      id: "cl-no-cost",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["no-cloud-cost"] },
      priority: "near-term",
      reason:
        "Cloud spend that nobody can total is where duplicate subscriptions and unused licenses hide. The cost review builds that total.",
    },
    {
      id: "cl-dependency",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["single-cloud-dependency"] },
      priority: "planned",
      reason:
        "If one provider outage stops the business, continuity is a business decision about acceptable downtime before it is a technical one.",
    },
    {
      id: "cl-shadow",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["shadow-cloud"] },
      priority: "planned",
      reason:
        "Applications adopted without review create data-handling and cost exposure that surfaces later. Ongoing advisory keeps new tools inside a review step.",
    },
    {
      id: "cl-no-owner",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["no-owner"] },
      priority: "near-term",
      reason:
        "Cloud administration and billing without a named owner is a governance gap that shows up as both overspend and unmanaged access.",
    },
  ],
});
