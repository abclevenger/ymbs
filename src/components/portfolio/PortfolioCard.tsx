import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, FileCheck2 } from "lucide-react";
import {
  deploymentLabel,
  type ListedProject,
} from "@/lib/portfolio";

/**
 * Portfolio card.
 *
 * Uses the shared `.card-interactive` pattern (see src/index.css) so the
 * hover and keyboard-focus feedback matches the engagement-model and
 * assessment cards: 6px lift, 1.035 scale, gold edge, deeper navy shadow,
 * underlined CTA with a nudged arrow. CSS-only, transform-only, gated to
 * fine pointers and disabled under prefers-reduced-motion.
 *
 * The card never renders a preview URL, a metric or a testimonial. Those live
 * behind the published-project detail page, which is gated by the registry.
 */

/** Branded monogram panel — no screenshot, so no unapproved client imagery. */
function Monogram({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .filter((w) => /[A-Za-z]/.test(w[0] ?? ""))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
    <div
      className="relative aspect-[16/9] overflow-hidden bg-[#0B1D33]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_120%,rgba(212,160,23,0.22),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="relative h-full flex items-center justify-center">
        <span
          className="text-5xl font-bold tracking-tight text-white/90"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {initials || "YMBS"}
        </span>
      </div>
    </div>
  );
}

export default function PortfolioCard({ project }: { project: ListedProject }) {
  const documented = project.documented;
  const detailPath = `/portfolio/${project.slug}`;

  return (
    <article className="h-full">
      <div className="card-light card-interactive group/card h-full flex flex-col overflow-hidden">
        <Monogram name={project.name} />

        <div className="p-7 flex flex-col flex-grow">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-primary font-bold text-xs tracking-wider uppercase">
              {project.industry}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${
                documented
                  ? "bg-primary/10 text-[#8a6a10]"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              {documented ? (
                <>
                  <FileCheck2 className="w-3 h-3" aria-hidden="true" />
                  Documented project
                </>
              ) : (
                deploymentLabel(project.deploymentStatus)
              )}
            </span>
          </div>

          <h3
            className="text-2xl font-bold text-zinc-900 mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {project.name}
          </h3>

          {project.description && (
            <p className="text-zinc-600 leading-relaxed flex-grow">
              {project.description}
            </p>
          )}

          {project.services.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Services">
              {project.services.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-600"
                >
                  {service}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-6 border-t border-zinc-100">
            {documented ? (
              <Link
                to={detailPath}
                className="inline-flex items-center text-zinc-900 font-bold group-focus-within/card:underline group-hover/card:underline decoration-primary decoration-2 underline-offset-4 transition-colors"
              >
                Read the project
                <ArrowRight
                  className="ml-2 w-4 h-4 transform transition-transform duration-250 ease-out group-hover/card:translate-x-1 group-focus-within/card:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ) : project.deploymentStatus === "live" ? (
              <p className="inline-flex items-center text-sm font-medium text-zinc-500">
                <ExternalLink className="mr-2 w-4 h-4" aria-hidden="true" />
                Live site — linked with client approval
              </p>
            ) : (
              <p className="text-sm font-medium text-zinc-500">
                Preview build — metrics and links published with client approval
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
