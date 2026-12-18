import { describe, it, expect } from "vitest";
import { blogPosts, DEFAULT_BLOG_AUTHOR, getPostAuthor } from "@/lib/blogPosts";
import { validPageRoutes } from "@/lib/routes";
import type { BlogPost } from "@/lib/blog/types";
import {
  disciplines,
  featuredInsightSlugs,
  getDisciplineForCategory,
  insightExperts,
  isPublicPost,
  matchesInsightQuery,
  MAX_FEATURED_INSIGHTS,
  methodologies,
  sortInsights,
  type InsightsSort,
} from "@/lib/insights/disciplines";

/**
 * The directory's navigation only works if its taxonomy actually covers the
 * published library. These tests keep disciplines, featured slots, expert
 * profiles and methodology links from drifting away from the content.
 */

const published = blogPosts.filter((post) => isPublicPost(post));

describe("Insights taxonomy", () => {
  it("maps every published article to a discipline", () => {
    const orphans = published.filter(
      (post) => !getDisciplineForCategory(post.category),
    );

    expect(orphans.map((post) => `${post.slug} → ${post.category}`)).toEqual(
      [],
    );
  });

  it("groups every discipline under at least one article category", () => {
    for (const discipline of disciplines) {
      expect(discipline.categories.length).toBeGreaterThan(0);
      expect(discipline.label.length).toBeGreaterThan(0);
    }
  });

  it("only features articles that exist and are published", () => {
    expect(featuredInsightSlugs.length).toBeLessThanOrEqual(
      MAX_FEATURED_INSIGHTS,
    );

    for (const slug of featuredInsightSlugs) {
      const post = blogPosts.find((p) => p.slug === slug);
      expect(post, `featured slug not found: ${slug}`).toBeDefined();
      expect(isPublicPost(post!)).toBe(true);
    }
  });

  it("removes featured articles from the main grid without losing any", () => {
    const featured = new Set(featuredInsightSlugs);
    const grid = published.filter((post) => !featured.has(post.slug));

    expect(grid.length + featured.size).toBe(published.length);
    expect(grid.some((post) => featured.has(post.slug))).toBe(false);
  });

  it("sorts by newest, oldest and recently updated", () => {
    // Dates are display strings ("Oct 12, 2025"), so ordering is compared as
    // timestamps — the same way the directory sorts them.
    const at = (value: string) => {
      const parsed = Date.parse(value);
      return Number.isNaN(parsed) ? 0 : parsed;
    };

    const newest = sortInsights(published, "newest");
    const oldest = sortInsights(published, "oldest");
    const updated = sortInsights(published, "updated");

    for (let i = 1; i < newest.length; i++) {
      expect(at(newest[i - 1].date)).toBeGreaterThanOrEqual(at(newest[i].date));
    }
    for (let i = 1; i < oldest.length; i++) {
      expect(at(oldest[i - 1].date)).toBeLessThanOrEqual(at(oldest[i].date));
    }
    for (let i = 1; i < updated.length; i++) {
      const prev = at(updated[i - 1].updated || updated[i - 1].date);
      const next = at(updated[i].updated || updated[i].date);
      expect(prev).toBeGreaterThanOrEqual(next);
    }

    // Sorting must never drop or duplicate an article.
    for (const sort of ["newest", "oldest", "updated"] as InsightsSort[]) {
      expect(sortInsights(published, sort)).toHaveLength(published.length);
    }
  });

  it("matches queries against title, summary, author and tags", () => {
    const sample = published[0];
    const author = getPostAuthor(sample);

    expect(matchesInsightQuery(sample, "", author)).toBe(true);
    expect(matchesInsightQuery(sample, sample.title.slice(0, 12), author)).toBe(
      true,
    );
    expect(matchesInsightQuery(sample, "zzzz-no-such-term", author)).toBe(
      false,
    );
  });

  it("hides drafts, archived and unscheduled articles", () => {
    const base = published[0];
    const withStatus = (patch: Partial<BlogPost>) =>
      ({ ...base, ...patch }) as BlogPost;

    expect(isPublicPost(withStatus({ status: "draft" }))).toBe(false);
    expect(isPublicPost(withStatus({ status: "archived" }))).toBe(false);
    // Scheduled without a date, or with a future date, stays out of the index.
    expect(isPublicPost(withStatus({ status: "scheduled" }))).toBe(false);
    expect(
      isPublicPost(
        withStatus({ status: "scheduled", scheduledDate: "2099-01-01" }),
      ),
    ).toBe(false);
    expect(
      isPublicPost(
        withStatus({ status: "scheduled", scheduledDate: "2020-01-01" }),
      ),
    ).toBe(true);
    expect(isPublicPost(withStatus({ status: "published" }))).toBe(true);
  });

  it("links expert profiles and methodologies to real routes", () => {
    const routes = new Set(validPageRoutes);

    for (const expert of insightExperts) {
      expect(routes.has(expert.profileLink), expert.profileLink).toBe(true);
      expect(expert.title.length).toBeGreaterThan(0);
      expect(expert.expertise.length).toBeGreaterThan(0);
    }

    for (const method of methodologies) {
      expect(routes.has(method.link), method.link).toBe(true);
    }
  });

  it("only credits bylines that resolve to a known expert or the editorial team", () => {
    // The directory's author filter and the "Browse by Expertise" counts are
    // both keyed on the rendered byline. A byline that matches neither an
    // expert profile nor the editorial account would appear in the filter with
    // no expert card behind it.
    const known = new Set(insightExperts.map((expert) => expert.name));
    const unknown = published
      .map((post) => getPostAuthor(post))
      .filter((name) => name !== DEFAULT_BLOG_AUTHOR && !known.has(name));

    expect(Array.from(new Set(unknown))).toEqual([]);
  });

  it("gives every expert a discipline that exists", () => {
    const ids = new Set(disciplines.map((discipline) => discipline.id));

    for (const expert of insightExperts) {
      expect(ids.has(expert.disciplineId), expert.name).toBe(true);
    }
  });
});
