/**
 * Resilience and physical practices: business continuity, mobility & IoT,
 * and physical security.
 */

import {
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

export const businessContinuityAssessment = definePractice({
  id: "business-continuity",
  name: "Business Continuity & Recovery Assessment",
  shortName: "Business Continuity",
  description:
    "Recovery objectives, backup coverage and testing, outage exposure and communication plans reviewed against business impact.",
  sections: [
    section("impact", "A", "Impact", "What an outage would actually cost."),
    section(
      "recovery",
      "B",
      "Recovery",
      "Whether recovery has been designed and tested.",
    ),
    section("response", "C", "Response", "Who decides and who is told."),
  ],
  questions: [
    q(
      "bc-downtime",
      "impact",
      "How long could the business operate without its main systems?",
      [
        { value: "days", label: "Several days without major harm", score: 4 },
        { value: "day", label: "About a day", score: 2 },
        {
          value: "hours",
          label: "Only a few hours",
          score: 0,
          flags: ["low-downtime-tolerance"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "bc-data-loss",
      "impact",
      "How much data could you afford to lose — an hour, a day, a week?",
      [
        { value: "hour", label: "An hour or less", score: 4 },
        { value: "day", label: "Up to a day", score: 2 },
        {
          value: "week",
          label: "A week or more, or we don't know",
          score: 0,
          flags: ["no-rpo"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "bc-critical",
      "impact",
      "Is it documented which systems the business cannot run without?",
      MATURITY,
    ),
    q(
      "bc-backup",
      "recovery",
      "Are backups automated, offsite and protected from deletion?",
      coverage("backup-gap", "critical"),
    ),
    q(
      "bc-restore",
      "recovery",
      "Has a restore actually been tested in the last year?",
      [
        { value: "tested", label: "Yes, tested and documented", score: 4 },
        { value: "partial", label: "Partially, or long ago", score: 2 },
        {
          value: "never",
          label: "Never tested",
          score: 0,
          flags: ["untested-backup"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "bc-plan",
      "response",
      "Is there a written plan for the first hours of an outage?",
      coverage("no-ir-plan", "high"),
    ),
    q(
      "bc-comms",
      "response",
      "Is it clear who tells staff and customers what is happening?",
      coverage("no-outage-comms", "medium"),
    ),
    q(
      "bc-owner",
      "response",
      "Who is accountable for continuity planning?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "bc-restore",
      serviceId: "business-continuity",
      when: { kind: "flags", flags: ["untested-backup"] },
      priority: "immediate",
      reason:
        "A backup that has never been restored is an assumption. Testing the restore is the only way to know what the business would actually get back — and how long it would take.",
    },
    {
      id: "bc-backup",
      serviceId: "business-continuity",
      when: { kind: "flags", flags: ["backup-gap"] },
      priority: "immediate",
      reason:
        "Backups that are manual, on-site or deletable do not survive the events they exist for. Automated, offsite and protected copies come first.",
    },
    {
      id: "bc-plan",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["no-ir-plan"] },
      priority: "immediate",
      reason:
        "There is no written plan for the first hours of an outage. The first session covers who decides, who is called and who speaks to customers.",
    },
    {
      id: "bc-tolerance",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["low-downtime-tolerance"] },
      priority: "near-term",
      reason:
        "The business can only tolerate a few hours offline, which sets a demanding recovery requirement. Advisory work scopes what that actually takes to achieve.",
    },
    {
      id: "bc-rpo",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["no-rpo"] },
      priority: "near-term",
      reason:
        "Without a stated tolerance for lost data, backup frequency cannot be designed. The readiness assessment establishes the target the recovery plan must meet.",
    },
    {
      id: "bc-comms",
      serviceId: "communications-advisory",
      when: { kind: "flags", flags: ["no-outage-comms"] },
      priority: "planned",
      reason:
        "During an outage, silence is interpreted as incompetence. A prepared holding statement and a named spokesperson cost almost nothing to write in advance.",
    },
    {
      id: "bc-undocumented",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["undocumented"] },
      priority: "near-term",
      reason:
        "If the critical systems are not documented, recovery depends on whoever remembers. The health assessment produces that record.",
    },
  ],
});

export const mobilityIotAssessment = definePractice({
  id: "mobility-iot",
  name: "Mobility & IoT Assessment",
  shortName: "Mobility & IoT",
  description:
    "Device management, field connectivity, signage and connected equipment reviewed for supportability and security.",
  sections: [
    section(
      "devices",
      "A",
      "Devices",
      "What is out in the field and who manages it.",
    ),
    section(
      "connectivity",
      "B",
      "Connectivity",
      "How field devices reach the business.",
    ),
    section(
      "connected",
      "C",
      "Connected equipment",
      "Signage, sensors and equipment on the network.",
    ),
  ],
  questions: [
    q(
      "mi2-managed",
      "devices",
      "Are company laptops and phones centrally managed?",
      [
        {
          value: "managed",
          label: "Yes, enrolled and policy-controlled",
          score: 4,
        },
        { value: "partial", label: "Some are", score: 2 },
        {
          value: "none",
          label: "No, each person sets up their own",
          score: 0,
          flags: ["unmanaged-devices"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "mi2-byod",
      "devices",
      "Do personal devices access company email or files?",
      [
        { value: "no", label: "No", score: 4 },
        { value: "policy", label: "Yes, under a written policy", score: 3 },
        {
          value: "open",
          label: "Yes, with no policy or control",
          score: 0,
          flags: ["byod-uncontrolled"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "mi2-field",
      "connectivity",
      "Do field staff have reliable mobile data where they work?",
      SATISFACTION,
    ),
    q(
      "mi2-offline",
      "connectivity",
      "Can field work continue when the signal drops?",
      coverage("field-offline-gap", "medium"),
    ),
    q(
      "mi2-signage",
      "connected",
      "Are digital signs, kiosks or menu boards in use?",
      [
        { value: "no", label: "No", score: 4 },
        {
          value: "managed",
          label: "Yes, and they are managed remotely",
          score: 4,
        },
        {
          value: "unmanaged",
          label: "Yes, but someone updates them by hand",
          score: 1,
          flags: ["signage-manual"],
          severity: "medium",
        },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q(
      "mi2-equipment",
      "connected",
      "Is connected equipment — sensors, controllers, cameras — on the same network as business systems?",
      [
        { value: "separate", label: "No, it is separated", score: 4 },
        { value: "some", label: "Some of it is separated", score: 2 },
        {
          value: "same",
          label: "Yes, it shares the business network",
          score: 0,
          flags: ["iot-flat-network"],
          severity: "high",
        },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q(
      "mi2-owner",
      "connected",
      "Who owns device and equipment decisions?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "mi2-unmanaged",
      serviceId: "cybersecurity-basics",
      when: { kind: "flags", flags: ["unmanaged-devices"] },
      priority: "immediate",
      reason:
        "Devices that are not enrolled cannot be patched, wiped or audited. Central management is the prerequisite for every other device control.",
    },
    {
      id: "mi2-iot",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["iot-flat-network"] },
      priority: "immediate",
      reason:
        "Connected equipment rarely receives security updates and shares the business network. Separating it limits what an attacker can reach from a single device.",
    },
    {
      id: "mi2-byod",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["byod-uncontrolled"] },
      priority: "near-term",
      reason:
        "Personal devices with company email access and no policy are an unmanaged copy of your data. The readiness assessment scopes the control that fits how staff actually work.",
    },
    {
      id: "mi2-offline",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["field-offline-gap"] },
      priority: "near-term",
      reason:
        "Field work that stops when the signal drops is a process problem as much as a technology one. Process work defines what has to work offline.",
    },
    {
      id: "mi2-signage",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["signage-manual"] },
      priority: "planned",
      reason:
        "Signage updated by hand does not get updated. The stack assessment identifies what remote management would require.",
    },
    {
      id: "mi2-overall",
      serviceId: "technology-stack-assessment",
      when: { kind: "overallBelow", percent: 50 },
      priority: "near-term",
      reason:
        "Mobility and device answers came back low. The stack assessment inventories what is actually deployed before anything is replaced.",
    },
  ],
});

export const physicalSecurityAssessment = definePractice({
  id: "physical-security",
  name: "Physical Security & Surveillance Assessment",
  shortName: "Physical Security",
  description:
    "Camera coverage, retention, remote viewing, access control and network isolation reviewed as one system.",
  sections: [
    section("coverage", "A", "Coverage", "What is watched and what is missed."),
    section(
      "retention",
      "B",
      "Retention",
      "How long footage survives and who can see it.",
    ),
    section(
      "access",
      "C",
      "Access",
      "Doors, credentials and network isolation.",
    ),
  ],
  questions: [
    q(
      "ps-coverage",
      "coverage",
      "Do cameras cover the entrances, cash handling and equipment areas?",
      coverage("camera-coverage-gap", "medium"),
    ),
    q(
      "ps-condition",
      "coverage",
      "Are the cameras and recorders working reliably?",
      SATISFACTION,
    ),
    q("ps-retention", "retention", "How long is footage kept?", [
      { value: "long", label: "30 days or more", score: 4 },
      { value: "short", label: "One to four weeks", score: 2 },
      {
        value: "minimal",
        label: "A few days, or it is not kept",
        score: 0,
        flags: ["short-retention"],
        severity: "medium",
      },
      UNSURE,
    ]),
    q(
      "ps-remote",
      "retention",
      "Can footage be viewed remotely, and is that access controlled?",
      [
        {
          value: "controlled",
          label: "Yes, with individual accounts",
          score: 4,
        },
        { value: "shared", label: "Yes, but with a shared login", score: 1 },
        {
          value: "none",
          label: "No remote access",
          score: 2,
        },
        UNSURE,
      ],
    ),
    q(
      "ps-access",
      "access",
      "Is door access controlled and is there a record of who entered?",
      [
        { value: "controlled", label: "Yes, with an audit trail", score: 4 },
        { value: "keys", label: "Physical keys, no record", score: 1 },
        {
          value: "open",
          label: "Doors are generally unlocked during hours",
          score: 0,
          flags: ["no-access-control"],
          severity: "high",
        },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q(
      "ps-network",
      "access",
      "Are cameras and access controllers isolated from the business network?",
      coverage("camera-flat-network", "high"),
    ),
    q("ps-owner", "access", "Who owns physical security decisions?", OWNERSHIP),
  ],
  rules: [
    {
      id: "ps-network",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["camera-flat-network"] },
      priority: "immediate",
      reason:
        "Cameras and access controllers on the business network are a well-known way in — they are rarely patched and often shipped with default credentials. Separating them is the first fix.",
    },
    {
      id: "ps-access",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["no-access-control"] },
      priority: "near-term",
      reason:
        "Without an access record there is no way to know who was in the building. The stack assessment scopes what a controlled entry system would require.",
    },
    {
      id: "ps-coverage",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["camera-coverage-gap"] },
      priority: "planned",
      reason:
        "Coverage gaps at entrances and cash handling are the ones that matter in an incident. The assessment maps what exists before anything is added.",
    },
    {
      id: "ps-retention",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["short-retention"] },
      priority: "planned",
      reason:
        "Footage that is overwritten in a few days is usually gone before an incident is even noticed. Retention is a storage decision, not a camera decision.",
    },
    {
      id: "ps-overall",
      serviceId: "technology-stack-assessment",
      when: { kind: "overallBelow", percent: 50 },
      priority: "near-term",
      reason:
        "Physical security answers came back low across coverage, retention and access. The stack assessment treats cameras, doors and network as one system.",
    },
  ],
});
