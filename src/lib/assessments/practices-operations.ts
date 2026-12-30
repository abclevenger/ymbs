/**
 * Operations, leadership, continuity and technology-expense practices.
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

export const operationsAssessment = definePractice({
  id: "operations",
  name: "Operational Readiness Assessment",
  shortName: "Operations",
  description:
    "Whether the business runs on documented process and clear ownership, or on individual memory.",
  sections: [
    section(
      "process",
      "A",
      "Process",
      "How work gets done and whether it is written down.",
    ),
    section("ownership", "B", "Ownership", "Who is accountable for what."),
    section(
      "rhythm",
      "C",
      "Operating rhythm",
      "How performance is reviewed and improved.",
    ),
  ],
  questions: [
    q(
      "op-documented",
      "process",
      "Are the core processes written down well enough for a new hire to follow?",
      coverage("no-documentation"),
    ),
    q(
      "op-handoffs",
      "process",
      "When work passes between people or departments, does it move cleanly?",
      [
        { value: "clean", label: "Yes, handoffs are defined", score: 4 },
        { value: "mostly", label: "Mostly, with occasional drops", score: 2 },
        {
          value: "drops",
          label: "Work regularly gets dropped or duplicated",
          score: 0,
          flags: ["handoff-failures"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "op-bottleneck",
      "process",
      "Do you know where work backs up?",
      coverage("unknown-bottleneck", "medium"),
    ),
    q(
      "op-owner",
      "ownership",
      "Does every important recurring task have a named owner?",
      coverage("unclear-ownership"),
    ),
    q(
      "op-founder",
      "ownership",
      "How many decisions require the owner or founder personally?",
      [
        { value: "few", label: "Very few", score: 4 },
        { value: "some", label: "Some routine approvals", score: 2 },
        {
          value: "most",
          label: "Most decisions route through them",
          score: 0,
          flags: ["founder-bottleneck"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "op-capacity",
      "ownership",
      "Is anyone responsible for improving how the business operates, not just doing the work?",
      coverage("no-ops-owner"),
    ),
    q(
      "op-metrics",
      "rhythm",
      "Are there a few numbers the team reviews regularly to know if operations are healthy?",
      coverage("no-operating-metrics"),
    ),
    q(
      "op-review",
      "rhythm",
      "Is there a regular leadership or operations review?",
      REVIEW_RHYTHM,
    ),
    q(
      "op-growth",
      "rhythm",
      "If volume doubled next quarter, would operations hold?",
      [
        { value: "yes", label: "Yes, with planning", score: 4 },
        { value: "strain", label: "It would strain but hold", score: 2 },
        {
          value: "break",
          label: "It would break",
          score: 0,
          flags: ["no-scale-capacity"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
  ],
  rules: [
    {
      id: "op-founder",
      serviceId: "fractional-coo",
      when: { kind: "flags", flags: ["founder-bottleneck"] },
      priority: "immediate",
      reason:
        "When most decisions route through one person, that person is the constraint on growth. Fractional operations leadership builds the delegation and accountability structure that removes it.",
    },
    {
      id: "op-documentation",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["no-documentation"] },
      priority: "near-term",
      reason:
        "Undocumented process means quality depends on who is doing the work. Operations consulting documents the core processes and the standards behind them.",
    },
    {
      id: "op-handoffs",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["handoff-failures"] },
      priority: "near-term",
      reason:
        "Work that gets dropped between people is a workflow problem before it is a training problem. Automation makes the handoff explicit and visible.",
    },
    {
      id: "op-ownership",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["unclear-ownership"] },
      priority: "near-term",
      reason:
        "Recurring tasks without a named owner are the ones that fail quietly. Assigning ownership is the first structural fix.",
    },
    {
      id: "op-no-ops-owner",
      serviceId: "fractional-coo",
      when: { kind: "flags", flags: ["no-ops-owner"] },
      priority: "near-term",
      reason:
        "If nobody owns how the business operates, improvement only happens when there is a crisis. Fractional operations leadership provides that ownership without a full-time hire.",
    },
    {
      id: "op-no-metrics",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["no-operating-metrics"] },
      priority: "near-term",
      reason:
        "Without a small set of operating numbers, problems are discovered by complaint. A clarity review establishes what should be measured.",
    },
    {
      id: "op-scale",
      serviceId: "scale-assessment",
      when: { kind: "flags", flags: ["no-scale-capacity"] },
      priority: "planned",
      reason:
        "Operations that would break under growth need a structural plan, not a faster team. The SCALE™ assessment maps which pillars are holding the ceiling.",
    },
    {
      id: "op-reactive",
      serviceId: "fractional-coo",
      when: { kind: "flags", flags: ["reactive-only"] },
      priority: "planned",
      reason:
        "Reviewing operations only when something breaks means the business never gets ahead of its own problems. A recurring operating review is part of the leadership cadence.",
    },
  ],
});

export const leadershipAssessment = definePractice({
  id: "leadership",
  name: "Leadership Alignment Assessment",
  shortName: "Leadership",
  description:
    "Whether leadership shares priorities, makes decisions, and holds the organization accountable to them.",
  sections: [
    section(
      "clarity",
      "A",
      "Clarity",
      "Shared priorities and a plan people can repeat.",
    ),
    section(
      "accountability",
      "B",
      "Accountability",
      "Decisions, ownership and follow-through.",
    ),
    section(
      "execution",
      "C",
      "Execution",
      "Whether the plan survives contact with the week.",
    ),
  ],
  questions: [
    q(
      "ld-priorities",
      "clarity",
      "Could each leader name the same top three priorities for the next year?",
      [
        { value: "yes", label: "Yes, they are agreed and written", score: 4 },
        {
          value: "mostly",
          label: "Broadly, with different emphasis",
          score: 2,
        },
        {
          value: "no",
          label: "No, priorities differ by leader",
          score: 0,
          flags: ["priority-misalignment"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "ld-plan",
      "clarity",
      "Is there a strategic plan with measurable objectives?",
      coverage("no-strategic-plan"),
    ),
    q(
      "ld-roles",
      "clarity",
      "Are leadership roles and decision rights clearly defined?",
      coverage("unclear-decision-rights", "medium"),
    ),
    q(
      "ld-decisions",
      "accountability",
      "How are significant decisions made and recorded?",
      [
        {
          value: "documented",
          label: "Documented with an owner and date",
          score: 4,
        },
        { value: "verbal", label: "Discussed and agreed verbally", score: 2 },
        {
          value: "stall",
          label: "They tend to stall or get revisited",
          score: 0,
          flags: ["decision-stalls"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "ld-accountability",
      "accountability",
      "When a commitment is missed, is it addressed?",
      coverage("no-accountability"),
    ),
    q(
      "ld-board",
      "accountability",
      "Does the board or ownership group receive useful reporting?",
      [
        {
          value: "regular",
          label: "Regular reporting against objectives",
          score: 4,
        },
        { value: "financial", label: "Financials only", score: 2 },
        {
          value: "none",
          label: "Little or none",
          score: 0,
          flags: ["board-reporting-gap"],
          severity: "medium",
        },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q(
      "ld-cadence",
      "execution",
      "Is there a regular leadership meeting that reviews progress against priorities?",
      REVIEW_RHYTHM,
    ),
    q(
      "ld-manager",
      "execution",
      "Do managers have the skills to lead their teams, not just do the work?",
      coverage("manager-gap", "medium"),
    ),
    q(
      "ld-change",
      "execution",
      "When a change is announced, does it actually stick?",
      SATISFACTION,
    ),
  ],
  rules: [
    {
      id: "ld-misalignment",
      serviceId: "integrated-executive-advisory",
      when: { kind: "flags", flags: ["priority-misalignment"] },
      priority: "immediate",
      reason:
        "Leaders pulling toward different priorities is the most expensive problem an organization can have, because every function pays for it. Integrated executive advisory aligns the leadership group on one set of priorities.",
    },
    {
      id: "ld-no-plan",
      serviceId: "strategic-planning",
      when: { kind: "flags", flags: ["no-strategic-plan"] },
      priority: "near-term",
      reason:
        "Without a written plan with measurable objectives, progress cannot be assessed and priorities drift. Strategic planning produces that document with the leadership team.",
    },
    {
      id: "ld-stalls",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["decision-stalls"] },
      priority: "near-term",
      reason:
        "Decisions that stall or get reopened usually mean decision rights are unclear. The readiness review establishes who decides what.",
    },
    {
      id: "ld-accountability",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["no-accountability"] },
      priority: "near-term",
      reason:
        "Commitments that are missed without consequence erode the plan faster than any external obstacle. Operations consulting builds the follow-through into the operating rhythm.",
    },
    {
      id: "ld-board",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["board-reporting-gap"] },
      priority: "planned",
      reason:
        "Boards that see only financials cannot govern strategy. Establishing useful reporting is part of the governance structure.",
    },
    {
      id: "ld-manager",
      serviceId: "leadership-advisory",
      when: { kind: "flags", flags: ["manager-gap"] },
      priority: "planned",
      reason:
        "Managers promoted for technical skill often have no preparation for leading people. Leadership development addresses that gap directly.",
    },
    {
      id: "ld-reactive",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["reactive-only"] },
      priority: "planned",
      reason:
        "A leadership team that only meets when something is wrong is managing by exception. A regular review cadence is the structural fix.",
    },
  ],
});

export const businessContinuityAssessment = definePractice({
  id: "business-continuity",
  name: "Business Continuity Assessment",
  shortName: "Continuity",
  description:
    "What the business would actually do if a key system, site or person became unavailable.",
  sections: [
    section("backup", "A", "Backup", "Whether data could be recovered at all."),
    section(
      "recovery",
      "B",
      "Recovery",
      "How long the business could operate without it.",
    ),
    section("plan", "C", "Plan", "Whether anyone has written down what to do."),
  ],
  questions: [
    q(
      "bc-backup",
      "backup",
      "Are critical systems and data backed up automatically?",
      coverage("no-backup"),
    ),
    q(
      "bc-offsite",
      "backup",
      "Is at least one copy stored somewhere a local event could not destroy?",
      coverage("backup-not-offsite"),
    ),
    q(
      "bc-immutable",
      "backup",
      "Is any backup copy protected from deletion or encryption by ransomware?",
      coverage("backup-not-immutable", "medium"),
    ),
    q(
      "bc-test",
      "backup",
      "Has a restore actually been tested in the last year?",
      [
        { value: "yes", label: "Yes, successfully", score: 4 },
        { value: "partial", label: "Partially tested", score: 2 },
        {
          value: "no",
          label: "No, never tested",
          score: 0,
          flags: ["restore-untested"],
          severity: "critical",
        },
        UNSURE,
      ],
      { help: "An untested backup is an assumption, not a recovery plan." },
    ),
    q(
      "bc-rto",
      "recovery",
      "How long could the business operate without its main systems?",
      [
        { value: "days", label: "Several days", score: 4 },
        { value: "day", label: "About a day", score: 2 },
        {
          value: "hours",
          label: "Only a few hours",
          score: 0,
          flags: ["low-rto-tolerance"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "bc-manual",
      "recovery",
      "Could the business operate manually for a day if it had to?",
      coverage("no-manual-fallback", "medium"),
    ),
    q(
      "bc-keyperson",
      "recovery",
      "If a key person were unavailable for a month, would critical work continue?",
      coverage("key-person-risk"),
    ),
    q(
      "bc-plan",
      "plan",
      "Is there a written continuity or disaster recovery plan?",
      coverage("no-continuity-plan"),
    ),
    q(
      "bc-contacts",
      "plan",
      "Is there an up-to-date contact list for an emergency?",
      coverage("no-emergency-contacts", "medium"),
    ),
    q(
      "bc-insurance",
      "plan",
      "Do you know what your insurance requires after an incident?",
      coverage("insurance-unknown", "medium"),
    ),
  ],
  rules: [
    {
      id: "bc-no-backup",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["no-backup"] },
      priority: "immediate",
      reason:
        "Critical data with no automated backup is unrecoverable after deletion, failure or ransomware. Recovery scope is the first thing to establish.",
    },
    {
      id: "bc-untested",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["restore-untested"] },
      priority: "immediate",
      reason:
        "Backups that have never been restored are unverified. A tested restore is the only evidence that recovery would work.",
    },
    {
      id: "bc-not-offsite",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["backup-not-offsite"] },
      priority: "near-term",
      reason:
        "A backup stored on the same site as the systems it protects does not survive fire, flood or theft. Offsite and immutable copies are part of the security posture.",
    },
    {
      id: "bc-rto",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["low-rto-tolerance"] },
      priority: "near-term",
      reason:
        "If the business can only tolerate a few hours offline, recovery has to be engineered for that — not assumed. Advisory work scopes what that requires.",
    },
    {
      id: "bc-key-person",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["key-person-risk"] },
      priority: "near-term",
      reason:
        "Critical work that only one person can do is a continuity risk and a growth ceiling. Documenting and distributing that work addresses both.",
    },
    {
      id: "bc-no-plan",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["no-continuity-plan"] },
      priority: "near-term",
      reason:
        "Without a written plan, the response to an incident is improvised by whoever is present. A clarity review establishes the decisions to be made in advance.",
    },
    {
      id: "bc-manual-fallback",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["no-manual-fallback"] },
      priority: "planned",
      reason:
        "A business that cannot operate manually for a day has no bridge between an outage and recovery. Documenting the manual fallback is part of operational readiness.",
    },
    {
      id: "bc-insurance",
      serviceId: "cyber-readiness-assessment",
      when: { kind: "flags", flags: ["insurance-unknown"] },
      priority: "planned",
      reason:
        "Cyber insurance increasingly requires specific controls before a claim is paid. Knowing those requirements in advance avoids discovering them after an incident.",
    },
  ],
});

export const technologyExpenseAssessment = definePractice({
  id: "technology-expense",
  name: "Technology Procurement & Expense Assessment",
  shortName: "Technology Spend",
  description:
    "Where technology money goes, what is duplicated, and what is committed without anyone tracking it.",
  sections: [
    section(
      "visibility",
      "A",
      "Visibility",
      "Whether spend can be totalled at all.",
    ),
    section(
      "efficiency",
      "B",
      "Efficiency",
      "Duplication and unused capacity.",
    ),
    section(
      "commitments",
      "C",
      "Commitments",
      "Contracts, renewals and approval.",
    ),
  ],
  questions: [
    q(
      "te-total",
      "visibility",
      "Could you state your total monthly technology spend today?",
      [
        { value: "yes", label: "Yes, accurately", score: 4 },
        { value: "roughly", label: "Roughly", score: 2 },
        {
          value: "no",
          label: "No",
          score: 0,
          flags: ["no-spend-visibility"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "te-inventory",
      "visibility",
      "Is there a list of active subscriptions and what each is for?",
      coverage("no-subscription-inventory"),
    ),
    q(
      "te-owner",
      "visibility",
      "Does one person review technology invoices?",
      OWNERSHIP,
    ),
    q(
      "te-duplicate",
      "efficiency",
      "Do you suspect overlapping tools that do similar jobs?",
      [
        { value: "no", label: "No", score: 4 },
        { value: "maybe", label: "Possibly", score: 2 },
        {
          value: "yes",
          label: "Yes, we know of some",
          score: 0,
          flags: ["duplicate-tools"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
    q(
      "te-unused",
      "efficiency",
      "Are you paying for licenses nobody uses?",
      coverage("unused-licenses", "medium"),
    ),
    q(
      "te-budget",
      "efficiency",
      "Is technology spend compared against a budget?",
      BUDGET,
    ),
    q(
      "te-renewals",
      "commitments",
      "Do you know when each contract renews?",
      coverage("renewal-blind", "medium"),
    ),
    q(
      "te-approval",
      "commitments",
      "Is there an approval step before a new subscription is purchased?",
      coverage("no-purchase-approval", "medium"),
    ),
    q(
      "te-quotes",
      "commitments",
      "When you buy, do you compare more than one option?",
      [
        { value: "always", label: "Always", score: 4 },
        { value: "sometimes", label: "Sometimes", score: 2 },
        {
          value: "rarely",
          label: "Rarely",
          score: 0,
          flags: ["no-comparison"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
  ],
  rules: [
    {
      id: "te-no-visibility",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["no-spend-visibility"] },
      priority: "immediate",
      reason:
        "Spend that cannot be totalled cannot be managed. A cost review builds the total and identifies what is being paid for without being used.",
    },
    {
      id: "te-no-inventory",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["no-subscription-inventory"] },
      priority: "near-term",
      reason:
        "Without a subscription inventory, renewals arrive as surprises and duplicate tools go unnoticed. The stack assessment produces that list.",
    },
    {
      id: "te-duplicate",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["duplicate-tools"] },
      priority: "near-term",
      reason:
        "Overlapping tools cost twice and fragment the data between them. Consolidation is usually the fastest available saving.",
    },
    {
      id: "te-renewal-blind",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["renewal-blind"] },
      priority: "near-term",
      reason:
        "Renewals that arrive without warning get signed by default. Ongoing advisory keeps the renewal calendar visible so terms can be negotiated.",
    },
    {
      id: "te-unused",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["unused-licenses"] },
      priority: "planned",
      reason:
        "Unused licenses are a recurring cost with no return. Right-sizing them is part of the same review.",
    },
    {
      id: "te-approval",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["no-purchase-approval"] },
      priority: "planned",
      reason:
        "Subscriptions bought without review accumulate into shadow IT. A simple approval step is a process fix, not a purchasing one.",
    },
    {
      id: "te-no-comparison",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["no-comparison"] },
      priority: "planned",
      reason:
        "Buying from a single option means the price is whatever the vendor says. Advisory work introduces a comparison step on significant purchases.",
    },
    {
      id: "te-no-owner",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["no-owner"] },
      priority: "near-term",
      reason:
        "Technology invoices nobody reviews are where silent cost growth happens. The readiness review establishes who owns the spend.",
    },
  ],
});
