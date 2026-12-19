import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  disciplines,
  insightSortOptions,
  type InsightsSort,
} from "@/lib/insights/disciplines";

interface InsightsFiltersProps {
  query: string;
  discipline: string;
  topic: string;
  author: string;
  sort: InsightsSort;
  authors: string[];
  disciplineCounts: Record<string, number>;
  topicCounts: Record<string, number>;
  resultCount: number;
  totalCount: number;
  hasFilters: boolean;
  onQueryChange: (value: string) => void;
  onDisciplineChange: (value: string) => void;
  onTopicChange: (value: string) => void;
  onAuthorChange: (value: string) => void;
  onSortChange: (value: InsightsSort) => void;
  onClear: () => void;
}

const selectClass =
  "h-11 rounded-full border border-[#D9D4C7] bg-white px-4 text-sm text-[#1A2433] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F3EF]";

export default function InsightsFilters({
  query,
  discipline,
  topic,
  author,
  sort,
  authors,
  disciplineCounts,
  topicCounts,
  resultCount,
  totalCount,
  hasFilters,
  onQueryChange,
  onDisciplineChange,
  onTopicChange,
  onAuthorChange,
  onSortChange,
  onClear,
}: InsightsFiltersProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="insights-search" className="sr-only">
            Search insights
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
          />
          <Input
            id="insights-search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search articles, topics or authors"
            className="h-11 rounded-full border-[#D9D4C7] bg-white pl-11 text-[#1A2433] placeholder:text-[#6B7280] focus-visible:ring-primary focus-visible:ring-offset-[#F5F3EF]"
          />
        </div>

        <div className="flex gap-2">
          <div>
            <label htmlFor="insights-sort" className="sr-only">
              Sort articles
            </label>
            <select
              id="insights-sort"
              value={sort}
              onChange={(event) =>
                onSortChange(event.target.value as InsightsSort)
              }
              className={selectClass}
            >
              {insightSortOptions.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="text-black"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {hasFilters && (
            <Button
              type="button"
              variant="outline"
              onClick={onClear}
              className="h-11 rounded-full border-[#D9D4C7] bg-white px-4 text-sm text-[#1A2433] hover:bg-[#EDE9E0] hover:text-[#1A2433]"
            >
              <X aria-hidden="true" className="mr-1.5 h-3.5 w-3.5" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by discipline"
      >
        <Button
          type="button"
          variant={discipline === "all" ? "default" : "outline"}
          aria-pressed={discipline === "all"}
          onClick={() => onDisciplineChange("all")}
          className={
            discipline === "all"
              ? "rounded-full bg-primary font-bold text-black"
              : "rounded-full border-[#D9D4C7] bg-white text-[#1A2433] hover:bg-[#EDE9E0] hover:text-[#1A2433]"
          }
        >
          All disciplines
          <span className="ml-2 text-xs opacity-70">{totalCount}</span>
        </Button>
        {disciplines.map((item) => {
          const active = discipline === item.id;
          return (
            <Button
              key={item.id}
              type="button"
              variant={active ? "default" : "outline"}
              aria-pressed={active}
              onClick={() => onDisciplineChange(item.id)}
              className={
                active
                  ? "rounded-full bg-primary font-bold text-black"
                  : "rounded-full border-[#D9D4C7] bg-white text-[#1A2433] hover:bg-[#EDE9E0] hover:text-[#1A2433]"
              }
            >
              {item.shortLabel}
              <span className="ml-2 text-xs opacity-70">
                {disciplineCounts[item.id] ?? 0}
              </span>
            </Button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="sm:w-64">
          <label htmlFor="insights-topic" className="sr-only">
            Filter by topic
          </label>
          <select
            id="insights-topic"
            value={topic}
            onChange={(event) => onTopicChange(event.target.value)}
            className={`${selectClass} w-full`}
          >
            <option value="all" className="text-black">
              All topics ({totalCount})
            </option>
            {Object.entries(topicCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([label, count]) => (
                <option key={label} value={label} className="text-black">
                  {label} ({count})
                </option>
              ))}
          </select>
        </div>

        <div className="sm:w-64">
          <label htmlFor="insights-author" className="sr-only">
            Filter by author
          </label>
          <select
            id="insights-author"
            value={author}
            onChange={(event) => onAuthorChange(event.target.value)}
            className={`${selectClass} w-full`}
          >
            <option value="all" className="text-black">
              All authors
            </option>
            {authors.map((name) => (
              <option key={name} value={name} className="text-black">
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p aria-live="polite" className="text-sm text-[#3D4757]">
        {resultCount === totalCount
          ? `${totalCount} articles`
          : `${resultCount} of ${totalCount} articles`}
      </p>
    </div>
  );
}
