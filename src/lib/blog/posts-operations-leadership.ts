import type { BlogPost } from "./types";

const IMG_OPS =
  "https://vibe.filesafe.space/1776094666446468637/assets/9e62cb67-f030-4a9e-b3c8-b3bfe11bf25c.png";
const IMG_COMMS =
  "https://vibe.filesafe.space/1776094666446468637/assets/e9dbebb0-ee5d-4a95-b3c1-102fbb07cb95.png";
const IMG_LEAD =
  "https://vibe.filesafe.space/1776094666446468637/assets/103d839d-f0ae-4985-9489-bf75e00fef32.png";
const IMG_NONPROFIT =
  "https://vibe.filesafe.space/1776094666446468637/assets/16858365-9615-470a-a5a3-252618cb9283.png";

/**
 * Operations, communications, leadership and nonprofit articles. Part of the
 * December 2026 authority expansion.
 */
export const operationsAndLeadershipPosts: BlogPost[] = [
  {
    slug: "fractional-coo-vs-full-time-coo",
    title: "Fractional COO vs. Full-Time COO: How to Choose",
    seoTitle: "Fractional COO vs. Full-Time COO | YMBS",
    metaDescription:
      "A decision framework for choosing between fractional and full-time operational leadership, based on complexity, budget, and implementation capacity.",
    category: "Operations & Governance",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "The question is not which title is cheaper. It is how much operational leadership your organization can actually absorb right now.",
    image: IMG_OPS,
    imageAlt:
      "Executive reviewing operational workflow diagrams on a navy desk",
    keyTakeaways: [
      "Fractional leadership fits organizations that need senior judgment, not full-time presence.",
      "Full-time fits organizations with continuous, high-volume operational decision load.",
      "The deciding factor is usually implementation capacity, not budget alone.",
    ],
    content: [
      "Both models provide operational leadership. They differ in how much of that leadership is available and who executes the work.",
      "## Choose fractional when",
      "- The problems are structural: unclear ownership, undocumented processes, inconsistent execution.",
      "- You need senior judgment for a defined period, not daily management of a large team.",
      "- Your existing managers can implement with clear direction and accountability.",
      "- Hiring a full-time executive would consume budget you would rather spend on the work itself.",
      "## Choose full-time when",
      "- Operational decisions arrive continuously and cannot wait for a weekly session.",
      "- You are managing a large staff where daily presence is part of the job.",
      "- The role includes people management at a scale that requires constant availability.",
      "## The question that settles most debates",
      "Who will actually do the work?",
      "A fractional engagement assumes your team implements. If nobody internally can own the follow-through, the recommendations will be accurate and unused.",
      "A full-time hire assumes you can attract, afford, and retain the right executive — and that the workload justifies the role.",
      "## A middle path worth considering",
      "Some organizations start fractional to stabilize operations, document the system, and clarify the role. That work often makes a later full-time hire more effective, because the job description is based on evidence instead of assumption.",
    ],
    faq: [
      {
        q: "Is a fractional COO a consultant?",
        a: "Not exactly. A consultant typically advises and leaves. A fractional COO carries ongoing operational accountability for a defined scope, including implementation oversight.",
      },
      {
        q: "How much time does a fractional COO spend with a client?",
        a: "It varies with scope. Engagements are structured around the work — some need a few days a month, others need weekly involvement during a transition.",
      },
    ],
    cta: {
      label: "Explore Fractional COO Services",
      link: "/fractional-coo",
    },
    relatedSlugs: ["fractional-coo-cost-and-scope", "when-to-hire-a-fractional-coo"],
  },
  {
    slug: "creating-sops-employees-actually-use",
    title: "Creating SOPs Employees Actually Use",
    seoTitle: "Creating SOPs Employees Actually Use | YMBS",
    metaDescription:
      "Most standard operating procedures fail because they document everything. Here is how to write procedures people follow.",
    category: "Operations & Governance",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "A procedure nobody reads is documentation theater. Write fewer, shorter, owned procedures that match the work.",
    image: IMG_OPS,
    imageAlt:
      "Process documentation and workflow steps laid out on a desk",
    keyTakeaways: [
      "Document the twenty percent of steps that cause the most errors, not every keystroke.",
      "Every procedure needs a named owner and a review date.",
      "Write procedures with the person who does the work, not about them.",
    ],
    content: [
      "The failure mode is predictable: someone is asked to document processes, produces a forty-page manual, and it is never opened again.",
      "## Start with the failure points",
      "Ask your team where things go wrong. The answers point to the procedures worth writing: the handoff that gets dropped, the approval that gets skipped, the client onboarding that varies by who runs it.",
      "## Write at the level of decisions",
      "A useful procedure explains what to decide and when, not which button to click. Software changes; judgment does not.",
      "Include: the trigger, the owner, the steps that require judgment, the escalation path, and what done looks like.",
      "## Keep it short",
      "One page per procedure is a good target. If it needs more, it is probably two procedures.",
      "## Assign ownership",
      "Every procedure needs a name next to it and a review date. Unowned documentation decays silently.",
      "## Test it with someone new",
      "Give the procedure to a person who has never done the task and watch where they get stuck. Those gaps are the real content.",
      "## Store it where the work happens",
      "A procedure buried in a shared drive is a procedure that does not exist. Put it in the system your team already opens.",
    ],
    faq: [
      {
        q: "How many SOPs does a small business need?",
        a: "Start with the five to ten processes that cause the most rework or inconsistency. A short, used library beats a complete, ignored one.",
      },
      {
        q: "Should SOPs be written or recorded?",
        a: "Either, as long as it is findable and current. Short screen recordings work well for software tasks; written steps work better for decisions and approvals.",
      },
    ],
    cta: {
      label: "Explore Operations Services",
      link: "/operations",
    },
    relatedSlugs: ["how-to-identify-operational-bottlenecks", "business-growth-readiness-checklist"],
  },
  {
    slug: "why-strategic-plans-fail",
    title: "Why Strategic Plans Fail (And What to Do Instead)",
    seoTitle: "Why Strategic Plans Fail | YMBS",
    metaDescription:
      "Strategic plans fail for ordinary reasons: no owner, no cadence, and no connection to daily work. Here is a plan format that survives contact with reality.",
    category: "Leadership & Organizational Strategy",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Most plans do not fail at the thinking stage. They fail at the follow-through stage, because nobody owns the follow-through.",
    image: IMG_LEAD,
    imageAlt:
      "Leadership team reviewing a strategic roadmap on a navy table",
    keyTakeaways: [
      "A plan without a named owner per priority is a wish list.",
      "Three priorities with a review cadence outperform twelve priorities with none.",
      "Every priority needs a measurable signal of progress, not just an activity.",
    ],
    content: [
      "Strategic plans rarely fail because the strategy was wrong. They fail because the plan never became anyone's job.",
      "## Failure pattern one: too many priorities",
      "When everything is a priority, capacity decides the outcome. Limit the plan to three to five priorities for the year, and say explicitly what you are not doing.",
      "## Failure pattern two: no owner",
      "Each priority needs one named person accountable for progress. A committee is not an owner.",
      "## Failure pattern three: no cadence",
      "A plan reviewed once a year is a document, not a practice. Set a monthly review of progress and a quarterly review of direction.",
      "## Failure pattern four: activity instead of outcome",
      "“Launch the new CRM” is an activity. “Reduce lead response time to under one hour” is an outcome. Outcomes survive changes in method.",
      "## A format that holds up",
      "- Priority: one sentence",
      "- Owner: one name",
      "- Outcome: the measurable change",
      "- First three actions: what happens in the next 30 days",
      "- Blockers: what would stop this, and who removes it",
      "- Review date: when progress is examined",
      "That structure fits on one page per priority and can be reviewed in twenty minutes.",
    ],
    faq: [
      {
        q: "How long should a strategic plan cover?",
        a: "Twelve months is usually right for a small organization. Longer horizons are useful for direction, but the operational plan should be short enough to stay relevant.",
      },
      {
        q: "Who should facilitate strategic planning?",
        a: "Someone who can challenge assumptions without owning the outcome. Internal leaders often cannot do that because they are part of the plan.",
      },
    ],
    cta: {
      label: "Explore Leadership Services",
      link: "/leadership",
    },
    relatedSlugs: ["building-leadership-accountability-systems", "fractional-executive-leadership-vs-full-time-hiring"],
  },
  {
    slug: "what-does-a-fractional-cco-do",
    title: "What Does a Fractional Chief Communications Officer Do?",
    seoTitle: "What a Fractional CCO Does | YMBS",
    metaDescription:
      "A fractional communications executive aligns messaging, stakeholder communication and reputation without a full-time hire. Here is the actual scope.",
    category: "Communications & Reputation",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Communications fails quietly: different teams, different versions of the same story. A fractional CCO fixes the alignment, not just the copy.",
    image: IMG_COMMS,
    imageAlt:
      "Messaging framework and stakeholder map on a navy desk with gold accents",
    keyTakeaways: [
      "The work is alignment first, production second.",
      "A fractional CCO owns message consistency across sales, service, and leadership.",
      "Reputation and crisis readiness are part of the scope, not a separate product.",
    ],
    content: [
      "Most organizations do not have a communications problem. They have several communications departments that do not talk to each other.",
      "## The core scope",
      "- Positioning: what the organization does, for whom, and why it matters",
      "- Message architecture: the core message and the supporting proof",
      "- Channel consistency: website, proposals, presentations, and internal updates saying the same thing",
      "- Stakeholder communication: staff, board, clients, community, and media",
      "- Reputation stewardship: how the organization responds when something goes wrong",
      "## What the role is not",
      "It is not a content production service. A fractional CCO may write, but the value is in deciding what should be said and ensuring it is said the same way everywhere.",
      "## How engagements usually start",
      "A messaging foundation: interviews with leadership and frontline staff, a documented message architecture, and a short guide the team can actually use.",
      "From there, the work often moves to a specific initiative — a launch, a transition, a difficult announcement, or a reputation issue.",
      "## When it makes sense",
      "If your organization has grown past the point where one person can hold the message in their head, a fractional communications executive restores consistency without adding a permanent senior salary.",
    ],
    faq: [
      {
        q: "How is a fractional CCO different from a PR agency?",
        a: "An agency typically executes campaigns. A fractional CCO owns internal alignment and message architecture, then may direct agencies or vendors against that foundation.",
      },
      {
        q: "Does a fractional CCO handle crisis response?",
        a: "Crisis planning and preparation are commonly in scope. Immediate emergency response availability is a separate arrangement and should be agreed in advance.",
      },
    ],
    cta: {
      label: "Talk About Your Messaging",
      link: "/contact?service=strategic-messaging",
    },
    relatedSlugs: [
      "strategic-messaging-framework-for-small-business",
      "why-your-business-messaging-isnt-working",
    ],
  },
  {
    slug: "nonprofit-technology-modernization",
    title: "Nonprofit Technology Modernization Without the Overwhelm",
    seoTitle: "Nonprofit Technology Modernization | YMBS",
    metaDescription:
      "A practical path for nonprofits modernizing systems on a limited budget: inventory, prioritize, and fix the handoffs that cost the most staff time.",
    category: "Nonprofit Management",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Nonprofits rarely have a technology budget problem alone. They have a duplication problem, an ownership problem, and a data problem.",
    image: IMG_NONPROFIT,
    imageAlt:
      "Nonprofit team collaborating around a systems map on a navy table",
    keyTakeaways: [
      "Start with what you have. Most nonprofits are paying for overlapping tools.",
      "Data ownership matters more than tool selection — export capability is non-negotiable.",
      "Fix the donor and volunteer handoffs first; they cost the most staff time.",
    ],
    content: [
      "Modernization sounds expensive. In practice, the first phase is usually subtraction.",
      "## Phase one: inventory and consolidate",
      "List every system, its cost, its owner, and what data lives inside it. Nonprofits commonly find two donation platforms, three file storage services, and a volunteer system nobody maintains.",
      "Consolidate before you buy. Every additional tool is another login, another renewal, and another place data can go stale.",
      "## Phase two: fix the handoffs",
      "Trace a donor from first gift to acknowledgment, and a volunteer from application to shift. Note every manual copy between systems.",
      "These handoffs are where staff hours disappear and where relationships get dropped.",
      "## Phase three: protect the data",
      "Confirm you can export your donor and constituent data at any time. If a platform will not let you leave with your data, that is a strategic risk regardless of price.",
      "## Phase four: modernize selectively",
      "Replace only what is genuinely blocking the mission. A working system with a bad process usually needs the process fixed, not a new platform.",
      "## Budget reality",
      "Grant funding often covers program work but not infrastructure. Building a simple technology line item into grant requests — hosting, systems, and support — prevents the deferred-maintenance cycle that eventually consumes staff capacity.",
    ],
    faq: [
      {
        q: "What should a nonprofit fix first?",
        a: "The donor acknowledgment and volunteer onboarding handoffs. They affect revenue and retention directly and usually involve the most manual work.",
      },
      {
        q: "Do nonprofits need a CRM or a donor database?",
        a: "Many need both functions, and modern platforms can cover them together. The decision should follow your actual relationship types, not a vendor category.",
      },
    ],
    cta: {
      label: "Explore Nonprofit Services",
      link: "/nonprofit-consulting",
    },
    relatedSlugs: ["crm-selection-for-nonprofits", "nonprofit-board-governance-essentials"],
  },
];
