export interface BlogPost {
  slug: string;
  title: string;
  /** SEO <title> override. Falls back to `${title} | YMBS Blog`. */
  seoTitle?: string;
  /** Meta description override. Falls back to `excerpt`. */
  metaDescription?: string;
  category: string;
  /**
   * Original attribution, kept as source material so an approved byline can be
   * restored later. It is NOT rendered unless `authorApproved` is true — see
   * getPostAuthor().
   */
  author: string;
  /** Set to true only once the named advisor has approved the byline. */
  authorApproved?: boolean;
  date: string;
  excerpt: string;
  image: string;
  /** Descriptive alt text for the featured image. Falls back to `title`. */
  imageAlt?: string;
  readTime: string;
  /**
   * Body blocks, rendered in order:
   *   "## Heading"  → H2
   *   "### Heading" → H3
   *   "- item"      → bullet list item (consecutive items group into one list)
   *   "1. item"     → numbered list item (consecutive items group into one list)
   *   anything else → paragraph
   */
  content: string[];
  /** Primary in-article CTA. Falls back to the category service link. */
  cta?: { label: string; link: string };
  /** Optional secondary in-article link. */
  secondaryLink?: { label: string; link: string };
  /** Curated related article slugs. Falls back to same-category posts. */
  relatedSlugs?: string[];
}
