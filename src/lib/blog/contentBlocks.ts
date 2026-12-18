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
 *   "> text"       → callout / note block
 *   "| a | b |"    → table row (consecutive rows group; first row is the header)
 *   anything else  → paragraph
 *
 * Inline links use `[label](url)` inside any text block. Internal links are
 * rendered with the router; external links open in a new tab with
 * `rel="noopener noreferrer"`.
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
  | { type: "callout"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "p"; text: string };

export type InlineSegment =
  | { type: "text"; value: string }
  | { type: "link"; value: string; href: string };

const H2 = /^##\s+(.*)$/;
const H3 = /^###\s+(.*)$/;
const BULLET = /^[-•]\s+(.*)$/;
const ORDERED = /^\d+[.)]\s+(.*)$/;
const CALLOUT = /^>\s+(.*)$/;
const TABLE_ROW = /^\|(.*)\|$/;

/** Strip a leading marker and trim, returning null when the line is blank. */
function clean(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** Split a pipe-delimited table row into trimmed cells. */
function splitRow(line: string): string[] {
  const match = line.match(TABLE_ROW);
  const body = match ? match[1] : line;
  return body.split("|").map((cell) => cell.trim());
}

/** True when every cell is a markdown-style separator (`---`, `:--:`). */
function isSeparatorRow(cells: string[]): boolean {
  return cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));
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

    if (TABLE_ROW.test(line)) {
      const cells = splitRow(line);
      if (isSeparatorRow(cells)) continue;
      const last = blocks[blocks.length - 1];
      if (last && last.type === "table") last.rows.push(cells);
      else blocks.push({ type: "table", head: cells, rows: [] });
      continue;
    }

    const callout = line.match(CALLOUT);
    if (callout) {
      const text = clean(callout[1]);
      if (text) blocks.push({ type: "callout", text });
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

const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Split text into plain and linked segments. Only `http(s)` and site-relative
 * URLs are accepted; anything else (javascript:, data:, mailto: with odd
 * payloads) is left as literal text so a malformed reference can never become
 * an active link.
 */
export function parseInline(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_LINK)) {
    const [full, label, href] = match;
    const index = match.index ?? 0;
    if (!/^(https?:\/\/|\/)/i.test(href)) continue;

    if (index > cursor) {
      segments.push({ type: "text", value: text.slice(cursor, index) });
    }
    segments.push({ type: "link", value: label, href });
    cursor = index + full.length;
  }

  if (cursor < text.length) {
    segments.push({ type: "text", value: text.slice(cursor) });
  }

  return segments.length > 0 ? segments : [{ type: "text", value: text }];
}

/** Strip inline link markup, keeping the visible label. */
function stripInline(text: string): string {
  return text.replace(INLINE_LINK, (_full, label: string) => label);
}

/**
 * Plain-text projection of an article body. Used for word counts and for
 * crawler-facing summaries where markup would be noise.
 */
export function contentToPlainText(content: string[]): string {
  return parseContentBlocks(content)
    .map((block) => {
      if (block.type === "ul" || block.type === "ol") {
        return block.items.map(stripInline).join(" ");
      }
      if (block.type === "table") {
        return [block.head, ...block.rows]
          .flat()
          .map(stripInline)
          .join(" ");
      }
      return stripInline(block.text);
    })
    .join(" ");
}
