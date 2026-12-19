import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { insightExperts } from "@/lib/insights/disciplines";

interface BrowseByExpertiseProps {
  /** Number of published articles per author name. */
  articleCounts: Record<string, number>;
}

/**
 * Compact expert directory. Only verified advisors from the team page appear
 * here, and each links to both a profile and that advisor's published work.
 */
export default function BrowseByExpertise({
  articleCounts,
}: BrowseByExpertiseProps) {
  return (
    <section aria-labelledby="browse-expertise-heading" className="space-y-6">
      <div className="max-w-2xl">
        <h2
          id="browse-expertise-heading"
          className="text-2xl font-bold text-[#0B1D33] md:text-3xl"
        >
          Browse by expertise
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Our advisors publish on the disciplines they work in every day. Read
          their guidance, then go straight to the person who handles that
          problem.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {insightExperts.map((expert) => {
          const count = articleCounts[expert.name] ?? 0;
          return (
            <div
              key={expert.name}
              className="flex flex-col rounded-xl border border-[#E3DFD4] bg-white shadow-sm p-5"
            >
              <img
                src={expert.photo}
                alt={`${expert.name}, ${expert.title}`}
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-14 w-14 rounded-full object-cover"
              />
              <h3 className="mt-4 text-base font-bold text-[#0B1D33]">
                {expert.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {expert.title}
              </p>

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {expert.expertise.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-[#E3DFD4] bg-[#F5F3EF] px-2 py-0.5 text-[11px] text-[#3D4757]"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-2 pt-4 text-sm">
                <Link
                  to={expert.profileLink}
                  className="flex items-center gap-1 font-medium text-primary hover:underline"
                >
                  View profile
                  <ArrowRight aria-hidden="true" className="h-3 w-3" />
                </Link>
                {count > 0 ? (
                  <Link
                    to={`/insights?author=${encodeURIComponent(expert.name)}`}
                    className="block text-xs text-muted-foreground hover:text-[#0B1D33]"
                  >
                    {count} {count === 1 ? "article" : "articles"} by{" "}
                    {expert.name.split(" ")[0]}
                  </Link>
                ) : (
                  // No published articles yet — a filter link here would land
                  // the reader on an empty directory.
                  <span className="block text-xs text-muted-foreground">
                    Articles coming soon
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
