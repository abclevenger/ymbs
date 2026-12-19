import { ArrowUpRight, Download, FileText } from "lucide-react";

/**
 * Companion resource attached to an article — a worksheet, checklist or guide
 * the reader can take away.
 *
 * Rendered as a plain anchor rather than a button so it works without
 * JavaScript, exposes the file type to assistive technology, and can be
 * opened, saved or printed by the browser's own PDF handling.
 */
export interface ArticleResourceData {
  /** Human title of the document, e.g. "AI Readiness Check". */
  title: string;
  /** One line describing what the reader gets and how to use it. */
  description: string;
  /** Absolute URL to the file. */
  href: string;
  /** File format shown to the reader, e.g. "PDF". */
  format?: string;
  /** Approximate page count, shown when known. */
  pages?: number;
}

interface ArticleResourceProps {
  resource: ArticleResourceData;
}

/**
 * One resource per article, so the heading id is fixed. If a second resource
 * is ever supported, derive the id from the title instead.
 */
export const ArticleResource = ({ resource }: ArticleResourceProps) => {
  const { title, description, href, format = "PDF", pages } = resource;
  const meta = pages ? `${format} · ${pages} pages` : format;

  return (
    <aside
      aria-labelledby="article-resource-heading"
      className="mt-12 rounded-2xl border border-primary/25 bg-card p-6 md:p-8 shadow-sm"
    >
      <p className="eyebrow text-primary mb-3">Companion resource</p>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span
          aria-hidden="true"
          className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
        >
          <FileText className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <h2
            id="article-resource-heading"
            className="font-display text-xl md:text-2xl font-semibold text-foreground"
          >
            {title}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{meta}</p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Download aria-hidden="true" className="h-4 w-4" />
            Download the {format}
            <span className="sr-only"> — {title} (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </aside>
  );
};
