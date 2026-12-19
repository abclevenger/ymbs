import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blog/types";
import { getPostAuthor, getPostAuthorLink } from "@/lib/blogPosts";
import { getPostReadTime } from "@/lib/blog/readTime";
import { insightExperts } from "@/lib/insights/disciplines";

interface InsightsCardProps {
  post: BlogPost;
  serviceLink: string;
  onAuthorClick?: () => void;
  onServiceClick?: () => void;
}

/**
 * A single article card.
 *
 * The title link is stretched across the card so the whole card is clickable,
 * while the author and service links sit above it on their own layer. That
 * keeps one tab stop per destination instead of nesting anchors.
 */
export default function InsightsCard({
  post,
  serviceLink,
  onAuthorClick,
  onServiceClick,
}: InsightsCardProps) {
  const author = getPostAuthor(post);
  // Cards show the publication date so the directory reads as a real editorial
  // history. The "Updated" date is a revision signal and belongs on the article
  // page, not on every card in the grid.
  const dateLabel = post.date;
  // Only verified advisors have a photo; the editorial byline has none.
  const authorPhoto = insightExperts.find(
    (expert) => expert.name === author,
  )?.photo;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E3DFD4] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md">
      <div className="h-44 overflow-hidden">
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
          <span className="text-[#3D4757]">{dateLabel}</span>
          <span className="flex items-center gap-1 text-[#3D4757]">
            <Clock aria-hidden="true" className="h-3 w-3" />
            {/* getPostReadTime already returns "N min read" — never append the unit. */}
            {getPostReadTime(post)}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-[#0B1D33]">
          <Link
            to={`/insights/${post.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#3D4757]">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-5 text-sm">
          <Link
            to={getPostAuthorLink(post)}
            onClick={onAuthorClick}
            className="relative z-10 flex items-center gap-2 text-primary hover:underline"
          >
            {authorPhoto && (
              <img
                src={authorPhoto}
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
                className="h-6 w-6 rounded-full object-cover"
              />
            )}
            {author}
          </Link>
          <Link
            to={serviceLink}
            onClick={onServiceClick}
            className="relative z-10 flex items-center gap-1 text-xs font-medium text-primary hover:gap-2"
          >
            Related service
            <ArrowRight aria-hidden="true" className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
