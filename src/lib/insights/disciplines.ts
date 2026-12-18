import type { BlogPost } from "@/lib/blog/types";

/**
 * Insights taxonomy.
 *
 * The four disciplines mirror the four YMBS business disciplines. Article
 * `category` values stay exactly as they are (they are already indexed and
 * referenced by `categoryServiceLinks`), so the disciplines are a *rollup*
 * over existing categories rather than a rename. That keeps every article URL,
 * category label and service mapping intact while giving the directory a
 * navigation structure that matches how YMBS actually sells.
 */
export interface Discipline {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  /** Existing article categories that roll up into this discipline. */
  categories: string[];
}

export const disciplines: Discipline[] = [
  {
    id: "operations",
    label: "Operations & Governance",
    shortLabel: "Operations",
    description:
      "Workflows, documentation, governance and the operating systems that let an organization scale without breaking.",
    categories: ["Operations & Governance", "Nonprofit Management"],
  },
  {
    id: "technology",
    label: "Technology & Digital Infrastructure",
    shortLabel: "Technology",
    description:
      "Systems, CRM, automation, AI, cybersecurity and the digital infrastructure a business runs on.",
    categories: [
      "Technology & AI",
      "Law Firm Technology",
      "Website & SEO",
      "Website & AI",
    ],
  },
  {
    id: "communications",
    label: "Strategic Communications",
    shortLabel: "Communications",
    description:
      "Messaging, executive communications, reputation and stakeholder alignment when the stakes are high.",
    categories: ["Communications & Reputation"],
  },
  {
    id: "leadership",
    label: "Executive Leadership",
    shortLabel: "Leadership",
    description:
      "Strategic planning, fractional leadership, organizational alignment and leading through change.",
    categories: ["Leadership & Organizational Strategy"],
  },
];

export function getDiscipline(id: string): Discipline | undefined {
  return disciplines.find((discipline) => discipline.id === id);
}

/** Discipline an article category belongs to. */
export function getDisciplineForCategory(
  category: string,
): Discipline | undefined {
  return disciplines.find((discipline) =>
    discipline.categories.includes(category),
  );
}

/**
 * Editorial featured selection.
 *
 * Chosen for commercial relevance and depth — not recency. An article is only
 * featured if an editor put it here, so the featured row cannot drift into
 * "whatever published last".
 */
export const featuredInsightSlugs: string[] = [
  "small-business-website-rebuild-checklist",
  "when-to-hire-fractional-coo",
  "strategic-messaging-framework-for-small-business",
];

export const MAX_FEATURED_INSIGHTS = 3;

export type InsightsSort = "updated" | "newest" | "oldest";

export const insightSortOptions: { value: InsightsSort; label: string }[] = [
  { value: "updated", label: "Recently updated" },
  { value: "newest", label: "Newest published" },
  { value: "oldest", label: "Oldest published" },
];

function publishedAt(post: { date: string }): number {
  const parsed = Date.parse(post.date);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function revisedAt(post: { date: string; updated?: string }): number {
  if (!post.updated) return publishedAt(post);
  const parsed = Date.parse(post.updated);
  return Number.isNaN(parsed)
    ? publishedAt(post)
    : Math.max(parsed, publishedAt(post));
}

/**
 * Sort a copy of the library. "updated" ranks by the most recent substantive
 * revision; "newest"/"oldest" rank by original publication date so a rewrite
 * never makes an old article look new.
 */
export function sortInsights<T extends { date: string; updated?: string }>(
  posts: T[],
  sort: InsightsSort,
): T[] {
  const copy = [...posts];
  if (sort === "oldest") {
    return copy.sort((a, b) => publishedAt(a) - publishedAt(b));
  }
  if (sort === "newest") {
    return copy.sort((a, b) => publishedAt(b) - publishedAt(a));
  }
  return copy.sort((a, b) => revisedAt(b) - revisedAt(a));
}

/**
 * Keyword search across the fields a reader can actually see on a card:
 * title, summary, byline, category and discipline. Every term must match, so
 * "crm nonprofit" narrows instead of widening.
 */
export function matchesInsightQuery(
  post: BlogPost,
  query: string,
  author: string,
): boolean {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;

  const discipline = getDisciplineForCategory(post.category);
  const haystack = [
    post.title,
    post.excerpt,
    author,
    post.category,
    discipline?.label ?? "",
    ...(post.keyTakeaways ?? []),
  ]
    .join(" ")
    .toLowerCase();

  return terms.every((term) => haystack.includes(term));
}

/**
 * Whether an article may appear in the public directory.
 *
 * Drafts and archived articles never render; scheduled articles stay hidden
 * until their scheduled date passes. Articles without a status are published.
 */
export function isPublicPost(post: BlogPost, now: Date = new Date()): boolean {
  const status = post.status ?? "published";
  if (status === "draft" || status === "archived") return false;
  if (status === "scheduled") {
    if (!post.scheduledDate) return false;
    const scheduled = Date.parse(post.scheduledDate);
    return !Number.isNaN(scheduled) && scheduled <= now.getTime();
  }
  return true;
}

export interface InsightExpert {
  name: string;
  /** Approved title, taken from the team page. */
  title: string;
  expertise: string[];
  profileLink: string;
  photo: string;
  disciplineId: string;
}

/**
 * Verified YMBS subject-matter experts. Titles and expertise are copied from
 * the approved team page — nothing here is inferred.
 */
export const insightExperts: InsightExpert[] = [
  {
    name: "Ashley Clevenger",
    title: "Business Technology, Growth & Sales Operations",
    expertise: [
      "CRM & Sales Systems",
      "AI & Automation",
      "SEO & Digital Systems",
    ],
    profileLink: "/ashley-clevenger",
    photo:
      "https://vibe.filesafe.space/1776094666446468637/attachments/51e89f65-186a-4fdc-84c6-eadc6e1a2e2c.jpg",
    disciplineId: "technology",
  },
  {
    name: "Thania Clevenger",
    title: "Operations, Governance & Organizational Strategy",
    expertise: [
      "Standard Operating Procedures",
      "Governance",
      "Accountability Systems",
    ],
    profileLink: "/thania-clevenger",
    photo:
      "https://assets.cdn.filesafe.space/Qox9LgP4rnP1Zvis428l/media/6a904440722007d7ffee3e5b.png",
    disciplineId: "operations",
  },
  {
    name: "Michelle Griffith",
    title: "Strategic Communications, Operations & Growth",
    expertise: [
      "Strategic Communications",
      "Executive Readiness",
      "Reputation & Crisis Counsel",
    ],
    profileLink: "/michelle-griffith",
    photo:
      "https://assets.cdn.filesafe.space/Qox9LgP4rnP1Zvis428l/media/6a90453a9a0fb7c669893ce7.png",
    disciplineId: "communications",
  },
  {
    name: "Nestor Ortiz",
    title: "Leadership, Organizational Development & Executive Strategy",
    expertise: [
      "Strategic Planning",
      "Executive Alignment",
      "Change Leadership",
    ],
    profileLink: "/nestor-ortiz",
    photo:
      "https://assets.cdn.filesafe.space/Qox9LgP4rnP1Zvis428l/media/6a9047cf0dae815363fd4e1d.png",
    disciplineId: "leadership",
  },
];

export interface Methodology {
  name: string;
  description: string;
  link: string;
  linkLabel: string;
}

/**
 * Approved methodology summaries. Each links to an existing page that already
 * explains the framework — no placeholder methodology pages are created here.
 */
export const methodologies: Methodology[] = [
  {
    name: "SCALE™",
    description:
      "The organizational readiness framework YMBS assesses against: Structure, Culture, Alignment, Legal & Governance and Execution.",
    link: "/scale",
    linkLabel: "Explore the SCALE™ framework",
  },
  {
    name: "V.I.T.A.L.™",
    description:
      "The communications methodology behind YMBS campaigns: Visibility → Interest → Trial → Acceptance → Loyalty.",
    link: "/services/communications",
    linkLabel: "See V.I.T.A.L.™ in practice",
  },
  {
    name: "Living Technology Record",
    description:
      "A maintained record of your systems, vendors, costs and risks — so technology decisions are based on what you actually run.",
    link: "/services/technology",
    linkLabel: "How technology advisory works",
  },
  {
    name: "Assess → Build → Lead",
    description:
      "The engagement model behind every YMBS relationship: diagnose the real problem, implement the fix, then provide ongoing leadership.",
    link: "/services",
    linkLabel: "See how engagements work",
  },
];
