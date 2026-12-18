import { Link } from "react-router-dom";
import {
  parseContentBlocks,
  parseInline,
  type ContentBlock,
  type InlineSegment,
} from "@/lib/blog/contentBlocks";
import { cn } from "@/lib/utils";

const H2_STYLE = { fontFamily: "'Playfair Display', Georgia, serif" };

const LINK_CLASS =
  "text-primary font-semibold underline decoration-primary/40 underline-offset-2 hover:decoration-primary";

/** Render inline text, turning `[label](url)` into router or external links. */
function Inline({ text }: { text: string }) {
  const segments: InlineSegment[] = parseInline(text);
  if (segments.length === 1 && segments[0].type === "text") {
    return <>{segments[0].value}</>;
  }
  return (
    <>
      {segments.map((segment, i) =>
        segment.type === "text" ? (
          <span key={i}>{segment.value}</span>
        ) : segment.href.startsWith("/") ? (
          <Link key={i} to={segment.href} className={LINK_CLASS}>
            {segment.value}
          </Link>
        ) : (
          <a
            key={i}
            href={segment.href}
            className={LINK_CLASS}
            target="_blank"
            rel="noopener noreferrer"
          >
            {segment.value}
          </a>
        ),
      )}
    </>
  );
}

function Table({ block }: { block: Extract<ContentBlock, { type: "table" }> }) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-left text-base">
        <thead>
          <tr className="border-b-2 border-primary/30">
            {block.head.map((cell, i) => (
              <th
                key={i}
                scope="col"
                className="px-3 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#1A2433]"
              >
                <Inline text={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, i) => (
            <tr key={i} className="border-b border-zinc-200 align-top">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-3 text-zinc-700 leading-relaxed">
                  <Inline text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Shared article body renderer. Both `/insights/:slug` and the legacy
 * `/blog/:slug` route use this so the two can never drift apart.
 */
export function ArticleBody({
  content,
  className,
}: {
  content: string[];
  className?: string;
}) {
  const blocks = parseContentBlocks(content);

  return (
    <div className={cn("space-y-6", className)}>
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
                  <span>
                    <Inline text={item} />
                  </span>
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
                  <span>
                    <Inline text={item} />
                  </span>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "callout") {
          return (
            <aside
              key={i}
              className="rounded-xl border-l-4 border-primary bg-primary/5 px-5 py-4 text-base text-[#1A2433] leading-relaxed"
            >
              <Inline text={block.text} />
            </aside>
          );
        }

        if (block.type === "table") {
          return <Table key={i} block={block} />;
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
            <Inline text={block.text} />
          </p>
        );
      })}
    </div>
  );
}
