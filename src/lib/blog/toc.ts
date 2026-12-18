import type { ContentBlock } from "./contentBlocks";

export interface TocEntry {
  id: string;
  text: string;
  /** Index of the H2 block this entry anchors to, so the renderer can match. */
  blockIndex: number;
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
 *
 * `blockIndex` is carried through so the renderer can attach the matching id to
 * the heading it came from — the TOC and the anchors are then guaranteed to
 * agree even when two headings share the same text.
 */
export function buildToc(blocks: ContentBlock[]): TocEntry[] {
  const seen = new Map<string, number>();
  const entries: TocEntry[] = [];

  blocks.forEach((block, blockIndex) => {
    if (block.type !== "h2") return;
    const base = headingId(block.text);
    if (!base) return;

    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    entries.push({
      id: count === 0 ? base : `${base}-${count + 1}`,
      text: block.text,
      blockIndex,
    });
  });

  return entries;
}
