import type { BlogPost } from "./types";

const IMG_WEBSITE =
  "https://vibe.filesafe.space/1776094666446468637/assets/99d1d926-f5ac-46f7-9744-3aa9ef577449.png";
const IMG_TECH =
  "https://vibe.filesafe.space/1776094666446468637/assets/95398d5b-0d4b-4e4d-acdf-e2effe3e06c1.png";

/**
 * Website, SEO and business technology articles. Part of the December 2026
 * authority expansion — see docs/website-transformation/CONTENT-LIBRARY-AUDIT.md.
 */
export const websiteAndTechPosts: BlogPost[] = [
  {
    slug: "why-your-website-isnt-generating-leads",
    title: "Why Your Website Isn't Generating Leads",
    seoTitle: "Why Your Website Isn't Generating Leads | YMBS",
    metaDescription:
      "Most websites don't fail because of design. They fail because nobody owns the follow-up. Here is how to diagnose a website that gets traffic but no inquiries.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Traffic without inquiries is a systems problem, not a design problem. Here is a practical way to find where your website loses people.",
    image: IMG_WEBSITE,
    imageAlt:
      "Dark navy desk with a laptop showing a website wireframe and an analytics chart, gold accent lighting",
    keyTakeaways: [
      "A website that gets visitors but no inquiries usually has a clarity problem, a trust problem, or a follow-up problem.",
      "Check the three points where visitors decide: the first screen, the proof, and the next step.",
      "A form submission that never reaches a person is an operations failure, not a marketing one.",
    ],
    content: [
      "If your website gets visitors but the phone does not ring, the problem is rarely the color palette. It is usually one of three things: visitors cannot tell what you do, they do not believe you can do it, or they cannot figure out what to do next.",
      "## 1. The first screen does not answer the visitor's question",
      "A visitor arrives with one question: can this company solve my problem? If the top of your homepage is a slogan, a stock photo, and a list of values, they have to work to find the answer.",
      "Replace the slogan with a plain sentence that names who you help, what you fix, and what changes as a result. Then add one specific next step.",
      "- Who you help: small businesses, nonprofits, law firms",
      "- What you fix: fragmented systems, manual processes, unclear messaging",
      "- What changes: fewer handoffs, faster follow-up, decisions that stick",
      "## 2. There is no proof a real person can evaluate",
      "Buyers do not need a testimonial wall. They need something concrete: a named service, a described deliverable, a real credential, or a documented project.",
      "If you cannot publish client outcomes yet, publish the work itself. A sample roadmap, an assessment framework, or a documented process tells a buyer more than a vague claim about excellence.",
      "## 3. The next step is buried or ambiguous",
      "Every page should end with one obvious action. When a page offers six equally weighted buttons, visitors choose none of them.",
      "Pick a primary action for each page and make the rest secondary. If the primary action is a conversation, say what happens in that conversation and how long it takes.",
      "## 4. Inquiries arrive and then disappear",
      "This is the most expensive failure and the least visible. A form submits, an email lands in a shared inbox, and nobody owns the reply.",
      "Test your own form monthly. Submit a real inquiry, then confirm it created a contact record, notified the right person, and triggered a follow-up task. If any of those steps depends on someone remembering, it will eventually fail.",
      "## A short diagnostic you can run this week",
      "1. Ask three people outside your company what you do, using only your homepage.",
      "2. Submit your own contact form and time how long the reply takes.",
      "3. List every page that has a call to action and confirm each one has a single primary action.",
      "4. Check whether your website and your customer system actually talk to each other.",
      "If two or more of those checks fail, the website is not the whole problem — the operating system behind it is.",
    ],
    faq: [
      {
        q: "Does a website redesign fix low lead volume?",
        a: "Only if the redesign addresses clarity, proof, and follow-up. A new design on top of an unclear offer and an unowned inbox will produce the same result with better typography.",
      },
      {
        q: "How many calls to action should a service page have?",
        a: "One primary action per page, plus at most one secondary link. Competing primary buttons reduce conversion because visitors have to decide instead of act.",
      },
    ],
    cta: {
      label: "Explore Website Development & SEO",
      link: "/services/technology/website-seo",
    },
    relatedSlugs: [
      "small-business-website-rebuild-checklist",
      "why-your-website-and-crm-should-work-together",
    ],
  },
  {
    slug: "how-much-does-a-small-business-website-cost",
    title: "How Much Does a Small Business Website Cost?",
    seoTitle: "What a Small Business Website Costs | YMBS",
    metaDescription:
      "What actually drives small business website pricing, what belongs in the scope, and the questions that separate a real estimate from a guess.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Website pricing varies because scope varies. Here are the cost drivers that matter and the questions to ask before you sign anything.",
    image: IMG_WEBSITE,
    imageAlt:
      "Website planning documents and analytics on a navy desk with warm gold light",
    keyTakeaways: [
      "Website cost is driven by page count, content readiness, integrations, and migration risk — not by the design tool.",
      "The most common hidden cost is content: who writes it, and who approves it.",
      "Ask for scope, exclusions, and post-launch support in writing before comparing quotes.",
    ],
    content: [
      "Two quotes for a small business website can differ by a factor of five and both be honest. The difference is scope, and scope is usually described badly.",
      "## The five cost drivers",
      "- Page count and template variety: ten pages on three templates is a different project from forty pages on twelve.",
      "- Content readiness: if copy and photography already exist, you are buying assembly. If not, you are buying strategy, writing, and editing.",
      "- Integrations: a contact form is simple. A form that creates a customer record, assigns an owner, and triggers a follow-up sequence is a systems project.",
      "- Migration risk: moving an existing site means preserving URLs, redirects, and search visibility. That work is invisible when it is done well.",
      "- Compliance and accessibility: regulated industries and public-facing organizations often need documented accessibility and disclosure handling.",
      "## What usually is not in the quote",
      "Ask specifically about hosting, domain management, ongoing maintenance, content updates after launch, and who owns the accounts when the project ends.",
      "Ownership matters more than price. If your website, domain, and analytics live inside a vendor's account, you are renting your own storefront.",
      "## Questions that produce a real estimate",
      "1. How many unique page templates are included?",
      "2. Who writes the copy, and how many revision rounds are included?",
      "3. Which systems will the site connect to, and who tests those connections?",
      "4. What happens to existing URLs and search rankings?",
      "5. What is included in the first 90 days after launch?",
      "## A note on cheap websites",
      "A low-cost site is not automatically a bad decision. For a business that needs a credible presence and nothing more, a simple build is appropriate.",
      "The mistake is buying a simple build while expecting a lead-generation system. Those are different projects with different budgets.",
    ],
    faq: [
      {
        q: "Should I pay for a website before I know my messaging?",
        a: "No. If your team describes the business differently in every meeting, the website will publish that confusion. Settle the message first, then build.",
      },
      {
        q: "What is the biggest hidden website cost?",
        a: "Content. Copywriting, photography, and internal approval cycles routinely consume more budget than the build itself when they are not scoped up front.",
      },
    ],
    cta: {
      label: "Explore Website Development & SEO",
      link: "/services/technology/website-seo",
    },
    relatedSlugs: [
      "small-business-website-rebuild-checklist",
      "why-your-website-isnt-generating-leads",
    ],
  },
  {
    slug: "seo-vs-google-ads-small-business",
    title: "SEO vs. Paid Search: Which Should Your Business Invest In First?",
    seoTitle: "SEO vs. Paid Search for Small Business | YMBS",
    metaDescription:
      "A practical way to decide between search engine optimization and paid ads based on urgency, budget, and how buyers actually search.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "SEO compounds and ads are immediate. The right first investment depends on urgency, margin, and whether your site can convert at all.",
    image: IMG_WEBSITE,
    imageAlt:
      "Analytics dashboard and search planning notes on a dark navy desk",
    keyTakeaways: [
      "Paid search buys immediate visibility; SEO builds durable visibility. They solve different problems.",
      "Never send paid traffic to a page that cannot convert — you are paying to reveal a leak.",
      "Most small businesses should fix conversion and tracking before scaling either channel.",
    ],
    content: [
      "The honest answer is that this is not a channel question. It is a sequencing question.",
      "## Choose paid search first when",
      "- You need inquiries within weeks, not quarters.",
      "- Your average client value is high enough to absorb a real cost per lead.",
      "- You already have a page that converts visitors into conversations.",
      "- Your keywords are commercially obvious and your market is not saturated with better-funded competitors.",
      "## Choose SEO first when",
      "- Your buyers research before they contact anyone.",
      "- You can publish genuinely useful content consistently for six to twelve months.",
      "- Your competitors rank on informational topics you can answer better.",
      "- You want a channel whose cost declines as it matures instead of one that stops when spending stops.",
      "## The step almost everyone skips",
      "Before spending on either channel, confirm three things: your pages load quickly, your offer is clear, and your form actually reaches a person.",
      "Paid traffic sent to a weak page is the fastest way to learn that your conversion problem is not traffic.",
      "## A defensible sequence",
      "1. Fix the offer and the primary call to action on your highest-intent pages.",
      "2. Install conversion tracking that records inquiries, not just visits.",
      "3. Run a small paid campaign to learn which messages produce conversations.",
      "4. Use those findings to prioritize SEO topics that match real buyer language.",
      "5. Reinvest in the pages that already convert.",
      "That sequence costs less than running both channels badly at the same time.",
    ],
    faq: [
      {
        q: "Can SEO and paid search run together?",
        a: "Yes, and they usually should once the basics work. Ads reveal which terms convert; SEO makes the durable version of those terms cheaper over time.",
      },
      {
        q: "How long does SEO take?",
        a: "Meaningful movement usually takes months, not weeks, and depends on competition, site health, and how consistently you publish. Anyone promising a fixed timeline is guessing.",
      },
    ],
    cta: {
      label: "Explore Website Development & SEO",
      link: "/services/technology/website-seo",
    },
    relatedSlugs: [
      "local-seo-guide-small-businesses",
      "why-your-website-isnt-generating-leads",
    ],
  },
  {
    slug: "getting-recommended-by-ai-search-engines",
    title: "How to Get Your Business Recommended by AI Search Engines",
    seoTitle: "Getting Recommended by AI Search | YMBS",
    metaDescription:
      "AI assistants cite clear, structured, verifiable sources. Here is how to make your business easier to understand and quote.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "AI assistants do not reward tricks. They reward pages that state clearly who you are, what you do, and where the claim comes from.",
    image: IMG_TECH,
    imageAlt:
      "Abstract connected nodes representing AI search citations over a navy background",
    keyTakeaways: [
      "AI answers are assembled from pages that are crawlable, specific, and internally consistent.",
      "Direct answers near the top of a section are easier to quote than long narrative introductions.",
      "Consistent business details across your site and profiles reduce the chance of being described incorrectly.",
    ],
    content: [
      "There is no reliable shortcut to being cited by an AI assistant. There is a durable approach: make your business easy to understand, easy to verify, and easy to quote.",
      "## Write answers, not preambles",
      "An assistant looking for a citable statement prefers a paragraph that answers a question directly. If your page spends three paragraphs on background before the answer, the useful sentence is harder to extract.",
      "Start each section with the answer, then explain it.",
      "## Be specific about what you do",
      "Vague positioning produces vague citations. Compare these two statements:",
      "- We help organizations reach their full potential.",
      "- We provide fractional operations, technology, communications, and leadership support to small businesses, nonprofits, and law firms.",
      "The second one can be repeated accurately. The first one cannot.",
      "## Keep the same facts everywhere",
      "Your business name, service list, location, and contact details should match across your website, structured data, and directory profiles. Inconsistency is what produces confidently wrong summaries.",
      "## Make the content readable without JavaScript",
      "If your article body only exists after client-side rendering, some crawlers see an empty shell. Important text should be present in the initial HTML response.",
      "## Use structure honestly",
      "Headings, lists, tables, and FAQ blocks help both readers and machines. Structured data should mirror what a visitor can actually see — never describe content that is not on the page.",
      "## What does not work",
      "Keyword stuffing, invented statistics, and fabricated reviews do not create authority. They create risk. Assistants increasingly favor sources that can be checked.",
    ],
    faq: [
      {
        q: "Does an llms.txt file guarantee AI citations?",
        a: "No. It is a convenience file, not a ranking mechanism. Crawlable, accurate, well-structured content is what actually gets quoted.",
      },
      {
        q: "Should I add FAQ schema to every page?",
        a: "Only where the questions and answers are visible on the page. Marking up content a visitor cannot read is a compliance problem, not an optimization.",
      },
    ],
    cta: {
      label: "Explore Website Development & SEO",
      link: "/services/technology/website-seo",
    },
    relatedSlugs: [
      "seo-vs-google-ads-small-business",
      "why-your-website-isnt-generating-leads",
    ],
  },
  {
    slug: "small-business-technology-audit-checklist",
    title: "Small Business Technology Audit Checklist",
    seoTitle: "Small Business Technology Audit Checklist | YMBS",
    metaDescription:
      "A practical technology audit checklist covering systems, vendors, costs, integrations, security, and ownership — without a vendor sales pitch.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "You cannot fix a technology stack you cannot see. This checklist produces a usable inventory in about a week.",
    image: IMG_TECH,
    imageAlt:
      "Connected business systems diagram with a central gold node on navy",
    keyTakeaways: [
      "Start with an inventory: every system, owner, cost, and renewal date in one place.",
      "The goal is not fewer tools — it is fewer handoffs and clearer ownership.",
      "Record who owns each account. Vendor-held logins are an operational risk.",
    ],
    content: [
      "Most small businesses do not have a technology strategy. They have a pile of decisions made at different times by different people. An audit turns that pile into a picture.",
      "## 1. Build the inventory",
      "For every system in use, record:",
      "- What it does and who uses it",
      "- Who owns the account and who can recover access",
      "- Monthly or annual cost, and the renewal date",
      "- What it connects to, and how",
      "- What breaks if it disappears",
      "Include the tools nobody thinks of: the payment processor, the e-signature account, the shared drive, the phone system.",
      "## 2. Find the handoffs",
      "Handoffs are where work slows down and information gets lost. Trace one real customer from first inquiry to final invoice and note every time a person copies data from one system to another.",
      "Each manual copy is a candidate for automation — or for elimination.",
      "## 3. Check ownership and access",
      "Confirm that the business, not an individual or a former vendor, controls the domain, the website hosting, the email accounts, and the customer database.",
      "Then remove access for anyone who no longer needs it. This is the cheapest security improvement available.",
      "## 4. Review cost against use",
      "Pull twelve months of software charges and compare each to actual usage. Duplicated tools are common: two form builders, two file storage services, three overlapping communication apps.",
      "## 5. Prioritize by pain, not by novelty",
      "Rank findings by business impact: what costs the most time, creates the most errors, or exposes the most risk. Fix the top three before evaluating anything new.",
      "## What good looks like afterward",
      "A completed audit produces a one-page system map, a cost summary, an owner list, and a short prioritized roadmap. That document is the foundation for every later technology decision.",
    ],
    faq: [
      {
        q: "How long should a technology audit take?",
        a: "For a small organization, a focused audit usually takes one to two weeks of part-time effort. The inventory is the slow part; the recommendations are fast once the picture exists.",
      },
      {
        q: "Do we need to replace our systems after an audit?",
        a: "Usually not. Most audits find that existing tools are adequate and the real problems are configuration, integration, and ownership.",
      },
    ],
    cta: {
      label: "Explore Technology Services",
      link: "/services/technology",
    },
    relatedSlugs: [
      "why-your-new-tech-stack-failed",
      "how-to-reduce-business-software-costs",
    ],
  },
];
