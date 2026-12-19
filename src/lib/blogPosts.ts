import type { BlogPost } from "./blog/types";
import { posts2026 } from "./blog/posts-2026";
import { websiteAndCrmPosts } from "./blog/posts-website-crm";
import { operationsAndMessagingPosts } from "./blog/posts-coo-messaging";
import { messagingPosts } from "./blog/posts-messaging";
import { changeAndReputationPosts } from "./blog/posts-change-reputation";
import { nonprofitPosts } from "./blog/posts-nonprofit";
import { legalPosts } from "./blog/posts-legal";
import { operationsAndLeadershipPosts } from "./blog/posts-operations-leadership";
import { techCrmComparePosts } from "./blog/posts-tech-crm-compare";
import { techAutomationPosts } from "./blog/posts-tech-automation";
import { techCostPosts } from "./blog/posts-tech-cost";
import { growthLeadershipPosts } from "./blog/posts-growth-leadership";
import { websiteGrowthPosts } from "./blog/posts-website-growth";
import { websiteAndTechPosts } from "./blog/posts-website-tech";
import { legacyTechnologyPosts } from "./blog/posts-legacy-technology";
import { legacyOperationsPosts } from "./blog/posts-legacy-operations";
import { legacyLeadershipPosts } from "./blog/posts-legacy-leadership";
import { phoneSystemPosts } from "./blog/posts-phone-systems";
import { aiReadinessPosts } from "./blog/posts-ai-readiness";
import { cybersecuritySeriesPosts } from "./blog/posts-cybersecurity-series";
import { contentExpansions } from "./blog/expansions";
import { contentExpansionsAdvisory } from "./blog/expansions-advisory";
import { contentExpansionsIndustry } from "./blog/expansions-industry";
import { contentExpansionsDepth } from "./blog/expansions-depth";
import { scheduledDateFor, toDisplayDate } from "./blog/publishSchedule";

export type { BlogPost };

/**
 * Every additive expansion module, merged into one slug lookup.
 *
 * Depth passes are written as separate modules so each review is a single
 * readable diff. Blocks from every module are concatenated per slug, so a later
 * pass can extend an article an earlier pass already touched without having to
 * restate the earlier copy.
 */
const allExpansions: Record<string, string[]> = (() => {
  const merged: Record<string, string[]> = {};
  for (const source of [
    contentExpansions,
    contentExpansionsAdvisory,
    contentExpansionsIndustry,
    contentExpansionsDepth,
  ]) {
    for (const [slug, blocks] of Object.entries(source)) {
      merged[slug] = [...(merged[slug] ?? []), ...blocks];
    }
  }
  return merged;
})();

/**
 * Byline rendered on every blog/insights article until an individual advisor
 * has approved being named as the author of that article.
 */
export const DEFAULT_BLOG_AUTHOR = "YMBS Webmaster";

/**
 * Slugs deliberately withheld from the published library.
 *
 * Use this only when two drafts restate the same search intent and publishing
 * both would split that intent across two URLs (keyword cannibalization). The
 * source copy stays in the module files so it can be used to *expand* the
 * surviving article instead.
 *
 * Currently empty: the six drafts that were previously withheld here
 * (internal-communications alignment, nonprofit audit readiness, law firm
 * intake automation, nonprofit CRM selection, practice management software,
 * law firm cybersecurity) are now the only published article for their intent,
 * so each one is live and indexable.
 */
const WITHHELD_DUPLICATE_SLUGS = new Set<string>([]);

const basePosts: BlogPost[] = [
  // Original articles, expanded on Dec 18, 2026. Kept in their own modules so
  // the library index stays readable and each file stays diffable.
  ...legacyTechnologyPosts,
  ...legacyOperationsPosts,
  ...legacyLeadershipPosts,
  ...posts2026,
  ...websiteAndCrmPosts,
  ...operationsAndMessagingPosts,
  ...messagingPosts,
  ...changeAndReputationPosts,
  ...nonprofitPosts,
  ...legalPosts,
  ...operationsAndLeadershipPosts,
  ...techCrmComparePosts,
  ...techAutomationPosts,
  ...techCostPosts,
  ...growthLeadershipPosts,
  ...websiteGrowthPosts,
  ...websiteAndTechPosts,
  // Newest additions (Dec 19, 2026).
  ...phoneSystemPosts,
  ...aiReadinessPosts,
  ...cybersecuritySeriesPosts,
];

/**
 * Published article library.
 *
 * Deduplicated by slug — first occurrence wins, so an original article always
 * keeps the URL it is already indexed under — and filtered against
 * WITHHELD_DUPLICATE_SLUGS. Declaration order is preserved so the newest-first
 * sort used by the index pages is unaffected.
 */
/**
 * Dates the library was originally stamped with when it was written in one
 * burst. They are not real publication history, so a rescheduled article must
 * not keep one as its "Updated" date — that would just move the cluster from
 * `datePublished` to `dateModified`.
 */
const BULK_WRITING_DATES = new Set([
  "Dec 17, 2026",
  "Dec 18, 2026",
  "Dec 19, 2026",
]);

/**
 * Applies the editorial calendar in `blog/publishSchedule.ts`.
 *
 * Articles on the calendar get their scheduled publication date; articles with
 * genuine historical dates (the 2025 library) are returned untouched. A bulk
 * "Updated" stamp is cleared so `dateModified` falls back to `datePublished`
 * rather than inventing a second cluster of revision dates.
 */
function applyPublishSchedule(post: BlogPost): BlogPost {
  const iso = scheduledDateFor(post.slug);
  if (!iso) return post;

  const next: BlogPost = { ...post, date: toDisplayDate(iso) };
  if (next.updated && BULK_WRITING_DATES.has(next.updated)) delete next.updated;
  if (next.lastReviewed && BULK_WRITING_DATES.has(next.lastReviewed)) {
    delete next.lastReviewed;
  }
  return next;
}

export const blogPosts: BlogPost[] = (() => {
  const seen = new Set<string>();
  return basePosts
    .filter((post) => {
      if (WITHHELD_DUPLICATE_SLUGS.has(post.slug)) return false;
      if (seen.has(post.slug)) return false;
      seen.add(post.slug);
      return true;
    })
    .map((post) => {
      const extra = allExpansions[post.slug];
      const assembled =
        !extra || extra.length === 0
          ? post
          : { ...post, content: [...post.content, ...extra] };
      return applyPublishSchedule(assembled);
    });
})();

export const blogCategories = [
  "All",
  "Operations & Governance",
  "Technology & AI",
  "Communications & Reputation",
  "Leadership & Organizational Strategy",
  "Nonprofit Management",
  "Law Firm Technology",
];

export const authorLinks: Record<string, string> = {
  "Ashley Clevenger": "/ashley-clevenger",
  "Thania Clevenger": "/thania-clevenger",
  "Michelle Griffith": "/michelle-griffith",
  "Nestor Ortiz": "/nestor-ortiz",
};

/**
 * Byline to display for a post. Falls back to the YMBS Webmaster until the
 * named advisor has approved the attribution.
 */
export function getPostAuthor(post: BlogPost): string {
  return post.authorApproved ? post.author : DEFAULT_BLOG_AUTHOR;
}

/** Profile link for the rendered byline. */
export function getPostAuthorLink(post: BlogPost): string {
  return post.authorApproved ? authorLinks[post.author] || "/team" : "/team";
}

export const categoryServiceLinks: Record<
  string,
  { link: string; label: string }
> = {
  "Operations & Governance": {
    link: "/services/operations",
    label: "Operations Services",
  },
  "Technology & AI": {
    link: "/services/technology",
    label: "Technology Services",
  },
  "Communications & Reputation": {
    link: "/services/communications",
    label: "Communications Services",
  },
  "Leadership & Organizational Strategy": {
    link: "/services/leadership",
    label: "Leadership Services",
  },
  "Nonprofit Management": {
    link: "/nonprofit-consulting",
    label: "Nonprofit Consulting",
  },
  "Law Firm Technology": {
    link: "/law-firm-technology",
    label: "Law Firm Technology",
  },
};
