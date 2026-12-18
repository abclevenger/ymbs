import type { ContentBlock } from "./contentBlocks";

export interface TocEntry {
  id: string;
  text: string;
}

/** URL-safe anchor id from a heading's text. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

/**
 * Table-of-contents entries for an article, derived from its H2 blocks.
 * Duplicate headings get a numeric suffix so anchors stay unique.
 */
export function buildToc(blocks: ContentBlock[]): TocEntry[] {
  const seen = new Map<string, number>();
  const entries: TocEntry[] = [];

  for (const block of blocks) {
    if (block.type !== "h2") continue;
    const base = headingId(block.text);
    if (!base) continue;

    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    entries.push({
      id: count === 0 ? base : `${base}-${count + 1}`,
      text: block.text,
    });
  }

  return entries;
}
