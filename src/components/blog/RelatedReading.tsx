/**
 * RelatedReading — compact "related reading" list linking a service page to
 * published Insights articles.
 *
 * Slugs are resolved against the blog registry, so an unpublished or renamed
 * slug silently drops out instead of producing a dead link.
 */

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blogPosts";

interface RelatedReadingProps {
  slugs: string[];
  heading?: string;
  /** Section background: light (cream) or white. */
  tone?: "light" | "white";
}

export default function RelatedReading({
  slugs,
  heading = "Related reading",
  tone = "white",
}: RelatedReadingProps) {
  const posts = slugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (posts.length === 0) return null;

  return (
    <section
      className={`py-16 md:py-20 border-t border-border ${
        tone === "light" ? "bg-light-section" : "bg-background"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <h2
          className="text-2xl md:text-3xl font-bold mb-8 text-foreground"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {heading}
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/insights/${post.slug}`}
                className="group flex flex-col h-full rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  {post.category}
                </span>
                <span
                  className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {post.title}
                </span>
                <span className="text-sm text-muted-foreground leading-relaxed flex-grow">
                  {post.excerpt}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">
                  Read article
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
