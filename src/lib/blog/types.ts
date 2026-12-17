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
  /**
   * Optional named reviewer. Only set when that person has actually reviewed
   * the article — never inferred from their subject-matter expertise.
   */
  reviewer?: string;
  date: string;
  /** Human-readable last-reviewed date, e.g. "Dec 17, 2026". */
  updated?: string;
  excerpt: string;
  image: string;
  /** Descriptive alt text for the featured image. Falls back to `title`. */
  imageAlt?: string;
  /**
   * Display reading time. Optional — when omitted it is derived from the body
   * by getPostReadTime() so new articles cannot drift out of sync.
   */
  readTime?: string;
  /**
   * Body blocks, rendered in order:
   *   "## Heading"  → H2
   *   "### Heading" → H3
   *   "- item"      → bullet list item (consecutive items group into one list)
   *   "1. item"     → numbered list item (consecutive items group into one list)
   *   anything else → paragraph
   */
  content: string[];
  /** Short answer-first summary rendered above the body. */
  keyTakeaways?: string[];
  /**
   * Questions answered in the visible body copy. Rendered as an accessible
   * disclosure list and mirrored into FAQPage structured data.
   */
  faq?: { q: string; a: string }[];
  /** Primary in-article CTA. Falls back to the category service link. */
  cta?: { label: string; link: string };
  /** Optional secondary in-article link. */
  secondaryLink?: { label: string; link: string };
  /** Curated related article slugs. Falls back to same-category posts. */
  relatedSlugs?: string[];
}
