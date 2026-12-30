/**
 * Automation and growth practices: AI & automation, CRM & sales operations,
 * and technology procurement & expense.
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

export const aiAutomationAssessment = definePractice({
  id: "ai-automation",
  name: "AI & Business Automation Assessment",
  shortName: "AI & Automation",
  description:
    "Manual tasks, data movement, document handling and customer responses prioritized into a realistic automation sequence.",
  sections: [
    section("manual", "A", "Manual work", "Where time is being spent by hand."),
    section(
      "data",
      "B",
      "Data",
      "Whether the information automation would rely on is usable.",
    ),
    section(
      "readiness",
      "C",
      "Readiness",
      "Rules, ownership and expectations.",
    ),
  ],
  questions: [
    q(
      "ai-repetitive",
      "manual",
      "How much routine work is still done by hand each week?",
      [
        { value: "little", label: "Very little", score: 4 },
        { value: "some", label: "A few hours a week", score: 2 },
        {
          value: "lots",
          label: "Most of someone's week",
          score: 0,
          flags: ["high-manual-load"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "ai-followup",
      "manual",
      "Does every new inquiry get a response within a defined time?",
      coverage("followup-gap", "high"),
    ),
    q(
      "ai-documents",
      "manual",
      "Are documents like quotes, intake forms or reports prepared manually?",
      coverage("document-manual", "medium"),
    ),
    q(
      "ai-data-quality",
      "data",
      "Is the customer and operational data accurate and in one place?",
      [
        { value: "clean", label: "Yes, one system of record", score: 4 },
        { value: "split", label: "Mostly, but split across systems", score: 2 },
        {
          value: "messy",
          label: "No, it is duplicated and inconsistent",
          score: 0,
          flags: ["data-quality-gap"],
          severity: "high",
        },
        UNSURE,
      ],
      {
        help: "Automation amplifies whatever the data already is — including the errors.",
      },
    ),
    q(
      "ai-policy",
      "readiness",
      "Is there a written rule about what staff may and may not put into AI tools?",
      [
        { value: "written", label: "Yes, written and shared", score: 4 },
        { value: "informal", label: "Discussed, but not written", score: 2 },
        {
          value: "none",
          label: "No rule exists",
          score: 0,
          flags: ["no-ai-policy"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q("ai-usage", "readiness", "Do staff already use AI tools on their own?", [
      { value: "no", label: "No", score: 3 },
      { value: "some", label: "A few people do", score: 2 },
      {
        value: "widespread",
        label: "Yes, widely and without oversight",
        score: 0,
        flags: ["shadow-ai"],
        severity: "high",
      },
      UNSURE,
    ]),
    q(
      "ai-owner",
      "readiness",
      "Who would be accountable for an automated process going wrong?",
      OWNERSHIP,
    ),
    q(
      "ai-measure",
      "readiness",
      "Is there a number you would use to judge whether automation worked?",
      coverage("no-automation-metric", "medium"),
    ),
  ],
  rules: [
    {
      id: "ai-shadow",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["shadow-ai"] },
      priority: "immediate",
      reason:
        "Staff are already using AI tools without oversight, which means customer information may already be leaving the business. A short policy and an approved tool set come first.",
    },
    {
      id: "ai-policy",
      serviceId: "technology-advisory",
      when: { kind: "flags", flags: ["no-ai-policy"] },
      priority: "immediate",
      reason:
        "There is no written rule about what may be put into an AI tool. That is a one-page document, and it should exist before any automation is deployed.",
    },
    {
      id: "ai-data",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["data-quality-gap"] },
      priority: "near-term",
      reason:
        "Automation built on duplicated, inconsistent data produces confident wrong answers. Cleaning the system of record is the highest-return preparation step.",
    },
    {
      id: "ai-followup",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["followup-gap"] },
      priority: "near-term",
      reason:
        "Inquiries without a defined response time are revenue leaking quietly. Automated capture, assignment and follow-up is usually the first workflow worth building.",
    },
    {
      id: "ai-manual",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["high-manual-load"] },
      priority: "near-term",
      reason:
        "Most of someone's week goes to routine work. Process work identifies which tasks should be automated and which should simply stop being done.",
    },
    {
      id: "ai-documents",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["document-manual"] },
      priority: "planned",
      reason:
        "Documents prepared by hand are slow and inconsistent. Standardizing the template is a prerequisite for automating it.",
    },
    {
      id: "ai-metric",
      serviceId: "business-clarity-review",
      when: { kind: "flags", flags: ["no-automation-metric"] },
      priority: "planned",
      reason:
        "Without a number to judge against, an automation project cannot be told apart from an expensive experiment. The review defines the measure before the build.",
    },
  ],
});

export const crmAssessment = definePractice({
  id: "crm",
  name: "CRM & Sales Operations Assessment",
  shortName: "CRM",
  description:
    "Lead capture, assignment, pipeline stages, follow-up cadence and reporting reviewed against how the team actually sells.",
  sections: [
    section(
      "capture",
      "A",
      "Capture",
      "How inquiries arrive and where they land.",
    ),
    section(
      "pipeline",
      "B",
      "Pipeline",
      "Whether the stages match how work is actually won.",
    ),
    section(
      "accountability",
      "C",
      "Accountability",
      "Who follows up and whether it is measured.",
    ),
  ],
  questions: [
    q(
      "crm-system",
      "capture",
      "Is there one system where every inquiry is recorded?",
      [
        { value: "yes", label: "Yes, one system of record", score: 4 },
        { value: "partial", label: "Mostly, with some gaps", score: 2 },
        {
          value: "no",
          label: "No — inbox, phone, notebook, spreadsheet",
          score: 0,
          flags: ["no-system-of-record"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "crm-website",
      "capture",
      "Do website inquiries create a record automatically?",
      coverage("web-lead-manual", "high"),
    ),
    q(
      "crm-assignment",
      "capture",
      "Is every new inquiry assigned to a specific person?",
      coverage("unassigned-leads", "high"),
    ),
    q(
      "crm-stages",
      "pipeline",
      "Do the pipeline stages match the way customers actually move through your process?",
      [
        {
          value: "yes",
          label: "Yes, and the team uses them consistently",
          score: 4,
        },
        {
          value: "partial",
          label: "Roughly, but people interpret them differently",
          score: 2,
        },
        {
          value: "no",
          label: "No, the pipeline is generic or unused",
          score: 0,
          flags: ["pipeline-mismatch"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
    q(
      "crm-nextstep",
      "pipeline",
      "Does every open opportunity have a scheduled next action?",
      coverage("no-next-action", "high"),
    ),
    q(
      "crm-followup",
      "accountability",
      "Is follow-up a defined cadence, or does it depend on memory?",
      [
        {
          value: "defined",
          label: "A defined cadence with reminders",
          score: 4,
        },
        { value: "habit", label: "A habit, but not enforced", score: 2 },
        {
          value: "memory",
          label: "Depends entirely on memory",
          score: 0,
          flags: ["followup-gap"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "crm-reporting",
      "accountability",
      "Can you report conversion rate by source without building a spreadsheet?",
      coverage("no-attribution", "medium"),
    ),
    q(
      "crm-owner",
      "accountability",
      "Who owns the CRM and its configuration?",
      OWNERSHIP,
    ),
  ],
  rules: [
    {
      id: "crm-record",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["no-system-of-record"] },
      priority: "immediate",
      reason:
        "Inquiries living in an inbox, a notebook and a spreadsheet cannot be followed up reliably or measured at all. Establishing one system of record is the first step.",
    },
    {
      id: "crm-assignment",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["unassigned-leads"] },
      priority: "immediate",
      reason:
        "An inquiry nobody owns is an inquiry nobody answers. Automatic assignment and notification is a small configuration change with immediate effect.",
    },
    {
      id: "crm-next",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["no-next-action"] },
      priority: "near-term",
      reason:
        "Opportunities without a scheduled next action are the ones that quietly go cold. Workflow rules make the next step a requirement rather than a good intention.",
    },
    {
      id: "crm-web",
      serviceId: "website-seo",
      when: { kind: "flags", flags: ["web-lead-manual"] },
      priority: "near-term",
      reason:
        "Website inquiries that have to be copied into the CRM by hand lose both time and attribution. Connecting the form to the record fixes both.",
    },
    {
      id: "crm-pipeline",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["pipeline-mismatch"] },
      priority: "planned",
      reason:
        "A pipeline that does not match the real sales process gets abandoned. Process work defines the stages before the software is reconfigured.",
    },
    {
      id: "crm-attribution",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["no-attribution"] },
      priority: "planned",
      reason:
        "Without source attribution you cannot tell which marketing produces customers. The review establishes what to track and where it should land.",
    },
    {
      id: "crm-overall",
      serviceId: "operations-consulting",
      when: { kind: "overallBelow", percent: 50 },
      priority: "near-term",
      reason:
        "Sales operations answers came back low across capture, pipeline and accountability. Process work sequences the fixes so the CRM reflects how the team actually sells.",
    },
  ],
});

export const technologyExpenseAssessment = definePractice({
  id: "technology-expense",
  name: "Technology Procurement & Expense Assessment",
  shortName: "Technology Expense",
  description:
    "Subscriptions, circuits, licenses and support contracts inventoried and grouped by owner, renewal date and business purpose.",
  sections: [
    section(
      "inventory",
      "A",
      "Inventory",
      "Whether the spend is even visible.",
    ),
    section("overlap", "B", "Overlap", "Where money is being spent twice."),
    section(
      "control",
      "C",
      "Control",
      "Who approves and how renewals are handled.",
    ),
  ],
  questions: [
    q(
      "te-inventory",
      "inventory",
      "Could you list every recurring technology subscription and what it costs?",
      MATURITY,
    ),
    q(
      "te-owner",
      "inventory",
      "Does every subscription have a named internal owner?",
      coverage("unowned-subscription", "medium"),
    ),
    q(
      "te-renewals",
      "inventory",
      "Are renewal dates tracked before they arrive?",
      [
        { value: "tracked", label: "Yes, with advance notice", score: 4 },
        { value: "some", label: "Some are", score: 2 },
        {
          value: "surprise",
          label: "Renewals arrive as surprises",
          score: 0,
          flags: ["renewal-surprise"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
    q("te-overlap", "overlap", "Do any tools do substantially the same job?", [
      { value: "no", label: "No, each has a distinct purpose", score: 4 },
      { value: "maybe", label: "Possibly a couple", score: 2 },
      {
        value: "yes",
        label: "Yes, several overlap",
        score: 0,
        flags: ["tool-overlap"],
        severity: "medium",
      },
      UNSURE,
    ]),
    q(
      "te-utilization",
      "overlap",
      "Do you know which licenses are actually being used?",
      coverage("unused-licenses", "medium"),
    ),
    q(
      "te-approval",
      "control",
      "Does anyone approve new software purchases before they are bought?",
      [
        { value: "yes", label: "Yes, a defined approval step", score: 4 },
        {
          value: "informal",
          label: "Informally, someone usually notices",
          score: 2,
        },
        {
          value: "no",
          label: "Anyone can buy what they need",
          score: 0,
          flags: ["no-purchase-control"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q("te-budget", "control", "Is there an annual technology budget?", BUDGET),
    q(
      "te-review",
      "control",
      "Is technology spend reviewed on a schedule?",
      REVIEW_RHYTHM,
    ),
  ],
  rules: [
    {
      id: "te-control",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["no-purchase-control"] },
      priority: "near-term",
      reason:
        "Without an approval step, subscriptions accumulate one card at a time and nobody can explain the total. The review establishes the inventory and the control that keeps it current.",
    },
    {
      id: "te-overlap",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["tool-overlap"] },
      priority: "near-term",
      reason:
        "Overlapping tools are the most common source of avoidable spend. Consolidating them usually pays for the review itself.",
    },
    {
      id: "te-unused",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["unused-licenses"] },
      priority: "near-term",
      reason:
        "Licenses paid for and not used are pure loss. Utilization review before renewal is the cheapest saving available.",
    },
    {
      id: "te-renewal",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["renewal-surprise"] },
      priority: "planned",
      reason:
        "Renewals that arrive as surprises cannot be negotiated. Ongoing advisory keeps the calendar and the vendor conversations on schedule.",
    },
    {
      id: "te-unowned",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["unowned-subscription"] },
      priority: "planned",
      reason:
        "A subscription with no owner has no one to cancel it. The stack assessment assigns ownership as part of the inventory.",
    },
    {
      id: "te-undocumented",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["undocumented"] },
      priority: "near-term",
      reason:
        "Spend that cannot be listed cannot be managed. The stack assessment produces the inventory the budget depends on.",
    },
  ],
});
