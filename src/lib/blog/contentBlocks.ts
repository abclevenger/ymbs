/**
 * Content block parser for blog/insights article bodies.
 *
 * Article bodies are stored as an ordered array of strings so the source stays
 * readable and diffable. A small subset of lightweight markers is supported:
 *
 *   "## Heading"   → h2
 *   "### Heading"  → h3
 *   "- item"       → unordered list item (consecutive items group)
 *   "1. item"      → ordered list item (consecutive items group)
 *   anything else  → paragraph
 *
 * Parsing happens at render time so the stored copy remains plain, portable
 * text. Nothing here interprets HTML — output is always plain text that React
 * escapes, which keeps the article body free of injection risk.
 */

export type ContentBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "p"; text: string };

const H2 = /^##\s+(.*)$/;
const H3 = /^###\s+(.*)$/;
const BULLET = /^[-•]\s+(.*)$/;
const ORDERED = /^\d+[.)]\s+(.*)$/;

/** Strip a leading marker and trim, returning null when the line is blank. */
function clean(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function parseContentBlocks(content: string[]): ContentBlock[] {
  const blocks: ContentBlock[] = [];

  for (const raw of content) {
    const line = clean(raw);
    if (!line) continue;

    const h3 = line.match(H3);
    if (h3) {
      const text = clean(h3[1]);
      if (text) blocks.push({ type: "h3", text });
      continue;
    }

    const h2 = line.match(H2);
    if (h2) {
      const text = clean(h2[1]);
      if (text) blocks.push({ type: "h2", text });
      continue;
    }

    const bullet = line.match(BULLET);
    if (bullet) {
      const text = clean(bullet[1]);
      if (!text) continue;
      const last = blocks[blocks.length - 1];
      if (last && last.type === "ul") last.items.push(text);
      else blocks.push({ type: "ul", items: [text] });
      continue;
    }

    const ordered = line.match(ORDERED);
    if (ordered) {
      const text = clean(ordered[1]);
      if (!text) continue;
      const last = blocks[blocks.length - 1];
      if (last && last.type === "ol") last.items.push(text);
      else blocks.push({ type: "ol", items: [text] });
      continue;
    }

    blocks.push({ type: "p", text: line });
  }

  return blocks;
}

/**
 * Plain-text projection of an article body. Used for word counts and for
 * crawler-facing summaries where markup would be noise.
 */
export function contentToPlainText(content: string[]): string {
  return parseContentBlocks(content)
    .map((block) =>
      block.type === "ul" || block.type === "ol"
        ? block.items.join(" ")
        : block.text,
    )
    .join(" ");
}
