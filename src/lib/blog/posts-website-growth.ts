import type { BlogPost } from "./types";

const IMG_WEBSITE =
  "https://vibe.filesafe.space/1776094666446468637/assets/99d1d926-f5ac-46f7-9744-3aa9ef577449.png";

/**
 * Website development, local SEO, accessibility and migration articles.
 * Part of the December 2026 authority expansion. Editorial byline only —
 * no individual advisor is attributed unless they approved the byline.
 */
export const websiteGrowthPosts: BlogPost[] = [
  {
    slug: "local-seo-guide-small-businesses",
    title: "Local SEO Guide for Small Businesses",
    seoTitle: "Local SEO Guide for Small Businesses | YMBS",
    metaDescription:
      "A practical local SEO guide: how your business profile, location pages, reviews and citations work together to win nearby customers.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    authorApproved: true,
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Local search is mostly decided before anyone reaches your website. Here is the order of operations that actually moves the needle.",
    image: IMG_WEBSITE,
    imageAlt:
      "Local search results and map listing reviewed on a laptop beside a notebook",
    keyTakeaways: [
      "For nearby searches, your business profile listing usually matters more than your homepage.",
      "Inconsistent name, address and phone data across the web causes silent ranking losses.",
      "Reviews are both a ranking input and a conversion input — ask for them systematically.",
    ],
    content: [
      "Most local businesses treat SEO as a website project. It is closer to a records project: making sure the same accurate information about your business appears everywhere a customer or search engine might look.",
      "## Start with the business profile",
      "Your business profile listing is often the first thing a nearby customer sees — before your homepage. Complete every field: categories, service area, hours, services, photos and a real description. Categories matter more than most owners expect, because they determine which searches you are even eligible to appear in.",
      "Keep the listing current. Holiday hours, changed phone numbers and closed locations that are still live in a listing create confusion that shows up as lost calls.",
      "## Make your name, address and phone consistent",
      "Search engines cross-reference your business details across directories, industry listings and your own site. When the phone number differs by one digit between your website footer and a directory, confidence in that data drops.",
      "Pick one canonical format for your business name, address and phone number. Use it everywhere. Then fix the listings that disagree, starting with the ones that already rank.",
      "## Build location and service pages that answer real questions",
      "A single page trying to cover five cities and twelve services usually ranks for none of them. Build pages around how people actually search: one page per service, one page per location where you genuinely operate.",
      "Each page should answer the questions a local customer has: Do you serve my area? What does this cost? How fast can you start? What happens after I call?",
      "Do not create location pages for places you cannot serve. Thin, duplicated location pages are a common way small businesses damage their own site quality.",
      "## Ask for reviews on a schedule",
      "Reviews influence both whether you appear and whether someone contacts you. The reliable method is not a campaign; it is a step in your process. After a completed job, send one message with a direct link.",
      "Respond to reviews — including the difficult ones — in a way that shows how you handle problems. Prospective customers read the responses as closely as the reviews.",
      "## Publish content that proves local relevance",
      "Local content does not need to be elaborate. A short page about a project you completed nearby, a seasonal service note, or an answer to a question you get on the phone every week all outperform generic blog posts written for search engines.",
      "## Measure inquiries, not rankings",
      "Ranking reports are useful for diagnosis, but the number that matters is how many qualified inquiries came from local search. Track calls, form submissions and direction requests against your listing and your site separately, so you know which one to work on.",
      "If local search traffic is growing and inquiries are not, the problem is usually the page or the follow-up, not the ranking.",
    ],
    faq: [
      {
        q: "How long does local SEO take to show results?",
        a: "Profile and citation corrections can affect visibility within weeks. Content and review improvements typically compound over several months. Anyone promising a specific ranking date is guessing.",
      },
      {
        q: "Do I need a separate website for each location?",
        a: "Usually not. Separate location pages on one site are simpler to maintain and consolidate authority. Separate domains split it.",
      },
    ],
    cta: {
      label: "Explore Website Development & SEO",
      link: "/services/technology/website-seo",
    },
    relatedSlugs: [
      "why-your-website-isnt-generating-leads",
      "seo-vs-google-ads-small-business",
      "website-migration-without-losing-search-visibility",
    ],
  },
  {
    slug: "website-accessibility-for-small-businesses",
    title: "Website Accessibility for Small Businesses",
    seoTitle: "Website Accessibility for Small Businesses | YMBS",
    metaDescription:
      "What small businesses need to know about website accessibility: the fixes that matter most, how to test without a big budget, and what to avoid.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    authorApproved: true,
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Accessibility problems are usually ordinary build defects, not exotic edge cases. Fix the four that break most sites and you have covered most of the risk.",
    image: IMG_WEBSITE,
    imageAlt:
      "Web page being reviewed for contrast and keyboard navigation on a desktop monitor",
    keyTakeaways: [
      "Most accessibility failures come from four issues: contrast, missing labels, keyboard traps and missing alt text.",
      "A keyboard-only pass finds more real problems in ten minutes than most automated scans.",
      "Accessibility overlays do not fix underlying markup problems.",
    ],
    content: [
      "Accessibility is often framed as a legal obligation. It is also a straightforward quality issue: a site that is hard to use with a keyboard, a screen reader or low vision is hard to use, full stop.",
      "## Why it matters beyond compliance",
      "Every accessibility improvement also helps ordinary visitors. Clear contrast helps someone reading on a phone in sunlight. Proper form labels help anyone who taps the wrong field. Keyboard support helps power users who never touch a mouse.",
      "## The four issues that break most small business sites",
      "**Contrast.** Light gray text on white, or white text on a photo, fails for a large share of visitors. Body text needs a strong contrast ratio against its background; hero overlays need to be dark enough to carry white text reliably.",
      "**Form labels.** A placeholder is not a label. When the label disappears as soon as someone types, the field loses its identity. Use a persistent visible label, and connect it to the input in the markup.",
      "**Keyboard navigation.** Tab through your site. You should be able to reach every link, button and form field, see clearly where focus is, and never get stuck inside a menu or modal.",
      "**Image alternatives.** Decorative images should be hidden from assistive technology. Meaningful images need alt text that describes what the image communicates, not its filename.",
      "## Test with a keyboard first",
      "Open your homepage. Put the mouse away. Press Tab repeatedly and watch the focus indicator. Then try to submit your contact form without a mouse. Most sites fail at the mobile menu or the form.",
      "This test costs ten minutes and finds the problems that actually block people.",
      "## Fix in order of impact",
      "1. Contact forms: labels, error messages and focus states.",
      "2. Navigation: keyboard reachable, visible focus, dismissible menus.",
      "3. Text contrast across body copy, buttons and captions.",
      "4. Alt text on meaningful images, empty alt on decorative ones.",
      "5. Heading order, so screen reader users can navigate by structure.",
      "## Be skeptical of overlays",
      "Automated accessibility widgets promise compliance from a single script. They cannot repair missing labels, incorrect heading structure or keyboard traps, and they sometimes interfere with the assistive technology people already use.",
      "Fix the markup. It is less marketable and far more effective.",
      "## Document what you fixed",
      "Keep a short record of the issues you found and the changes you made, with dates. If accessibility is ever questioned, a documented, ongoing effort is more credible than a claim of full conformance.",
    ],
    faq: [
      {
        q: "Does accessibility hurt SEO?",
        a: "No — it usually helps. Semantic headings, descriptive alt text, real text content and working internal links serve both.",
      },
      {
        q: "Can I claim full WCAG conformance after an automated scan?",
        a: "No. Automated tools catch a subset of issues. Conformance claims require manual testing, including keyboard and screen reader checks.",
      },
    ],
    cta: {
      label: "Explore Website Development & SEO",
      link: "/services/technology/website-seo",
    },
    relatedSlugs: [
      "small-business-website-rebuild-checklist",
      "why-your-website-isnt-generating-leads",
      "website-migration-without-losing-search-visibility",
    ],
  },
  {
    slug: "website-migration-without-losing-search-visibility",
    title: "Website Migration Without Losing Search Visibility",
    seoTitle: "Website Migration Without Losing Search Visibility | YMBS",
    metaDescription:
      "How to migrate a website without losing rankings: the crawl baseline, redirect map and launch checks that protect organic traffic.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    authorApproved: true,
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "Rankings are lost in migrations for boring reasons: missing redirects, changed URLs and pages that quietly disappeared. All of it is preventable with a baseline.",
    image: IMG_WEBSITE,
    imageAlt:
      "Website URL inventory and redirect mapping spreadsheet on a desk",
    keyTakeaways: [
      "Capture a crawl and analytics baseline before anything changes.",
      "Every changed URL needs a one-to-one redirect to its closest replacement.",
      "Watch organic entrances for 90 days, not rankings alone.",
    ],
    content: [
      "A migration moves more than design. It moves URLs, page titles, internal links, structured data and the accumulated signals attached to all of them. Without a baseline, you cannot tell whether a traffic change after launch is a problem or a season.",
      "## Capture the baseline first",
      "Before you touch anything, record:",
      "- A full crawl of every indexable URL",
      "- Which pages receive organic entrances",
      "- Which pages earn external links",
      "- Current titles, descriptions and canonical tags",
      "- Existing form endpoints and integrations",
      "Export it. You will compare against this list at launch and again ninety days later.",
      "## Build the redirect map from data",
      "The redirect map is the single most important migration artifact. Build it from the crawl, not from memory.",
      "For each old URL, choose the closest equivalent new URL. A service page should redirect to the same service page, not to the homepage. Mass-redirecting everything to the homepage tells search engines the old pages no longer exist and wastes whatever authority they carried.",
      "Where no equivalent exists, decide deliberately: keep the page, redirect to a relevant parent, or retire it with a 410.",
      "## Keep what is working",
      "Migrations are a tempting moment to rewrite everything. Resist it. Pages that already rank should keep their titles, their headings and their core content through the launch. Redesign the presentation; preserve the substance. Then improve pages one at a time, so you can attribute any change.",
      "## Launch-day checklist",
      "1. Every old URL returns a single-hop 301 to a live 200 page.",
      "2. No redirect chains and no redirect loops.",
      "3. Canonical tags point to the new URLs, not the old ones.",
      "4. The XML sitemap contains only live, indexable URLs.",
      "5. Robots directives allow crawling — confirm no staging noindex survived.",
      "6. Analytics and conversion tracking fire on the new pages.",
      "7. Forms submit to the correct destination and reach a real inbox or CRM record.",
      "## What to watch for ninety days",
      "Track organic entrances by landing page, not just total sessions. A flat total can hide a collapse in one section and growth in another.",
      "Expect short-term fluctuation. Investigate anything that persists past two to three weeks: a page that dropped out of the index, a redirect that resolves to a 404, or a template that lost its title tag.",
      "## The most common migration failure",
      "It is not the design. It is a page that existed before and does not exist after, with no redirect explaining where it went.",
    ],
    faq: [
      {
        q: "How long does it take to recover rankings after a migration?",
        a: "With clean redirects, most sites stabilize within a few weeks and recover fully over one to three months. Sites with broken redirects can take much longer.",
      },
      {
        q: "Should old URLs keep working forever?",
        a: "Keep redirects in place indefinitely. They cost nothing and they preserve links from other sites that never update.",
      },
    ],
    cta: {
      label: "Explore Website Development & SEO",
      link: "/services/technology/website-seo",
    },
    relatedSlugs: [
      "small-business-website-rebuild-checklist",
      "local-seo-guide-small-businesses",
      "why-your-website-isnt-generating-leads",
    ],
  },
  {
    slug: "why-your-website-and-crm-should-work-together",
    title: "Why Your Website and CRM Should Work Together",
    seoTitle: "Why Your Website and CRM Should Work Together | YMBS",
    metaDescription:
      "A website that collects leads but doesn't route them is an operational problem. How to connect forms, CRM records, notifications and follow-up.",
    category: "Technology & AI",
    author: "YMBS Webmaster",
    authorApproved: true,
    date: "Dec 17, 2026",
    updated: "Dec 17, 2026",
    excerpt:
      "The lead is not lost on the website. It is lost in the handoff between the website and whoever was supposed to follow up.",
    image: IMG_WEBSITE,
    imageAlt:
      "Website inquiry form connected to a customer record and follow-up workflow",
    keyTakeaways: [
      "A success message on a form proves the browser sent something — not that your team received it.",
      "Every submission should create or update one CRM record with an owner and a next action.",
      "Test the whole path end to end after any change to the form, the site or the CRM.",
    ],
    content: [
      "Most businesses treat the website and the CRM as two projects. The website is marketing's; the CRM is sales'. The gap between them is where inquiries quietly disappear.",
      "## The handoff is where leads die",
      "A visitor submits a form. The page says thank you. Then one of several things happens: the notification goes to an inbox nobody monitors, the email lands in spam, the record is created without an owner, or the form was pointed at an old endpoint after a site update.",
      "In every one of those cases the visitor believes they contacted you. Your reporting shows a submission. Nobody followed up.",
      "## What connected actually means",
      "A connected website and CRM does five things on every submission:",
      "1. Creates or updates exactly one contact record.",
      "2. Attaches the source — which page, which campaign, which service was requested.",
      "3. Assigns a named owner.",
      "4. Triggers a notification to that owner, not to a shared inbox.",
      "5. Creates a next action with a due date.",
      "If any of those five is missing, the system depends on someone remembering.",
      "## Attribution is part of the handoff",
      "Capture where the inquiry came from while you have it. Landing page, referral source, campaign parameters and the service the visitor selected all belong on the record. Reconstructing attribution later is guesswork.",
      "This is also what makes marketing decisions possible. Without source data, you cannot tell whether the new service page or the paid campaign produced the inquiry.",
      "## Test the path, not the form",
      "A form that shows a success message has proven almost nothing. Test the full path:",
      "- Submit a clearly labeled test inquiry.",
      "- Confirm the contact record exists, with the right fields and source.",
      "- Confirm the owner was notified.",
      "- Confirm the next action exists.",
      "- Delete the test record.",
      "Do this after every website change, CRM change and integration update. It takes ten minutes and prevents the most expensive failure mode a service business has.",
      "## Common failure modes",
      "**Orphaned endpoints.** The form still posts to a workflow that was replaced. Submissions succeed and go nowhere.",
      "**Duplicate records.** Two forms create contacts in two formats, so the same person appears twice and history splits.",
      "**Silent validation.** The CRM rejects a required field and the website still shows success.",
      "**No owner.** Records arrive unassigned and wait for someone to notice.",
      "**No follow-up task.** The notification is read, the moment passes, and the inquiry ages out.",
      "## Where to start",
      "Pick your highest-value form. Trace one real submission through the entire path and write down every step. The gaps are usually obvious once you follow the path instead of inspecting the form.",
    ],
    faq: [
      {
        q: "Do we need a custom integration between our website and CRM?",
        a: "Often not. Most modern CRMs accept form submissions directly. The work is configuration and testing, not custom code.",
      },
      {
        q: "How do we prevent duplicate contacts?",
        a: "Standardize on one identifier — usually email — and make every form create-or-update rather than create. Then audit existing duplicates once.",
      },
    ],
    cta: {
      label: "Explore CRM & Workflow Automation",
      link: "/services/technology/crm-workflow",
    },
    relatedSlugs: [
      "crm-implementation-checklist-small-business",
      "why-your-website-isnt-generating-leads",
      "business-process-automation-examples",
    ],
  },
];
