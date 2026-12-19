/**
 * Editorial lifecycle status for an article.
 *
 * - `published`       — live and indexable
 * - `scheduled`       — approved, not yet indexable until `scheduledDate` passes
 * - `draft`           — in progress, never rendered
 * - `requires-review` — live but flagged for editorial review
 * - `archived`        — retained for history, removed from the index
 */
export type PostStatus =
  "published" | "scheduled" | "draft" | "requires-review" | "archived";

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
  /**
   * ORIGINAL publication date. This is the date the article first appeared
   * publicly and must never be changed by a later rewrite — see `updated`.
   */
  date: string;
  /**
   * Last substantive revision date. Set only when the body copy actually
   * changed in a way a reader would notice. Drives `dateModified` in
   * structured data and the visible "Updated" line.
   */
  updated?: string;
  /**
   * Scheduled publication date (ISO 8601). Only meaningful for
   * `status: "scheduled"`; the article stays out of the index until it passes.
   */
  scheduledDate?: string;
  /** Last editorial review date, whether or not the body changed. */
  lastReviewed?: string;
  /** Editorial lifecycle status. Defaults to `published`. */
  status?: PostStatus;
  excerpt: string;
  image: string;
  /** Descriptive alt text for the featured image. Falls back to `title`. */
  imageAlt?: string;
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
  /**
   * Downloadable companion document (worksheet, checklist, guide) rendered
   * between the body copy and the next-step CTA. Only set when the file is
   * actually published — never link to a document that does not exist.
   */
  resource?: {
    title: string;
    description: string;
    href: string;
    format?: string;
    pages?: number;
  };
}
