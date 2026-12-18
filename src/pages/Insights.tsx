import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";
import {
  blogPosts,
  categoryServiceLinks,
  getPostAuthor,
} from "@/lib/blogPosts";
import type { BlogPost } from "@/lib/blog/types";
import { buildBlogIndexSchema, buildBreadcrumbSchema } from "@/lib/seo";
import { insights } from "@/lib/analytics";
import InsightsFilters from "@/components/insights/InsightsFilters";
import FeaturedInsights from "@/components/insights/FeaturedInsights";
import InsightsCard from "@/components/insights/InsightsCard";
import BrowseByExpertise from "@/components/insights/BrowseByExpertise";
import MethodologySection from "@/components/insights/MethodologySection";
import InsightsConversion from "@/components/insights/InsightsConversion";
import {
  disciplines,
  featuredInsightSlugs,
  getDisciplineForCategory,
  isPublicPost,
  matchesInsightQuery,
  MAX_FEATURED_INSIGHTS,
  sortInsights,
  type InsightsSort,
} from "@/lib/insights/disciplines";

const serviceLinkFor = (post: BlogPost) =>
  categoryServiceLinks[post.category]?.link || "/contact";

export default function Insights() {
  const [params, setParams] = useSearchParams();

  const query = params.get("q") ?? "";
  const disciplineParam = params.get("discipline") ?? "all";
  const topic = params.get("topic") ?? "all";
  const author = params.get("author") ?? "all";
  const sortParam = params.get("sort");
  const sort: InsightsSort =
    sortParam === "newest" || sortParam === "oldest" ? sortParam : "updated";

  // An unknown discipline in the URL falls back to "all" rather than showing
  // an empty directory.
  const discipline =
    disciplineParam === "all" ||
    disciplines.some((item) => item.id === disciplineParam)
      ? disciplineParam
      : "all";

  const published = useMemo(
    () => blogPosts.filter((post) => isPublicPost(post)),
    [],
  );

  const authors = useMemo(
    () =>
      Array.from(new Set(published.map((post) => getPostAuthor(post)))).sort(),
    [published],
  );

  const articleCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const post of published) {
      const name = getPostAuthor(post);
      counts[name] = (counts[name] ?? 0) + 1;
    }
    return counts;
  }, [published]);

  const disciplineCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const post of published) {
      const match = getDisciplineForCategory(post.category);
      if (match) counts[match.id] = (counts[match.id] ?? 0) + 1;
    }
    return counts;
  }, [published]);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const post of published) {
      counts[post.category] = (counts[post.category] ?? 0) + 1;
    }
    return counts;
  }, [published]);

  const filtered = useMemo(() => {
    const matches = published.filter((post) => {
      if (discipline !== "all") {
        const match = getDisciplineForCategory(post.category);
        if (!match || match.id !== discipline) return false;
      }
      if (topic !== "all" && post.category !== topic) return false;
      if (author !== "all" && getPostAuthor(post) !== author) return false;
      return matchesInsightQuery(post, query, getPostAuthor(post));
    });
    return sortInsights(matches, sort);
  }, [published, discipline, topic, author, query, sort]);

  const hasFilters =
    query.trim().length > 0 ||
    discipline !== "all" ||
    topic !== "all" ||
    author !== "all" ||
    sort !== "updated";

  // Featured articles are editorial picks, so they only appear on the
  // unfiltered directory and never duplicate a card in the grid below.
  const featured = useMemo(() => {
    if (hasFilters) return [];
    return featuredInsightSlugs
      .map((slug) => published.find((post) => post.slug === slug))
      .filter((post): post is BlogPost => Boolean(post))
      .slice(0, MAX_FEATURED_INSIGHTS);
  }, [published, hasFilters]);

  const featuredSlugs = new Set(featured.map((post) => post.slug));
  const gridPosts = featured.length
    ? filtered.filter((post) => !featuredSlugs.has(post.slug))
    : filtered;

  const setParam = (key: string, value: string, fallback = "all") => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const clearAll = () => setParams(new URLSearchParams(), { replace: true });

  return (
    <>
      <SEOHead
        title="Business Insights & Expert Perspectives | YMBS"
        description="Explore expert guidance on business operations, technology, strategic communications and fractional leadership from Yellow Mountain Business Solutions."
        canonical="/insights"
        schemaJson={[
          buildBlogIndexSchema(published),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
        ]}
      />

      <section className="bg-dark-section px-6 pb-12 pt-28 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            YMBS Knowledge Center
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
            Business Insights &amp; Expert Perspectives
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300">
            Practical guidance on business operations, technology, strategic
            communications and fractional leadership — from the professionals
            who help organizations navigate these challenges every day.
          </p>
        </div>
      </section>

      <div className="bg-dark-section px-6 pb-20 text-white">
        <div className="mx-auto max-w-6xl space-y-12">
          {featured.length > 0 && (
            <FeaturedInsights
              posts={featured}
              getServiceLink={serviceLinkFor}
              onAuthorClick={(post) =>
                insights.authorClick(post.slug, getPostAuthor(post))
              }
              onServiceClick={(post) =>
                insights.serviceClick(post.slug, serviceLinkFor(post))
              }
            />
          )}

          <section aria-labelledby="all-insights-heading" className="space-y-6">
            <h2
              id="all-insights-heading"
              className="text-sm font-bold uppercase tracking-[0.18em] text-primary"
            >
              All insights
            </h2>

            <InsightsFilters
              query={query}
              discipline={discipline}
              topic={topic}
              author={author}
              sort={sort}
              authors={authors}
              disciplineCounts={disciplineCounts}
              topicCounts={topicCounts}
              resultCount={filtered.length}
              totalCount={published.length}
              hasFilters={hasFilters}
              onQueryChange={(value) => setParam("q", value, "")}
              onDisciplineChange={(value) => setParam("discipline", value)}
              onTopicChange={(value) => setParam("topic", value)}
              onAuthorChange={(value) => setParam("author", value)}
              onSortChange={(value) => setParam("sort", value, "updated")}
              onClear={clearAll}
            />

            {gridPosts.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-white/5 p-10 text-center">
                <h3 className="text-lg font-bold text-white">
                  No articles match those filters
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Try a broader search term, or clear the filters to see the
                  full library.
                </p>
                <Button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 rounded-full bg-primary font-bold text-black hover:bg-primary/90"
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gridPosts.map((post) => (
                  <InsightsCard
                    key={post.slug}
                    post={post}
                    serviceLink={serviceLinkFor(post)}
                    onAuthorClick={() =>
                      insights.authorClick(post.slug, getPostAuthor(post))
                    }
                    onServiceClick={() =>
                      insights.serviceClick(post.slug, serviceLinkFor(post))
                    }
                  />
                ))}
              </div>
            )}
          </section>

          <BrowseByExpertise articleCounts={articleCounts} />
          <MethodologySection />
          <InsightsConversion />
        </div>
      </div>
    </>
  );
}
