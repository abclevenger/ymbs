/**
 * Communications practices: UCaaS, CCaaS, strategic communications, digital marketing.
 */

import {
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

export const ucaasAssessment = definePractice({
  id: "ucaas",
  name: "Unified Communications Assessment",
  shortName: "Phone & UCaaS",
  description:
    "How calls are carried, whether the system fits how the team works, and what a move would actually require.",
  sections: [
    section(
      "platform",
      "A",
      "Platform",
      "What the phone system is and how it is delivered.",
    ),
    section(
      "fit",
      "B",
      "Fit",
      "Whether it supports how the team actually works.",
    ),
    section("readiness", "C", "Readiness", "What a change would require."),
  ],
  questions: [
    q(
      "uc-platform",
      "platform",
      "What kind of phone system is in place today?",
      [
        { value: "cloud", label: "A cloud phone system", score: 4 },
        {
          value: "hybrid",
          label: "A mix of on-site equipment and cloud",
          score: 2,
        },
        {
          value: "premise",
          label: "An on-site phone system",
          score: 1,
          flags: ["premise-phone-system"],
          severity: "medium",
        },
        {
          value: "mobile",
          label: "Mostly mobile phones",
          score: 1,
          flags: ["no-business-phone"],
          severity: "medium",
        },
        UNSURE,
      ],
    ),
    q(
      "uc-remote",
      "fit",
      "Can staff answer and transfer calls from wherever they work?",
      coverage("phone-remote-gap"),
    ),
    q(
      "uc-integration",
      "fit",
      "Is the phone system connected to the CRM so calls and texts are logged?",
      coverage("phone-crm-gap", "medium"),
    ),
    q(
      "uc-sms",
      "fit",
      "Do you send business text messages to customers?",
      [
        {
          value: "yes-registered",
          label: "Yes, and registration is handled",
          score: 4,
        },
        {
          value: "yes-unregistered",
          label: "Yes, but registration has not been addressed",
          score: 0,
          flags: ["a2p-unregistered"],
          severity: "critical",
        },
        { value: "no", label: "No", score: 3 },
        NOT_APPLICABLE,
        UNSURE,
      ],
      {
        help: "US carriers require business texting to be registered. Unregistered traffic gets filtered or blocked.",
      },
    ),
    q(
      "uc-reliability",
      "fit",
      "How reliable are calls and call quality today?",
      SATISFACTION,
    ),
    q(
      "uc-ports",
      "readiness",
      "Do you know how many handsets and phone numbers would need to move?",
      coverage("no-phone-inventory", "medium"),
    ),
    q(
      "uc-network",
      "readiness",
      "Is the network ready to carry voice reliably?",
      coverage("voice-network-gap"),
    ),
    q(
      "uc-contract",
      "readiness",
      "Do you know when the current phone contract ends?",
      coverage("phone-contract-unknown", "medium"),
    ),
    q("uc-owner", "readiness", "Who owns phone system decisions?", OWNERSHIP),
  ],
  rules: [
    {
      id: "uc-a2p",
      serviceId: "communications-advisory",
      when: { kind: "flags", flags: ["a2p-unregistered"] },
      priority: "immediate",
      reason:
        "Business texting that is not registered with the carriers gets filtered or blocked outright. Registration and messaging policy should be addressed before any campaign depends on it.",
    },
    {
      id: "uc-remote",
      serviceId: "communications-advisory",
      when: { kind: "flags", flags: ["phone-remote-gap"] },
      priority: "near-term",
      reason:
        "If staff cannot answer and transfer from where they work, customers get voicemail instead of a person. Communications advisory scopes the platform change against how the team actually operates.",
    },
    {
      id: "uc-premise",
      serviceId: "technology-optimization-review",
      when: { kind: "flags", flags: ["premise-phone-system"] },
      priority: "near-term",
      reason:
        "On-site phone systems carry maintenance and hardware refresh costs that cloud platforms replace with a subscription. A cost review compares the two honestly, including the hardware you would stop replacing.",
    },
    {
      id: "uc-crm-gap",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["phone-crm-gap"] },
      priority: "near-term",
      reason:
        "Calls and texts that are not logged leave no record of the conversation, so follow-up depends on memory. CRM and workflow work connects the phone system to the customer record.",
    },
    {
      id: "uc-network",
      serviceId: "system-health-assessment",
      when: { kind: "flags", flags: ["voice-network-gap"] },
      priority: "near-term",
      reason:
        "Voice quality problems are usually network problems. The health check establishes whether the connection can carry voice before a platform change is blamed for it.",
    },
    {
      id: "uc-no-inventory",
      serviceId: "technology-stack-assessment",
      when: { kind: "flags", flags: ["no-phone-inventory"] },
      priority: "planned",
      reason:
        "Not knowing how many handsets and numbers exist makes every phone quote a guess. The stack assessment produces the inventory a real comparison needs.",
    },
    {
      id: "uc-no-owner",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["no-owner"] },
      priority: "planned",
      reason:
        "Phone decisions without an owner tend to be made by whoever answers the vendor's call. The readiness review establishes who decides.",
    },
  ],
});

export const ccaasAssessment = definePractice({
  id: "ccaas",
  name: "Contact Center Assessment",
  shortName: "Contact Center",
  description:
    "How inquiries arrive, how quickly they are answered, and where customers fall out of the queue.",
  sections: [
    section(
      "volume",
      "A",
      "Demand",
      "What comes in and through which channels.",
    ),
    section("handling", "B", "Handling", "Routing, coverage and response."),
    section(
      "measurement",
      "C",
      "Measurement",
      "Whether any of it is measured.",
    ),
  ],
  questions: [
    q(
      "cc-channels",
      "volume",
      "Which channels do customers use to reach you?",
      [
        { value: "phone", label: "Phone only", score: 2 },
        { value: "multi", label: "Phone plus email or text", score: 3 },
        {
          value: "omni",
          label: "Phone, email, text and chat in one place",
          score: 4,
        },
        UNSURE,
      ],
    ),
    q("cc-volume", "volume", "Roughly how many inquiries arrive in a week?", [
      { value: "low", label: "Under 25", score: 4 },
      { value: "mid", label: "25 to 100", score: 3 },
      { value: "high", label: "Over 100", score: 2 },
      UNSURE,
    ]),
    q(
      "cc-missed",
      "handling",
      "What happens to calls or messages that arrive when no one is available?",
      [
        { value: "covered", label: "Someone covers them", score: 4 },
        { value: "voicemail", label: "They go to voicemail", score: 2 },
        {
          value: "lost",
          label: "They are missed entirely",
          score: 0,
          flags: ["missed-inquiries"],
          severity: "critical",
        },
        UNSURE,
      ],
    ),
    q(
      "cc-routing",
      "handling",
      "Are inquiries routed to the right person automatically?",
      coverage("no-routing", "medium"),
    ),
    q(
      "cc-response",
      "handling",
      "How quickly does a new inquiry typically get a first response?",
      [
        { value: "fast", label: "Within an hour", score: 4 },
        { value: "day", label: "Same business day", score: 3 },
        {
          value: "slow",
          label: "A day or more",
          score: 0,
          flags: ["slow-response"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "cc-afterhours",
      "handling",
      "Do you need coverage outside business hours?",
      [
        { value: "covered", label: "Yes, and it is covered", score: 4 },
        {
          value: "needed",
          label: "Yes, but it is not covered",
          score: 0,
          flags: ["after-hours-gap"],
          severity: "high",
        },
        { value: "no", label: "No", score: 3 },
        NOT_APPLICABLE,
        UNSURE,
      ],
    ),
    q(
      "cc-metrics",
      "measurement",
      "Do you measure response time and missed inquiries?",
      coverage("no-contact-metrics", "medium"),
    ),
    q(
      "cc-followup",
      "measurement",
      "Is follow-up scheduled, or does it depend on someone remembering?",
      [
        { value: "scheduled", label: "Scheduled in a system", score: 4 },
        {
          value: "manual",
          label: "Depends on someone remembering",
          score: 0,
          flags: ["manual-followup"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "cc-review",
      "measurement",
      "Is contact handling reviewed on a schedule?",
      REVIEW_RHYTHM,
    ),
  ],
  rules: [
    {
      id: "cc-missed",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["missed-inquiries"] },
      priority: "immediate",
      reason:
        "Inquiries that arrive when no one is available and are never recovered are paid for in marketing and lost at the phone. Workflow automation captures and routes them instead.",
    },
    {
      id: "cc-slow",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["slow-response"] },
      priority: "immediate",
      reason:
        "A day or more to first response loses the inquiries that went to a competitor who answered first. Automated acknowledgement and assignment close that gap.",
    },
    {
      id: "cc-after-hours",
      serviceId: "communications-advisory",
      when: { kind: "flags", flags: ["after-hours-gap"] },
      priority: "near-term",
      reason:
        "After-hours coverage is a staffing and platform decision. Communications advisory scopes whether that is an answering service, routing change or AI-assisted intake.",
    },
    {
      id: "cc-manual-followup",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["manual-followup"] },
      priority: "near-term",
      reason:
        "Follow-up that depends on memory is the most common reason a warm lead goes cold. Scheduled sequences in the CRM remove the dependency.",
    },
    {
      id: "cc-no-metrics",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-contact-metrics"] },
      priority: "planned",
      reason:
        "Without response-time and missed-inquiry numbers, contact handling cannot be improved or defended. Ongoing advisory establishes the reporting.",
    },
    {
      id: "cc-no-routing",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["no-routing"] },
      priority: "near-term",
      reason:
        "Manual routing adds delay and drops inquiries whenever the usual person is out. Assignment rules in the CRM route by topic and availability.",
    },
    {
      id: "cc-reactive",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["reactive-only"] },
      priority: "planned",
      reason:
        "Reviewing contact handling only when something breaks means the process is never designed. Operations consulting builds the review into the operating rhythm.",
    },
  ],
});

export const communicationsAssessment = definePractice({
  id: "communications",
  name: "Communications & Reputation Readiness",
  shortName: "Communications",
  description:
    "Whether the organization can say what it does consistently, and whether it is prepared for the moments that matter.",
  sections: [
    section(
      "message",
      "A",
      "Message",
      "Consistency and clarity of what you say.",
    ),
    section("channels", "B", "Channels", "Where it is said and who owns it."),
    section(
      "readiness",
      "C",
      "Readiness",
      "Preparation for difficult moments.",
    ),
  ],
  questions: [
    q(
      "cm-consistency",
      "message",
      "If five people on your team described the business, would they say the same thing?",
      [
        { value: "yes", label: "Yes, consistently", score: 4 },
        { value: "mostly", label: "Mostly", score: 2 },
        {
          value: "no",
          label: "No, it varies widely",
          score: 0,
          flags: ["message-inconsistent"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "cm-written",
      "message",
      "Is there a written messaging framework or brand voice guide?",
      coverage("no-messaging-framework"),
    ),
    q(
      "cm-audience",
      "message",
      "Are the primary audiences and what each needs to hear documented?",
      coverage("no-audience-map", "medium"),
    ),
    q("cm-owner", "channels", "Who owns external communications?", OWNERSHIP),
    q(
      "cm-channels",
      "channels",
      "Are the channels you use reviewed, or do accounts accumulate?",
      REVIEW_RHYTHM,
    ),
    q(
      "cm-website",
      "channels",
      "Does the website clearly explain what you do and who you serve?",
      SATISFACTION,
    ),
    q(
      "cm-crisis",
      "readiness",
      "Is there a plan for responding to a public or reputational issue?",
      coverage("no-crisis-plan"),
    ),
    q(
      "cm-spokesperson",
      "readiness",
      "Is it clear who speaks publicly if something goes wrong?",
      coverage("no-spokesperson", "medium"),
    ),
    q(
      "cm-internal",
      "readiness",
      "Do staff hear important news from leadership before they hear it elsewhere?",
      coverage("internal-comms-gap", "medium"),
    ),
  ],
  rules: [
    {
      id: "cm-inconsistent",
      serviceId: "strategic-messaging",
      when: { kind: "flags", flags: ["message-inconsistent"] },
      priority: "immediate",
      reason:
        "When the team describes the business differently, every proposal, page and conversation carries a different promise. A messaging engagement settles what is actually being said.",
    },
    {
      id: "cm-no-framework",
      serviceId: "strategic-messaging",
      when: { kind: "flags", flags: ["no-messaging-framework"] },
      priority: "near-term",
      reason:
        "Without a written framework, consistency depends on whoever is writing that day. A framework gives the team something to work from.",
    },
    {
      id: "cm-no-crisis",
      serviceId: "communications-advisory",
      when: { kind: "flags", flags: ["no-crisis-plan"] },
      priority: "near-term",
      reason:
        "A reputational issue handled without a plan is handled in public, in real time. Communications advisory prepares the response structure before it is needed.",
    },
    {
      id: "cm-no-spokesperson",
      serviceId: "communications-advisory",
      when: { kind: "flags", flags: ["no-spokesperson"] },
      priority: "near-term",
      reason:
        "If it is unclear who speaks, the first person to answer becomes the voice of the organization. Naming and preparing that role is part of readiness.",
    },
    {
      id: "cm-internal-gap",
      serviceId: "operations-consulting",
      when: { kind: "flags", flags: ["internal-comms-gap"] },
      priority: "planned",
      reason:
        "Staff learning important news from outside sources signals a broken internal channel. Operations consulting addresses the operating rhythm that keeps people informed.",
    },
    {
      id: "cm-no-audience",
      serviceId: "strategic-messaging",
      when: { kind: "flags", flags: ["no-audience-map"] },
      priority: "planned",
      reason:
        "Messaging aimed at everyone reaches no one. Documenting audiences and their priorities is the first step of the framework.",
    },
    {
      id: "cm-no-owner",
      serviceId: "fractional-executive-readiness-review",
      when: { kind: "flags", flags: ["no-owner"] },
      priority: "near-term",
      reason:
        "Communications without an owner happens by default rather than by design. The readiness review establishes which decisions need a named owner.",
    },
  ],
});

export const digitalMarketingAssessment = definePractice({
  id: "digital-marketing",
  name: "Website & Digital Marketing Assessment",
  shortName: "Digital Marketing",
  description:
    "Whether the website earns visibility, converts the visitors it gets, and is measured at all.",
  sections: [
    section("visibility", "A", "Visibility", "Whether people find you."),
    section(
      "conversion",
      "B",
      "Conversion",
      "Whether visitors become inquiries.",
    ),
    section("measurement", "C", "Measurement", "Whether any of it is tracked."),
  ],
  questions: [
    q(
      "dm-search",
      "visibility",
      "Does the website appear in search results for the services you sell?",
      [
        { value: "yes", label: "Yes, for the main services", score: 4 },
        { value: "some", label: "For some", score: 2 },
        {
          value: "no",
          label: "Rarely or never",
          score: 0,
          flags: ["no-search-visibility"],
          severity: "high",
        },
        UNSURE,
      ],
    ),
    q(
      "dm-profile",
      "visibility",
      "Is the Google Business Profile claimed and kept current?",
      coverage("gbp-gap"),
    ),
    q(
      "dm-technical",
      "visibility",
      "Has the site had a technical SEO review in the last year?",
      coverage("no-seo-review", "medium"),
    ),
    q(
      "dm-mobile",
      "conversion",
      "Does the site work well on a phone?",
      SATISFACTION,
    ),
    q(
      "dm-cta",
      "conversion",
      "Is it obvious on every page what a visitor should do next?",
      coverage("unclear-cta", "medium"),
    ),
    q(
      "dm-speed",
      "conversion",
      "Does the site load quickly on a mobile connection?",
      coverage("slow-site", "medium"),
    ),
    q(
      "dm-tracking",
      "measurement",
      "Do you know how many inquiries the website produces each month?",
      coverage("no-site-tracking"),
    ),
    q(
      "dm-forms",
      "measurement",
      "Do website inquiries reach the CRM automatically?",
      coverage("forms-not-connected", "medium"),
    ),
    q(
      "dm-content",
      "measurement",
      "Is content published on any kind of schedule?",
      REVIEW_RHYTHM,
    ),
  ],
  rules: [
    {
      id: "dm-no-visibility",
      serviceId: "seo-services",
      when: { kind: "flags", flags: ["no-search-visibility"] },
      priority: "near-term",
      reason:
        "A site that does not appear for the services you sell depends entirely on paid traffic and referrals. An SEO engagement establishes what is blocking visibility.",
    },
    {
      id: "dm-gbp",
      serviceId: "seo-services",
      when: { kind: "flags", flags: ["gbp-gap"] },
      priority: "immediate",
      reason:
        "An unclaimed or stale business profile is the cheapest visibility loss to fix and often the largest for local search.",
    },
    {
      id: "dm-forms",
      serviceId: "crm-workflow",
      when: { kind: "flags", flags: ["forms-not-connected"] },
      priority: "immediate",
      reason:
        "Website inquiries that do not reach the CRM are only recovered if someone checks email. Connecting the form to the record is a small change with direct revenue impact.",
    },
    {
      id: "dm-no-tracking",
      serviceId: "technology-advisory-retainer",
      when: { kind: "flags", flags: ["no-site-tracking"] },
      priority: "near-term",
      reason:
        "Without inquiry counts you cannot tell whether marketing is working or which channel produced the customer. Ongoing advisory establishes the measurement.",
    },
    {
      id: "dm-slow",
      serviceId: "website-transformation",
      when: { kind: "flags", flags: ["slow-site"] },
      priority: "near-term",
      reason:
        "Slow mobile pages lose visitors before they read anything. Website transformation addresses performance alongside structure and content.",
    },
    {
      id: "dm-unclear-cta",
      serviceId: "website-transformation",
      when: { kind: "flags", flags: ["unclear-cta"] },
      priority: "near-term",
      reason:
        "Visitors who cannot tell what to do next leave. Page structure and calls to action are part of the same rebuild as performance.",
    },
    {
      id: "dm-no-seo-review",
      serviceId: "seo-assessment",
      when: { kind: "flags", flags: ["no-seo-review"] },
      priority: "planned",
      reason:
        "Technical issues accumulate quietly — indexing problems, duplicate pages, missing metadata. A structured review finds them before they cost rankings.",
    },
    {
      id: "dm-reactive",
      serviceId: "seo-services",
      when: { kind: "flags", flags: ["reactive-only"] },
      priority: "planned",
      reason:
        "Content published only when someone has time rarely compounds. An ongoing engagement keeps publishing and measurement on a schedule.",
    },
  ],
});
