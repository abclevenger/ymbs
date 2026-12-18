import { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, Clock, Calendar } from "lucide-react";
import {
  blogPosts,
  getPostAuthor,
  getPostAuthorLink,
  categoryServiceLinks,
} from "@/lib/blogPosts";
import { parseContentBlocks } from "@/lib/blog/contentBlocks";
import { getPostReadTime } from "@/lib/blog/readTime";
import { buildArticleSchema, buildBreadcrumbSchema } from "@/lib/seo";
import { resolveArticleSlugRedirect } from "@/lib/redirects";
import SEOHead from "@/components/SEOHead";
import NotFound from "./NotFound";

/** Shared heading treatment for in-article H2/H3 blocks. */
const H2_STYLE = { fontFamily: "'Playfair Display', Georgia, serif" };

export default function InsightsArticle() {
  const { slug } = useParams<{ slug: string }>();

  const post = blogPosts.find((p) => p.slug === slug);

  // A renamed article keeps resolving: the edge layer issues the 301, and this
  // client-side fallback covers hosts that ignore redirect configuration.
  const renamedSlug = slug ? resolveArticleSlugRedirect(slug) : null;

  // Canonical path is always /insights/:slug
  const canonicalPath = post ? `/insights/${post.slug}` : "/insights";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (renamedSlug) window.location.replace(`/insights/${renamedSlug}`);
  }, [renamedSlug]);

  const blocks = useMemo(
    () => (post ? parseContentBlocks(post.content) : []),
    [post],
  );

  // Renamed article — render a noindex redirect screen instead of a soft 404.
  if (renamedSlug) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B1D33] text-white">
        <p className="text-white/60">Redirecting…</p>
      </div>
    );
  }

  if (!post) return <NotFound />;

  /**
   * Curated related slugs win when the author supplied them; otherwise fall
   * back to same-category posts so the section is never empty.
   */
  const curated = (post.relatedSlugs ?? [])
    .map((s) => blogPosts.find((p) => p.slug === s))
    .filter(
      (p): p is NonNullable<typeof p> => Boolean(p) && p!.slug !== post.slug,
    );

  const relatedPosts =
    curated.length > 0
      ? curated.slice(0, 2)
      : blogPosts
          .filter((p) => p.category === post.category && p.slug !== post.slug)
          .slice(0, 2);

  const service = categoryServiceLinks[post.category];

  return (
    <div className="flex flex-col min-h-screen">
      <SEOHead
        title={post.seoTitle || `${post.title} | YMBS Blog`}
        description={post.metaDescription || post.excerpt}
        canonical={canonicalPath}
        ogImage={post.image}
        ogType="article"
        schemaJson={[
          buildArticleSchema({
            title: post.title,
            description: post.metaDescription || post.excerpt,
            canonicalPath,
            image: post.image,
            author: getPostAuthor(post),
            authorType: "Organization",
            datePublished: post.date,
            dateModified: post.date,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: post.title, path: canonicalPath },
          ]),
        ]}
      />
      {/* Hero */}
      <section className="bg-dark-section text-white pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,160,23,0.12),transparent)]"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:gap-3 transition-all mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Insights
          </Link>
          <span className="text-xs font-bold text-primary uppercase tracking-wider mb-4 block">
            {post.category}
          </span>
          <h1
            className="text-3xl md:text-5xl font-bold mb-6 text-balance leading-tight"
            style={H2_STYLE}
          >
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
            <Link
              to={getPostAuthorLink(post)}
              className="text-primary font-medium hover:underline"
            >
              By {getPostAuthor(post)}
            </Link>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {getPostReadTime(post)}
            </span>
            {post.updated && (
              <span className="flex items-center gap-1.5">
                Reviewed {post.updated}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Featured image */}
      <div className="max-w-3xl mx-auto px-6 -mt-12 relative z-20">
        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-zinc-200 shadow-xl">
          <img
            src={post.image}
            alt={post.imageAlt || post.title}
            width={1200}
            height={675}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article body */}
      <article className="py-16 bg-light-section">
        <div className="max-w-3xl mx-auto px-6">
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <div className="mb-10 rounded-2xl border border-primary/25 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4">
                Key takeaways
              </h2>
              <ul className="space-y-3">
                {post.keyTakeaways.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-base text-zinc-700 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="space-y-6">
            {blocks.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={i}
                    className="text-2xl md:text-3xl font-bold text-[#1A2433] pt-6 tracking-tight"
                    style={H2_STYLE}
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "h3") {
                return (
                  <h3
                    key={i}
                    className="text-xl font-bold text-[#1A2433] pt-2"
                    style={H2_STYLE}
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === "ul") {
                return (
                  <ul key={i} className="space-y-2 pl-1">
                    {block.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-lg text-zinc-700 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === "ol") {
                return (
                  <ol key={i} className="space-y-2 pl-1">
                    {block.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-lg text-zinc-700 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-sm font-bold text-primary"
                        >
                          {j + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                );
              }

              // First paragraph gets the editorial lede treatment.
              const isLede = i === 0;
              return (
                <p
                  key={i}
                  className="text-lg text-zinc-700 leading-relaxed"
                  style={
                    isLede
                      ? {
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontSize: "1.35rem",
                          color: "#1A2433",
                        }
                      : undefined
                  }
                >
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* In-article CTA + secondary link */}
          {(post.cta || post.secondaryLink) && (
            <div className="mt-12 rounded-2xl border border-primary/25 bg-white p-8 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-3">
                Next step
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {post.cta && (
                  <Link to={post.cta.link}>
                    <Button className="bg-primary text-black hover:bg-primary/90 font-bold rounded-full px-7 h-12">
                      {post.cta.label}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                )}
                {post.secondaryLink && (
                  <Link
                    to={post.secondaryLink.link}
                    className="text-[#1A2433] font-semibold inline-flex items-center gap-2 hover:text-primary hover:gap-3 transition-all"
                  >
                    {post.secondaryLink.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* Author + service CTA */}
          <div className="mt-16 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                {getPostAuthor(post).charAt(0)}
              </div>
              <div>
                <Link
                  to={getPostAuthorLink(post)}
                  className="text-[#1A2433] font-bold hover:text-primary transition-colors"
                >
                  {getPostAuthor(post)}
                </Link>
                <p className="text-sm text-zinc-500">
                  {post.authorApproved ? "YMBS Advisor" : "YMBS Editorial Team"}
                </p>
              </div>
            </div>
            {service && (
              <Link to={service.link}>
                <Button
                  variant="outline"
                  className="font-bold rounded-full border-primary text-primary hover:bg-primary hover:text-black transition-all"
                >
                  Explore {service.label}{" "}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            )}
            <Link to="/assessments">
              <Button
                variant="ghost"
                className="font-semibold rounded-full text-zinc-500 hover:text-primary transition-all"
              >
                Find the real problem <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </article>

      {/* Related articles */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-white border-t border-zinc-200">
          <div className="max-w-7xl mx-auto px-6">
            <h2
              className="text-2xl md:text-3xl font-bold mb-10 text-[#1A2433] text-center"
              style={H2_STYLE}
            >
              Related articles
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  to={`/insights/${rp.slug}`}
                  className="flex flex-col bg-white rounded-2xl border border-zinc-200 overflow-hidden group hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={rp.image}
                      alt={rp.imageAlt || rp.title}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider mb-3">
                      {rp.category}
                    </span>
                    <h3
                      className="text-lg font-bold mb-2 group-hover:text-primary transition-colors text-[#1A2433]"
                      style={H2_STYLE}
                    >
                      {rp.title}
                    </h3>
                    <p className="text-zinc-600 text-sm leading-relaxed flex-grow">
                      {rp.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 bg-dark-section relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(212,160,23,0.15),transparent)]"></div>
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2
            className="text-3xl md:text-4xl font-bold mb-6 text-white"
            style={H2_STYLE}
          >
            Want help applying this to your organization?
          </h2>
          <p className="text-lg text-zinc-400 mb-10 max-w-xl mx-auto">
            Get clarity. We'll help identify what's broken and tell you what
            we'd do next.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-primary text-black hover:bg-primary/90 font-bold px-10 h-14 text-base rounded-full btn-glow transition-all hover:-translate-y-1"
            >
              Get Clarity
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
