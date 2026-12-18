/**
 * SEO helpers for YMBS.
 *
 * Per-page <title>, <meta description>, canonical, Open Graph, and Twitter
 * Card tags are managed declaratively by the <SEOHead> component
 * (react-helmet-async). The helpers below build JSON-LD schema objects for
 * blog articles and the blog index so those pages can pass them to <SEOHead>.
 */

const SITE_URL = "https://ymbs.pro";

const ORG = {
  "@type": "Organization",
  name: "Yellow Mountain Business Solutions",
  alternateName: "YMBS",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  description:
    "YMBS is an integrated consulting firm specializing in operations, technology, communications, and leadership for nonprofits, law firms, and mission-driven organizations.",
};

interface ArticleSeoOptions {
  title: string;
  description: string;
  canonicalPath: string; // e.g. /insights/my-article
  image?: string;
  author?: string;
  /**
   * "Organization" for content published under the YMBS editorial byline.
   * Individual team members are only credited when their authorship has been
   * explicitly approved (see `authorApproved` in src/lib/blogPosts.ts).
   */
  authorType?: "Person" | "Organization";
  datePublished?: string;
  dateModified?: string;
}

/**
 * Builds the Article JSON-LD schema for a blog/insights article. All URLs
 * point to the canonical ymbs.pro version so the blog.ymbs.pro subdomain does
 * not create duplicate indexable pages. Pass the returned object to <SEOHead>
 * via the schemaJson prop.
 */
export function buildArticleSchema(opts: ArticleSeoOptions) {
  const canonicalUrl = `${SITE_URL}${opts.canonicalPath}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    url: canonicalUrl,
    image: opts.image ? [opts.image] : undefined,
    author: opts.author
      ? opts.authorType === "Organization"
        ? { "@type": "Organization", name: opts.author, url: SITE_URL }
        : {
            "@type": "Person",
            name: opts.author,
            url: `${SITE_URL}/team`,
          }
      : undefined,
    publisher: {
      ...ORG,
      "@type": "Organization",
      logo: {
        "@type": "ImageObject",
        url: "https://assets.cdn.filesafe.space/Qox9LgP4rnP1Zvis428l/media/6a834be399074f5ef633b4a6.svg",
      },
    },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified || opts.datePublished,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };
}

/**
 * Builds the WebPage JSON-LD schema for the blog/insights index page.
 * Canonical is /insights on ymbs.pro (the single blog hub).
 */
/**
 * Builds a BreadcrumbList schema for a page. Mirrors the visible breadcrumb
 * trail so structured data never claims a path the page does not show.
 */
export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/**
 * CollectionPage + ItemList for the Insights directory.
 *
 * Pass the posts actually rendered on the page so the list matches the visible
 * cards. An ItemList that names articles a visitor cannot see is a schema
 * mismatch, so this is only called with the full published set.
 */
export function buildBlogIndexSchema(
  posts: Array<{ title: string; slug: string }> = [],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Insights & Resources | YMBS",
    description:
      "Practical insights on operations, technology, communications, leadership, and organizational growth for leaders who need clear next steps—not consulting jargon.",
    url: `${SITE_URL}/insights`,
    isPartOf: { ...ORG, "@type": "Organization" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: `${SITE_URL}/insights/${post.slug}`,
      })),
    },
  };
}

/**
 * Builds FAQPage schema from questions that are also rendered visibly on the
 * page. Never call this with copy that a visitor cannot read — Google requires
 * the marked-up answer to match the visible answer.
 */
export function buildFaqSchema(faq: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
