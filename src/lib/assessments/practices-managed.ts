/**
 * Managed IT, AI & automation, CRM, mobility/IoT and physical security.
 */

import {
  BUDGET,
  NOT_APPLICABLE,
  OWNERSHIP,
  REVIEW_RHYTHM,
  UNSURE,
  coverage,
  definePractice,
  q,
  section,
} from "./practiceKit";

export const managedItAssessment = definePractice({
  id: "managed-it",
  name: "Managed IT Assessment",
  shortName: "Managed IT",
  description:
    "Who actually supports your systems, how fast problems get resolved, and what is unmanaged.",
  sections: [
    section("support", "A", "Support", "Who responds when something breaks."),
    section("coverage", "B", "Coverage", "What is supported and what is not."),
    section(
      "management",
      "C",
      "Management",
      "Prevention, patching and reporting.",
    ),
  ],
  questions: [
    q("mi-who", "support", "Who handles technology problems today?", [
      { value: "provider", label: "A managed IT provider", score: 4 },
      { value: "internal", label: "An internal IT person", score: 3 },
      {
        value: "informal",
        label: "Whoever is willing to help",
        score: 1,
        flags: ["informal-support"],
        severity: "high",
      },
      {
        value: "nobody",
        label: "Nobody in particular",
        score: 0,
        flags: ["no-support-owner"],
        severity: "critical",
      },
      UNSURE,
    ]),
    q(
      "mi-response",
      "support",
      "When something breaks, how long until someone responds?",
      [
        { value: "hour", label: "Within an hour", score: 4 },
        { value: "day", label: "Same day", score: 2 },
        {
          value: "days",
          label: "A day or more",
          score: 0,
          flags: ["slow-response"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "mi-after-hours",
      "support",
      "Is there support outside business hours?",
      coverage("no-after-hours", "medium"),
    ),
    q(
      "mi-devices",
      "coverage",
      "Are all company devices covered by support, including remote staff?",
      coverage("partial-device-coverage", "high"),
    ),
    q(
      "mi-patching",
      "coverage",
      "Are operating systems and software patched on a schedule?",
      coverage("no-patching", "high"),
    ),
    q(
      "mi-inventory",
      "coverage",
      "Is there an accurate inventory of devices and who has them?",
      coverage("no-asset-inventory", "medium"),
    ),
    q(
      "mi-monitoring",
      "management",
      "Are systems monitored for failure before users notice?",
      coverage("no-monitoring", "medium"),
    ),
    q(
      "mi-reporting",
      "management",
      "Do you receive a regular report of what was supported and what needs attention?",
      REVIEW_RHYTHM,
    ),
    q(
      "mi-budget",
      "management",
      "Is IT support a predictable monthly cost or unpredictable?",
      [
        { value: "predictable", label: "Predictable monthly cost", score: 4 },
        { value: "mixed", label: "A mix of contract and hourly", score: 2 },
        {
          value: "unpredictable",
          label: "Unpredictable",
          score: 0,
          flags: ["unpredictable-it-cost"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
  ],
  rules: [
    {
      id: "mi-no-owner",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["no-support-owner"] },
      priority: "immediate",
      reason:
        "Systems with no support owner fail without anyone accountable for recovery. Advisory work establishes the support model before the next outage decides it for you.",
    },
    {
      id: "mi-informal",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["informal-support"] },
      priority: "near-term",
      reason:
        "Support provided informally by whoever is available creates risk and inconsistency. The stack assessment documents what actually needs supporting.",
    },
    {
      id: "mi-patching",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["no-patching"] },
      priority: "immediate",
      reason:
        "Unpatched systems are the most common way attackers get in, and the fix is usually already available. Patch coverage is a core security control.",
    },
    {
      id: "mi-slow",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["slow-response"] },
      priority: "near-term",
      reason:
        "Response time is the difference between a minor interruption and a lost day. Ongoing advisory keeps the support arrangement accountable.",
    },
    {
      id: "mi-inventory",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["no-asset-inventory"] },
      priority: "near-term",
      reason:
        "You cannot support, secure or budget for devices you have not counted. The stack assessment produces that inventory.",
    },
    {
      id: "mi-monitoring",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["no-monitoring"] },
      priority: "planned",
      reason:
        "Without monitoring, failures are discovered by the people they inconvenience. A health assessment identifies what should be watched.",
    },
    {
      id: "mi-cost",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["unpredictable-it-cost"] },
      priority: "planned",
      reason:
        "Unpredictable support cost makes technology budgeting impossible. A cost review establishes the baseline.",
    },
  ],
});

export const aiAutomationAssessment = definePractice({
  id: "ai-automation",
  name: "AI & Automation Assessment",
  shortName: "AI & Automation",
  description:
    "Which repetitive work is worth automating, and whether the business is ready for AI to touch it.",
  sections: [
    section(
      "work",
      "A",
      "Repetitive work",
      "Where time is being spent by hand.",
    ),
    section(
      "data",
      "B",
      "Data readiness",
      "Whether the information is good enough to automate.",
    ),
    section(
      "governance",
      "C",
      "Governance",
      "Who reviews output and what is off-limits.",
    ),
  ],
  questions: [
    q(
      "ai-repetitive",
      "work",
      "How much routine work is still done by hand each week?",
      [
        { value: "little", label: "Very little", score: 4 },
        { value: "some", label: "A few hours", score: 2 },
        {
          value: "lots",
          label: "Most of someone's week",
          score: 0,
          flags: ["manual-workload"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "ai-reentry",
      "work",
      "Is the same information typed into more than one system?",
      coverage("double-entry", "high"),
    ),
    q(
      "ai-followup",
      "work",
      "Does follow-up with leads or customers depend on someone remembering?",
      coverage("manual-followup", "high"),
    ),
    q(
      "ai-data",
      "data",
      "Is your customer and operational data accurate and in one place?",
      [
        { value: "yes", label: "Yes, largely", score: 4 },
        { value: "partly", label: "Partly", score: 2 },
        {
          value: "no",
          label: "No, it is scattered",
          score: 0,
          flags: ["scattered-data"],
          severity: "critical",
        },
        UNSURE,
      ],
      {
        help: "Automation amplifies whatever quality the underlying data already has.",
      },
    ),
    q(
      "ai-systems",
      "data",
      "Can your main systems exchange data without manual export?",
      coverage("no-integration", "medium"),
    ),
    q(
      "ai-policy",
      "governance",
      "Is there a written policy on what staff may put into AI tools?",
      coverage("no-ai-policy", "high"),
    ),
    q(
      "ai-review",
      "governance",
      "Would someone review AI-generated output before it reaches a customer?",
      [
        { value: "yes", label: "Yes, always", score: 4 },
        { value: "sometimes", label: "Sometimes", score: 2 },
        {
          value: "no",
          label: "No review step",
          score: 0,
          flags: ["no-ai-review"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "ai-measure",
      "governance",
      "If you automated something, would you know whether it worked?",
      coverage("no-automation-metric", "medium"),
    ),
  ],
  rules: [
    {
      id: "ai-scattered",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["scattered-data"] },
      priority: "immediate",
      reason:
        "Automating on top of scattered data produces confident wrong answers. The stack assessment establishes where the authoritative data should live first.",
    },
    {
      id: "ai-manual",
      serviceId: "crm-workflow",
      when: {
        kind: "flags",
        flags: ["manual-workload", "double-entry", "manual-followup"],
      },
      priority: "near-term",
      reason:
        "Repetitive entry and inconsistent follow-up are the highest-return automation targets, and they rarely need AI at all — just a connected workflow.",
    },
    {
      id: "ai-no-policy",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["no-ai-policy"] },
      priority: "immediate",
      reason:
        "Staff are likely already using AI tools without guidance on what data may go into them. A written policy is the first governance step.",
    },
    {
      id: "ai-no-review",
      serviceId: "ai-automation-advisory",
      when: { kind: "flags", flags: ["no-ai-review"] },
      priority: "near-term",
      reason:
        "AI output that reaches customers unreviewed carries brand and accuracy risk. Human oversight is a design requirement, not an optional extra.",
    },
    {
      id: "ai-integration",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["no-integration"] },
      priority: "near-term",
      reason:
        "Systems that cannot exchange data force someone to be the integration. Connecting them removes the manual step entirely.",
    },
    {
      id: "ai-metric",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["no-automation-metric"] },
      priority: "planned",
      reason:
        "Automation without a before-and-after number cannot be evaluated. Advisory work defines the measure before the project starts.",
    },
  ],
});

export const crmAssessment = definePractice({
  id: "crm",
  name: "CRM & Sales Operations Assessment",
  shortName: "CRM",
  description:
    "Whether customer information and sales activity live in a system the team actually uses.",
  sections: [
    section(
      "record",
      "A",
      "Customer record",
      "Where customer information lives.",
    ),
    section(
      "pipeline",
      "B",
      "Pipeline",
      "Whether opportunities are tracked and followed up.",
    ),
    section(
      "adoption",
      "C",
      "Adoption",
      "Whether the team uses it consistently.",
    ),
  ],
  questions: [
    q("crm-system", "record", "Where does customer information live today?", [
      { value: "crm", label: "A CRM the team uses", score: 4 },
      { value: "mixed", label: "A mix of CRM and spreadsheets", score: 2 },
      {
        value: "scattered",
        label: "Inboxes, notes and spreadsheets",
        score: 0,
        flags: ["no-crm"],
        severity: "critical",
      },
      UNSURE,
    ]),
    q(
      "crm-duplicates",
      "record",
      "Are duplicate or incomplete contact records a problem?",
      coverage("dirty-crm-data", "medium"),
    ),
    q(
      "crm-source",
      "record",
      "Can you tell where a new lead came from?",
      coverage("no-attribution", "medium"),
    ),
    q(
      "crm-pipeline",
      "pipeline",
      "Is there a defined pipeline with stages the team agrees on?",
      coverage("no-pipeline", "high"),
    ),
    q(
      "crm-next",
      "pipeline",
      "Does every open opportunity have a scheduled next action?",
      [
        { value: "yes", label: "Yes", score: 4 },
        { value: "most", label: "Most do", score: 2 },
        {
          value: "no",
          label: "No",
          score: 0,
          flags: ["no-next-action"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "crm-response",
      "pipeline",
      "How quickly are new inquiries responded to?",
      [
        { value: "hour", label: "Within an hour", score: 4 },
        { value: "day", label: "Same day", score: 2 },
        {
          value: "slow",
          label: "Often a day or more",
          score: 0,
          flags: ["slow-lead-response"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "crm-adoption",
      "adoption",
      "Does the team actually update the system, or keep private notes?",
      coverage("crm-not-adopted", "high"),
    ),
    q(
      "crm-reporting",
      "adoption",
      "Can you report on conversion from inquiry to customer?",
      coverage("no-conversion-reporting", "medium"),
    ),
    q(
      "crm-owner",
      "adoption",
      "Does someone own CRM configuration and data quality?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "crm-none",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["no-crm"] },
      priority: "immediate",
      reason:
        "Customer information spread across inboxes and spreadsheets cannot be reported on or handed over. CRM and workflow implementation establishes one system of record.",
    },
    {
      id: "crm-pipeline",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["no-pipeline", "no-next-action"] },
      priority: "near-term",
      reason:
        "Opportunities without a defined stage and a scheduled next action are the ones that quietly disappear. Pipeline architecture fixes that structurally.",
    },
    {
      id: "crm-response",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["slow-lead-response"] },
      priority: "near-term",
      reason:
        "Response time is one of the few conversion levers that improves immediately with automation. Inquiry routing and notification are straightforward to implement.",
    },
    {
      id: "crm-adoption",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["crm-not-adopted"] },
      priority: "near-term",
      reason:
        "A CRM the team works around is a process problem, not a software problem. Adoption depends on the workflow matching how the team actually sells.",
    },
    {
      id: "crm-data",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["dirty-crm-data"] },
      priority: "planned",
      reason:
        "Duplicate records undermine reporting and outreach. Cleanup is part of a proper implementation, not a separate project.",
    },
    {
      id: "crm-attribution",
      serviceId: "website-seo",
      when: { kind: "flags", flags: ["no-attribution"] },
      priority: "planned",
      reason:
        "If you cannot tell which channel produced a lead, marketing decisions are guesses. Website and CRM integration captures the source at the point of inquiry.",
    },
    {
      id: "crm-reporting",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["no-conversion-reporting"] },
      priority: "planned",
      reason:
        "Conversion reporting is a leadership measurement question. A clarity review establishes which numbers matter before the dashboard is built.",
    },
    {
      id: "crm-owner",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-owner"] },
      priority: "planned",
      reason:
        "CRM configuration drifts without an owner. Ongoing advisory keeps the system maintained as the team and process change.",
    },
  ],
});

export const mobilityIotAssessment = definePractice({
  id: "mobility-iot",
  name: "Mobility & IoT Assessment",
  shortName: "Mobility & IoT",
  description:
    "How mobile devices and connected equipment are secured, managed and supported.",
  sections: [
    section(
      "devices",
      "A",
      "Devices",
      "Phones, tablets and laptops in the field.",
    ),
    section(
      "iot",
      "B",
      "Connected equipment",
      "Devices on the network that are not computers.",
    ),
    section("control", "C", "Control", "Management, access and support."),
  ],
  questions: [
    q(
      "mo-company",
      "devices",
      "Are field devices company-issued or personal?",
      [
        { value: "company", label: "Company-issued and managed", score: 4 },
        { value: "mixed", label: "A mix", score: 2 },
        {
          value: "personal",
          label: "Mostly personal devices",
          score: 0,
          flags: ["byod-unmanaged"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "mo-mdm",
      "devices",
      "Can you remotely wipe or lock a lost device?",
      coverage("no-remote-wipe", "high"),
    ),
    q(
      "mo-encryption",
      "devices",
      "Are mobile devices encrypted?",
      coverage("no-device-encryption", "medium"),
    ),
    q(
      "mo-inventory",
      "iot",
      "Do you know how many connected devices are on your network?",
      [
        { value: "yes", label: "Yes, inventoried", score: 4 },
        { value: "roughly", label: "Roughly", score: 2 },
        {
          value: "no",
          label: "No",
          score: 0,
          flags: ["unknown-iot"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "mo-segmentation",
      "iot",
      "Are cameras, printers and equipment separated from the main network?",
      coverage("iot-not-segmented", "high"),
    ),
    q(
      "mo-firmware",
      "iot",
      "Is firmware on connected equipment updated?",
      coverage("no-firmware-updates", "medium"),
    ),
    q(
      "mo-guest",
      "control",
      "Is guest or public Wi-Fi isolated from business systems?",
      coverage("guest-not-isolated", "high"),
    ),
    q(
      "mo-support",
      "control",
      "Who supports a field device that stops working?",
      coverage("no-mobile-support", "medium"),
    ),
  ],
  rules: [
    {
      id: "mo-byod",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["byod-unmanaged"] },
      priority: "immediate",
      reason:
        "Personal devices holding company data without management are an uncontrolled access path. A readiness assessment establishes the policy and controls needed.",
    },
    {
      id: "mo-unknown-iot",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["unknown-iot"] },
      priority: "near-term",
      reason:
        "Devices nobody counted are devices nobody patches or monitors. The stack assessment produces the inventory.",
    },
    {
      id: "mo-segmentation",
      serviceId: "cyber-readiness-assessment",
      when: {
        kind: "flags",
        flags: ["iot-not-segmented", "guest-not-isolated"],
      },
      priority: "near-term",
      reason:
        "Cameras, printers and guest devices on the same network as business systems give an attacker a foothold. Segmentation limits how far they get.",
    },
    {
      id: "mo-wipe",
      serviceId: "cyber-readiness-assessment",
      when: {
        kind: "flags",
        flags: ["no-remote-wipe", "no-device-encryption"],
      },
      priority: "near-term",
      reason:
        "A lost device that cannot be wiped or is unencrypted is a reportable data exposure. Device management closes that gap.",
    },
    {
      id: "mo-firmware",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-firmware-updates"] },
      priority: "planned",
      reason:
        "Connected equipment with stale firmware accumulates known vulnerabilities. Ongoing advisory keeps it in the maintenance cycle.",
    },
    {
      id: "mo-support",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["no-mobile-support"] },
      priority: "planned",
      reason:
        "Field staff without a support path improvise workarounds that create risk. Advisory work defines the support model.",
    },
  ],
});

export const physicalSecurityAssessment = definePractice({
  id: "physical-security",
  name: "Physical Security & Surveillance Assessment",
  shortName: "Physical Security",
  description:
    "Cameras, access control and alarm systems — and whether they are secure themselves.",
  sections: [
    section("coverage", "A", "Coverage", "What is monitored and recorded."),
    section(
      "access",
      "B",
      "Access control",
      "Who can get in and who can see footage.",
    ),
    section(
      "security",
      "C",
      "System security",
      "Whether the security system is itself protected.",
    ),
  ],
  questions: [
    q(
      "ps-cameras",
      "coverage",
      "Are cameras covering the entrances and areas that matter?",
      [
        { value: "yes", label: "Yes, reviewed recently", score: 4 },
        { value: "partial", label: "Partially", score: 2 },
        {
          value: "no",
          label: "No meaningful coverage",
          score: 0,
          flags: ["no-camera-coverage"],
          severity: "medium",
        },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q("ps-retention", "coverage", "How long is footage retained?", [
      { value: "month", label: "A month or more", score: 4 },
      { value: "week", label: "About a week", score: 2 },
      {
        value: "short",
        label: "A few days or less",
        score: 0,
        flags: ["short-retention"],
        severity: "medium",
      },
      UNSURE,
    ]),
    q(
      "ps-access",
      "access",
      "Is entry controlled electronically or with keys?",
      [
        { value: "electronic", label: "Electronic with audit trail", score: 4 },
        { value: "keys", label: "Physical keys", score: 2 },
        {
          value: "open",
          label: "Largely uncontrolled",
          score: 0,
          flags: ["uncontrolled-access"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "ps-offboarding",
      "access",
      "Are access credentials removed when someone leaves?",
      coverage("stale-access", "high"),
    ),
    q(
      "ps-remote",
      "access",
      "Can footage be viewed remotely, and by whom?",
      coverage("unmanaged-remote-view", "medium"),
    ),
    q(
      "ps-network",
      "security",
      "Are cameras and recorders on a separate network from business systems?",
      coverage("camera-on-main-network", "high"),
    ),
    q(
      "ps-firmware",
      "security",
      "Is camera and recorder firmware updated?",
      coverage("no-camera-firmware", "medium"),
    ),
    q(
      "ps-default",
      "security",
      "Have default passwords on security devices been changed?",
      coverage("default-credentials", "critical"),
    ),
  ],
  rules: [
    {
      id: "ps-default",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["default-credentials"] },
      priority: "immediate",
      reason:
        "Security devices still on default passwords are routinely found and exploited. This is a same-week fix, not a project.",
    },
    {
      id: "ps-network",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["camera-on-main-network"] },
      priority: "near-term",
      reason:
        "Cameras and recorders on the business network are a common entry point because they are rarely patched. Separating them limits the damage.",
    },
    {
      id: "ps-access",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["uncontrolled-access", "stale-access"] },
      priority: "near-term",
      reason:
        "Access that is never revoked is a physical and information risk. Documenting the offboarding step is a process fix.",
    },
    {
      id: "ps-coverage",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["no-camera-coverage", "short-retention"] },
      priority: "planned",
      reason:
        "Coverage and retention determine whether footage is useful when it is needed. Advisory work scopes the right system rather than adding cameras.",
    },
    {
      id: "ps-firmware",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-camera-firmware"] },
      priority: "planned",
      reason:
        "Unpatched security equipment becomes the weakest device on the network. Ongoing advisory keeps it maintained.",
    },
    {
      id: "ps-remote",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["unmanaged-remote-view"] },
      priority: "planned",
      reason:
        "Remote viewing accounts are frequently shared and never removed. Access review is part of the security posture.",
    },
  ],
});
