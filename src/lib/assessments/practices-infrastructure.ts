/**
 * Infrastructure practices: whole-environment, connectivity, networking,
 * cloud and managed support.
 */

import {
  BUDGET,
  MATURITY,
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
    "A whole-environment review: what you run, what it costs, who supports it, and where the gaps sit against your growth plans.",
  sections: [
    section("landscape", "A", "Landscape", "What the environment is made of."),
    section("support", "B", "Support", "Who keeps it running and how."),
    section(
      "direction",
      "C",
      "Direction",
      "Whether technology is planned or inherited.",
    ),
  ],
  questions: [
    q(
      "bt-inventory",
      "landscape",
      "Could you produce a list of every application and system the business depends on?",
      MATURITY,
      { help: "A list of what you run, who owns it and what it costs." },
    ),
    q(
      "bt-integration",
      "landscape",
      "Do your main systems share information, or does someone re-enter it by hand?",
      [
        { value: "integrated", label: "They connect and share data", score: 4 },
        { value: "partial", label: "Some connect, some don't", score: 2 },
        {
          value: "manual",
          label: "Mostly re-entered by hand",
          score: 0,
          flags: ["manual-data-movement"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "bt-age",
      "landscape",
      "Is any core system out of support or well past its replacement date?",
      [
        { value: "no", label: "No, everything is supported", score: 4 },
        { value: "one", label: "One system is close", score: 2 },
        {
          value: "yes",
          label: "Yes, at least one is out of support",
          score: 0,
          flags: ["end-of-life-system"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q("bt-support", "support", "Who handles day-to-day technology problems?", [
      {
        value: "internal",
        label: "An internal person with defined responsibility",
        score: 4,
      },
      {
        value: "provider",
        label: "An outside provider under agreement",
        score: 3,
      },
      {
        value: "informal",
        label: "Whoever is willing to try",
        score: 0,
        flags: ["no-support-owner"],
        severity: "high",
      },
      UNSURE,
    ]),
    q(
      "bt-response",
      "support",
      "When something breaks, how quickly is it normally resolved?",
      SATISFACTION,
    ),
    q(
      "bt-documentation",
      "support",
      "Is there documentation of how the environment is set up?",
      MATURITY,
    ),
    q(
      "bt-budget",
      "direction",
      "Is there an annual technology budget?",
      BUDGET,
    ),
    q(
      "bt-plan",
      "direction",
      "Is there a written technology plan for the next 12 months?",
      REVIEW_RHYTHM,
    ),
    q(
      "bt-growth",
      "direction",
      "Would the current environment support a doubling of volume without a rebuild?",
      coverage("scale-risk", "medium"),
    ),
  ],
  rules: [
    {
      id: "bt-eol",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["end-of-life-system"] },
      priority: "immediate",
      reason:
        "At least one core system is out of support. That is a security exposure and a business interruption risk at the same time, and it should be replaced or isolated before anything else is planned.",
    },
    {
      id: "bt-manual",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["manual-data-movement"] },
      priority: "near-term",
      reason:
        "Re-entering the same information by hand is where errors and delays come from. Workflow work connects the systems so the data moves once.",
    },
    {
      id: "bt-no-support",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-support-owner"] },
      priority: "near-term",
      reason:
        "Nobody is accountable for day-to-day technology. Ongoing advisory establishes who responds, what the response expectations are, and how it gets documented.",
    },
    {
      id: "bt-undocumented",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["undocumented"] },
      priority: "near-term",
      reason:
        "The environment is not documented, so every change depends on one person's memory. A health assessment produces the record the business is missing.",
    },
    {
      id: "bt-scale",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["scale-risk"] },
      priority: "planned",
      reason:
        "The current environment would strain under growth. A clarity review sequences what has to change first so growth does not force an emergency rebuild.",
    },
    {
      id: "bt-overall",
      serviceId: "technology-optimization-review",
      when: { kind: "overallBelow", percent: 50 },
      priority: "near-term",
      reason:
        "Overall technology maturity is early-stage across the environment. A cost and optimization review groups the fixes by effort and spend instead of tackling them one emergency at a time.",
    },
  ],
});

export const connectivityAssessment = definePractice({
  id: "connectivity",
  name: "Internet & Connectivity Assessment",
  shortName: "Connectivity",
  description:
    "Circuit capacity, redundancy, failover and provider contracts assessed against staff count, applications and remote work.",
  sections: [
    section(
      "capacity",
      "A",
      "Capacity",
      "Whether the connection fits the workload.",
    ),
    section(
      "resilience",
      "B",
      "Resilience",
      "What happens when the circuit fails.",
    ),
    section(
      "contract",
      "C",
      "Contract",
      "What you are committed to and when it ends.",
    ),
  ],
  questions: [
    q(
      "cn-fit",
      "capacity",
      "Does the connection keep up with how the team works day to day?",
      SATISFACTION,
    ),
    q(
      "cn-voice",
      "capacity",
      "Do calls or video meetings drop or degrade on the main connection?",
      coverage("voice-network-gap"),
    ),
    q(
      "cn-usage",
      "capacity",
      "Do you know what the connection is actually used for and by how many devices?",
      coverage("no-usage-visibility", "medium"),
    ),
    q(
      "cn-redundancy",
      "resilience",
      "Is there a second connection that takes over automatically?",
      [
        {
          value: "auto",
          label: "Yes, and it fails over automatically",
          score: 4,
        },
        {
          value: "manual",
          label: "Yes, but someone has to switch it",
          score: 2,
        },
        {
          value: "none",
          label: "No second connection",
          score: 0,
          flags: ["single-circuit"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "cn-outage",
      "resilience",
      "When the internet goes down, can the business keep taking calls and payments?",
      coverage("outage-blocks-operations", "critical"),
    ),
    q(
      "cn-contract",
      "contract",
      "Do you know the term, cost and end date of the current circuit contract?",
      coverage("circuit-contract-unknown", "medium"),
    ),
    q(
      "cn-owner",
      "contract",
      "Who owns the internet and telecom decisions?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "cn-single",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["single-circuit"] },
      priority: "immediate",
      reason:
        "A single circuit is a single point of failure for every cloud system the business uses. Advisory work scopes a second path that matches the actual outage cost.",
    },
    {
      id: "cn-outage",
      serviceId: "business-continuity",
      when: { kind: "flags", flags: ["outage-blocks-operations"] },
      priority: "immediate",
      reason:
        "An outage stops calls and payments today. Continuity work defines how the business operates while the connection is down, not just how to restore it.",
    },
    {
      id: "cn-voice",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["voice-network-gap"] },
      priority: "near-term",
      reason:
        "Call quality problems are usually network problems. The health assessment establishes whether the connection can carry voice before a phone platform is blamed.",
    },
    {
      id: "cn-usage",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["no-usage-visibility"] },
      priority: "planned",
      reason:
        "Without usage visibility every circuit quote is a guess. The review produces the inventory a real comparison needs.",
    },
    {
      id: "cn-contract",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["circuit-contract-unknown"] },
      priority: "planned",
      reason:
        "Unknown contract terms mean renewals arrive as surprises. A cost review puts every circuit, term and renewal date in one place.",
    },
    {
      id: "cn-overall",
      serviceId: "technology-stack-assessment",
      when: { kind: "overallBelow", percent: 50 },
      priority: "near-term",
      reason:
        "Connectivity answers came back low across capacity, resilience and contracts. The stack assessment maps the connection against everything that depends on it.",
    },
  ],
});

export const networkingAssessment = definePractice({
  id: "networking",
  name: "Advanced Networking Assessment",
  shortName: "Networking",
  description:
    "Firewall, switching, wireless, segmentation and guest isolation reviewed for reliability, performance and security separation.",
  sections: [
    section("edge", "A", "Edge", "Firewall and perimeter."),
    section("inside", "B", "Inside", "Wireless, switching and separation."),
    section(
      "management",
      "C",
      "Management",
      "Who changes it and how it is documented.",
    ),
  ],
  questions: [
    q(
      "nw-firewall",
      "edge",
      "Is there a business-grade firewall with a current support agreement?",
      coverage("firewall-gap", "critical"),
    ),
    q("nw-remote", "edge", "How do remote staff get into internal systems?", [
      {
        value: "vpn-mfa",
        label: "VPN or zero-trust access with multi-factor",
        score: 4,
      },
      { value: "vpn", label: "VPN with a password only", score: 2 },
      {
        value: "direct",
        label: "Directly exposed or shared remote desktop",
        score: 0,
        flags: ["exposed-remote-access"],
        severity: "critical",
      },
      UNSURE,
    ]),
    q(
      "nw-wifi",
      "inside",
      "Does wireless cover the space reliably?",
      SATISFACTION,
    ),
    q(
      "nw-guest",
      "inside",
      "Is guest or public wireless separated from the business network?",
      coverage("guest-not-isolated", "high"),
    ),
    q(
      "nw-segment",
      "inside",
      "Are devices like cameras, phones and equipment kept on their own network?",
      coverage("no-segmentation", "medium"),
    ),
    q(
      "nw-docs",
      "management",
      "Is the network documented — addressing, hardware, credentials ownership?",
      MATURITY,
    ),
    q(
      "nw-owner",
      "management",
      "Who is allowed to change firewall or wireless configuration?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "nw-exposed",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["exposed-remote-access"] },
      priority: "immediate",
      reason:
        "Remote access that is directly exposed or shared is one of the most common ways an attacker gets in. This should be reviewed before anything else on the network is changed.",
    },
    {
      id: "nw-firewall",
      serviceId: "cybersecurity-basics",
      when: { kind: "flags", flags: ["firewall-gap"] },
      priority: "immediate",
      reason:
        "A firewall without current support cannot be updated against new threats. Replacing or re-supporting it is the first layer to fix.",
    },
    {
      id: "nw-guest",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["guest-not-isolated"] },
      priority: "near-term",
      reason:
        "Guest devices on the business network can reach internal systems. Separating them is a configuration change, not a purchase.",
    },
    {
      id: "nw-segment",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["no-segmentation"] },
      priority: "planned",
      reason:
        "Cameras, phones and equipment share the business network. The stack assessment maps what should be separated and in what order.",
    },
    {
      id: "nw-docs",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["undocumented"] },
      priority: "near-term",
      reason:
        "An undocumented network means every change is risky and every handoff loses knowledge. The health assessment produces the record.",
    },
    {
      id: "nw-overall",
      serviceId: "technology-advisory-retainer",
      when: { kind: "overallBelow", percent: 50 },
      priority: "planned",
      reason:
        "Network answers came back low across edge, inside and management. Ongoing advisory keeps the configuration from drifting back once it is fixed.",
    },
  ],
});

export const cloudAssessment = definePractice({
  id: "cloud",
  name: "Cloud & Data Center Assessment",
  shortName: "Cloud",
  description:
    "Hosting footprint, server age, licensing, storage growth and exit options reviewed for cost and resilience.",
  sections: [
    section("footprint", "A", "Footprint", "What runs where."),
    section("cost", "B", "Cost", "What it costs and whether it is understood."),
    section("resilience", "C", "Resilience", "What happens when a host fails."),
  ],
  questions: [
    q(
      "cl-placement",
      "footprint",
      "Do you know which systems run on-site and which run in the cloud?",
      MATURITY,
    ),
    q(
      "cl-server-age",
      "footprint",
      "How old is the on-site server or storage hardware?",
      [
        { value: "none", label: "No on-site servers", score: 4 },
        { value: "current", label: "Under four years old", score: 3 },
        { value: "aging", label: "Four to six years old", score: 1 },
        {
          value: "old",
          label: "Over six years or out of warranty",
          score: 0,
          flags: ["aging-hardware"],
          severity: "high",
        },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q(
      "cl-cost",
      "cost",
      "Could you state what cloud and hosting costs per month?",
      coverage("cloud-cost-unknown", "medium"),
    ),
    q(
      "cl-licensing",
      "cost",
      "Are software licenses tracked, or do you find out at renewal?",
      [
        { value: "tracked", label: "Tracked with renewal dates", score: 4 },
        { value: "some", label: "Some are tracked", score: 2 },
        {
          value: "renewal",
          label: "We find out at renewal",
          score: 0,
          flags: ["license-blind"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
    q(
      "cl-backup",
      "resilience",
      "Are cloud-hosted systems backed up separately from the provider's own copy?",
      coverage("cloud-backup-gap", "critical"),
    ),
    q(
      "cl-exit",
      "resilience",
      "Could you move providers if you needed to?",
      coverage("vendor-lock-in", "medium"),
    ),
    q(
      "cl-owner",
      "resilience",
      "Who owns cloud and hosting decisions?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "cl-backup",
      serviceId: "business-continuity",
      when: { kind: "flags", flags: ["cloud-backup-gap"] },
      priority: "immediate",
      reason:
        "A provider's own redundancy does not protect against deletion, ransomware or account loss. Independent backup and a tested restore are the first fix.",
    },
    {
      id: "cl-hardware",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["aging-hardware"] },
      priority: "near-term",
      reason:
        "Hardware past warranty fails without warning and costs more to keep than to replace. A cost review compares replacement against a move to hosted capacity.",
    },
    {
      id: "cl-license",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["license-blind"] },
      priority: "near-term",
      reason:
        "Licenses discovered at renewal are licenses you cannot plan or negotiate. The review builds the renewal calendar the budget needs.",
    },
    {
      id: "cl-cost",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["cloud-cost-unknown"] },
      priority: "planned",
      reason:
        "Cloud spend that cannot be stated cannot be managed. Advisory work establishes the baseline before any migration is considered.",
    },
    {
      id: "cl-lockin",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["vendor-lock-in"] },
      priority: "planned",
      reason:
        "If the environment cannot be moved, the provider sets the price. The stack assessment identifies what would have to change to keep that option open.",
    },
    {
      id: "cl-overall",
      serviceId: "technology-advisory-retainer",
      when: { kind: "overallBelow", percent: 50 },
      priority: "planned",
      reason:
        "Cloud answers came back low across footprint, cost and resilience. Ongoing advisory keeps the footprint and the spend from drifting.",
    },
  ],
});

export const managedItAssessment = definePractice({
  id: "managed-it",
  name: "Managed IT Services Assessment",
  shortName: "Managed IT",
  description:
    "Support coverage, response expectations, patching ownership, documentation and vendor handoffs reviewed for accountability gaps.",
  sections: [
    section("coverage", "A", "Coverage", "Who supports what, and when."),
    section(
      "discipline",
      "B",
      "Discipline",
      "Patching, backup and documentation.",
    ),
    section(
      "agreement",
      "C",
      "Agreement",
      "What the current arrangement actually promises.",
    ),
  ],
  questions: [
    q(
      "mi-coverage",
      "coverage",
      "Is support available during the hours the business actually operates?",
      coverage("support-hours-gap", "high"),
    ),
    q(
      "mi-response",
      "coverage",
      "Is there a written response-time expectation?",
      [
        { value: "written", label: "Yes, in an agreement", score: 4 },
        { value: "verbal", label: "Understood, but not written", score: 2 },
        {
          value: "none",
          label: "No expectation at all",
          score: 0,
          flags: ["no-sla"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "mi-patching",
      "discipline",
      "Who is responsible for keeping operating systems and software patched?",
      [
        { value: "managed", label: "A provider, on a schedule", score: 4 },
        {
          value: "internal",
          label: "Someone internally, when they can",
          score: 2,
        },
        {
          value: "nobody",
          label: "Nobody is sure",
          score: 0,
          flags: ["patching-gap"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "mi-backup",
      "discipline",
      "Are backups verified by an actual test restore?",
      coverage("untested-backup", "critical"),
    ),
    q(
      "mi-docs",
      "discipline",
      "Is there documentation of systems, access and procedures?",
      MATURITY,
    ),
    q(
      "mi-handoff",
      "agreement",
      "If you changed providers tomorrow, could the new one take over cleanly?",
      coverage("handoff-risk", "medium"),
    ),
    q(
      "mi-owner",
      "agreement",
      "Who owns the relationship with the IT provider?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "mi-patching",
      serviceId: "cybersecurity-basics",
      when: { kind: "flags", flags: ["patching-gap"] },
      priority: "immediate",
      reason:
        "Unpatched systems are the most exploited entry point there is. Patching ownership has to be assigned before anything else in the environment is trusted.",
    },
    {
      id: "mi-backup",
      serviceId: "business-continuity",
      when: { kind: "flags", flags: ["untested-backup"] },
      priority: "immediate",
      reason:
        "A backup that has never been restored is an assumption, not a recovery plan. Testing the restore is the only way to know what the business would actually get back.",
    },
    {
      id: "mi-sla",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-sla"] },
      priority: "near-term",
      reason:
        "Without a written response expectation, support quality depends on how busy the provider is that day. Ongoing advisory puts the agreement on paper.",
    },
    {
      id: "mi-hours",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["support-hours-gap"] },
      priority: "near-term",
      reason:
        "Support that is unavailable during operating hours leaves staff improvising. The health assessment establishes what coverage the business actually needs.",
    },
    {
      id: "mi-handoff",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["handoff-risk"] },
      priority: "planned",
      reason:
        "If the environment cannot be handed over, the provider holds the leverage. The stack assessment produces the documentation that changes that.",
    },
    {
      id: "mi-overall",
      serviceId: "technology-advisory-retainer",
      when: { kind: "overallBelow", percent: 50 },
      priority: "near-term",
      reason:
        "Support answers came back low across coverage, discipline and agreement. Ongoing advisory keeps accountability from drifting once it is defined.",
    },
  ],
});
