import { Link } from "react-router-dom";
import { ArrowRight, Clock, Star } from "lucide-react";
import type { BlogPost } from "@/lib/blog/types";
import { getPostAuthor, getPostAuthorLink } from "@/lib/blogPosts";
import { getPostReadTime } from "@/lib/blog/readTime";

interface FeaturedInsightsProps {
  posts: BlogPost[];
  getServiceLink: (post: BlogPost) => string;
  onAuthorClick?: (post: BlogPost) => void;
  onServiceClick?: (post: BlogPost) => void;
}

/**
 * Editorially selected articles. Rendered only when no filters are active, and
 * the main grid excludes these slugs so nothing appears twice on the page.
 */
export default function FeaturedInsights({
  posts,
  getServiceLink,
  onAuthorClick,
  onServiceClick,
}: FeaturedInsightsProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="featured-insights-heading" className="space-y-6">
      <div className="flex items-center gap-2">
        <Star aria-hidden="true" className="h-4 w-4 text-primary" />
        <h2
          id="featured-insights-heading"
          className="text-sm font-bold uppercase tracking-[0.18em] text-primary"
        >
          Featured insights
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          const author = getPostAuthor(post);
          const dateLabel = post.updated
            ? `Updated ${post.updated}`
            : post.date;
          const serviceLink = getServiceLink(post);

          return (
            <article
              key={post.slug}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-primary/40 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/70 hover:shadow-md"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="font-bold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <span className="text-muted-foreground">{dateLabel}</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock aria-hidden="true" className="h-3 w-3" />
                    {/* getPostReadTime already returns "N min read" — never append the unit. */}
                    {getPostReadTime(post)}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold leading-snug text-[#0B1D33]">
                  <Link
                    to={`/insights/${post.slug}`}
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-5 text-sm">
                  <Link
                    to={getPostAuthorLink(post)}
                    onClick={() => onAuthorClick?.(post)}
                    className="relative z-10 text-primary hover:underline"
                  >
                    {author}
                  </Link>
                  <Link
                    to={serviceLink}
                    onClick={() => onServiceClick?.(post)}
                    className="relative z-10 flex items-center gap-1 text-xs font-medium text-primary hover:gap-2"
                  >
                    Related service
                    <ArrowRight aria-hidden="true" className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
