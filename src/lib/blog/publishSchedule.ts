/**
 * Editorial publication schedule for the 2026 article library.
 *
 * The library was written in a single burst, so 43 articles all carried the
 * same handful of dates (Dec 17–19, 2026). Publishing 43 articles on three
 * consecutive days is not credible editorial history, and it tells search
 * engines the whole library appeared at once.
 *
 * This module is the single source of truth for when each of those articles
 * actually went live. `blogPosts.ts` applies it at assembly time, so the
 * article page, the directory cards, `datePublished` structured data and the
 * sitemap `lastmod` all read the same date.
 *
 * Rules the schedule follows:
 *   - Monday / Wednesday / Friday only, three posts per week.
 *   - Runs Sept 11, 2026 → Dec 18, 2026 (the last date is the most recent
 *     publication, so nothing is dated in the future).
 *   - The six-post cybersecurity series runs every other Friday, so the series
 *     reads as a deliberate cadence rather than a dump.
 *   - Topics are interleaved across disciplines instead of published in
 *     category blocks.
 *
 * The 15 genuinely historical articles (Feb–Oct 2025) are NOT listed here.
 * Their original publication dates are real and must not be rewritten.
 *
 * ISO 8601, chronological. Keep it sorted — the ordering is the editorial
 * calendar and is asserted by src/test/publish-schedule.test.ts.
 */
export const PUBLISH_SCHEDULE: Record<string, string> = {
  "small-business-website-rebuild-checklist": "2026-09-11",
  "fractional-coo-cost-and-scope": "2026-09-14",
  "strategic-messaging-framework-for-small-business": "2026-09-16",
  "crm-implementation-checklist-small-business": "2026-09-18",
  "fractional-coo-vs-full-time-coo": "2026-09-21",
  "what-does-a-fractional-cco-do": "2026-09-23",
  "how-much-does-a-small-business-website-cost": "2026-09-25",
  "how-to-scale-without-hiring-more-employees": "2026-09-28",
  "how-to-develop-a-business-value-proposition": "2026-09-30",
  "seo-vs-google-ads-small-business": "2026-10-02",
  "creating-sops-employees-actually-use": "2026-10-05",
  "why-your-business-messaging-isnt-working": "2026-10-07",
  "alerts-arent-protection-proactive-cybersecurity": "2026-10-09",
  "getting-recommended-by-ai-search-engines": "2026-10-12",
  "how-to-identify-operational-bottlenecks": "2026-10-14",
  "building-an-executive-communications-strategy": "2026-10-16",
  "local-seo-guide-small-businesses": "2026-10-19",
  "why-strategic-plans-fail": "2026-10-21",
  "13-layers-of-cybersecurity": "2026-10-23",
  "crisis-communications-readiness": "2026-10-26",
  "website-accessibility-for-small-businesses": "2026-10-28",
  "building-leadership-accountability-systems": "2026-10-30",
  "aligning-internal-communications-during-change": "2026-11-02",
  "website-migration-without-losing-search-visibility": "2026-11-04",
  "your-team-is-your-firewall": "2026-11-06",
  "organizational-change-management": "2026-11-09",
  "reputation-management-for-local-businesses": "2026-11-11",
  "why-your-website-and-crm-should-work-together": "2026-11-13",
  "why-your-website-isnt-generating-leads": "2026-11-16",
  "small-business-technology-audit-checklist": "2026-11-18",
  "pen-test-vs-ransomware-simulation-vs-network-check": "2026-11-20",
  "ai-automation-for-service-businesses": "2026-11-23",
  "all-in-one-crm-vs-enterprise-crm": "2026-11-25",
  "how-to-reduce-business-software-costs": "2026-11-27",
  "choosing-the-right-technology-stack": "2026-11-30",
  "business-process-automation-examples": "2026-12-02",
  "virtual-ciso-for-small-business": "2026-12-04",
  "when-your-business-needs-custom-software": "2026-12-07",
  "nonprofit-technology-modernization": "2026-12-09",
  "law-firm-website-conversion-optimization": "2026-12-11",
  "ai-readiness-checklist": "2026-12-14",
  "upgrading-your-business-phone-system": "2026-12-16",
  "local-government-cybersecurity": "2026-12-18",
};

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Converts an ISO date ("2026-09-11") into the display format the article
 * library uses everywhere else ("Sep 11, 2026"). Unparseable input is returned
 * unchanged so a bad value never silently becomes a different day.
 */
export function toDisplayDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return iso;
  const month = MONTH_LABELS[Number(match[2]) - 1];
  if (!month) return iso;
  return `${month} ${Number(match[3])}, ${match[1]}`;
}

/** Scheduled ISO publication date for a slug, if it is on the calendar. */
export function scheduledDateFor(slug: string): string | undefined {
  return PUBLISH_SCHEDULE[slug];
}
