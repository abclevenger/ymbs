import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ExternalLink, Info } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { getPublicProject } from "@/lib/portfolio";
import { track } from "@/lib/analytics";
import { useEffect } from "react";

/**
 * Published portfolio project detail page.
 *
 * Only reachable for slugs registered in src/lib/portfolio/projects-published.ts
 * AND added to src/lib/routes.ts. Anything else falls through to the router's
 * not-found handler, so this page never becomes a soft 404 for arbitrary slugs.
 *
 * Measurements render with an explicit "Verified" or "Reported" badge. Nothing
 * here is invented: the registry only carries numbers with a recorded source.
 */

const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

export default function PortfolioProject({ slug }: { slug: string }) {
  const project = getPublicProject(slug);
  const path = `/portfolio/${slug}`;

  useEffect(() => {
    if (!project) return;
    track.highIntentPageView(path, `Portfolio: ${project.name}`);
  }, [path, project]);

  if (!project) {
    return (
      <>
        <SEOHead
          title="Project Not Found | YMBS"
          description="This portfolio project is not published."
          canonical="/portfolio"
          noIndex
        />
        <div className="min-h-[60vh] flex items-center justify-center px-6 py-32">
          <div className="max-w-lg text-center">
            <h1 className="text-3xl font-bold text-zinc-900 mb-4" style={serif}>
              This project isn&apos;t published.
            </h1>
            <p className="text-zinc-600 mb-8">
              The project you asked for is either still in draft or not part of
              the public portfolio.
            </p>
            <Link
              to="/portfolio"
              className="inline-flex items-center font-bold text-primary underline underline-offset-4"
            >
              Back to the portfolio
              <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </>
    );
  }

  const verifiedCount = project.measurements.filter((m) => m.verified).length;

  return (
    <>
      <SEOHead
        title={`${project.name} — Website Transformation | YMBS`}
        description={(project.description ?? project.challenge ?? "").slice(
          0,
          155,
        )}
        canonical={path}
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${project.name} — Website Transformation`,
            description: project.challenge,
            url: `https://ymbs.pro${path}`,
            dateModified: project.lastAuditDate,
            author: {
              "@type": "Organization",
              name: "Yellow Mountain Business Solutions",
            },
            publisher: {
              "@type": "Organization",
              name: "Yellow Mountain Business Solutions",
              url: "https://ymbs.pro",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://ymbs.pro",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Portfolio",
                item: "https://ymbs.pro/portfolio",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: project.name,
                item: `https://ymbs.pro${path}`,
              },
            ],
          },
        ]}
      />

      <div className="flex flex-col min-h-screen">
        {/* HERO */}
        <section className="bg-dark-section text-white pt-32 pb-20 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(212,160,23,0.12),transparent)]" />
          <div className="max-w-4xl mx-auto relative z-10">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-white/60">
                <li>
                  <Link to="/portfolio" className="hover:text-primary">
                    Portfolio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white/90">{project.name}</li>
              </ol>
            </nav>

            <p className="text-primary font-bold tracking-wider uppercase text-sm mb-4">
              {project.industry}
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-6 text-balance leading-tight"
              style={serif}
            >
              {project.name}
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <span className="rounded-full bg-primary/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                Documented project
              </span>
              <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/70">
                Last audited {project.lastAuditDate}
              </span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-primary hover:border-primary/40 transition-colors"
                >
                  Visit live site
                  <ExternalLink className="ml-1.5 w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* CHALLENGE */}
        <section className="py-16 bg-light-section">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">
              The challenge
            </p>
            <p className="text-lg text-zinc-700 leading-relaxed">
              {project.challenge}
            </p>
          </div>
        </section>

        {/* SCOPE */}
        <section className="py-16 bg-white border-y border-zinc-200">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">
              What YMBS did
            </p>
            <p className="text-lg text-zinc-700 leading-relaxed">
              {project.scope}
            </p>
          </div>
        </section>

        {/* DELIVERABLES + TECHNOLOGIES */}
        <section className="py-16 bg-light-section">
          <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-6">
                Deliverables
              </p>
              <ul className="space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-base text-zinc-700 leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-primary font-bold text-sm tracking-widest uppercase mb-6">
                Technologies
              </p>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-700"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* MEASUREMENTS */}
        <section className="py-16 bg-white border-y border-zinc-200">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">
              Measurements
            </p>
            <h2
              className="text-2xl md:text-3xl font-bold text-[#1A2433] mb-4"
              style={serif}
            >
              What was measured, and how
            </h2>
            <p className="text-zinc-600 mb-8 max-w-2xl">
              {verifiedCount} of {project.measurements.length} figures are
              reproducible from the repository. The rest are reported baselines
              and are labelled as such — they have not been independently
              re-measured.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  Project measurements with verification status and source
                </caption>
                <thead>
                  <tr className="border-b border-zinc-200">
                    <th
                      scope="col"
                      className="py-3 pr-4 text-xs font-bold uppercase tracking-wider text-zinc-500"
                    >
                      Metric
                    </th>
                    <th
                      scope="col"
                      className="py-3 pr-4 text-xs font-bold uppercase tracking-wider text-zinc-500"
                    >
                      Value
                    </th>
                    <th
                      scope="col"
                      className="py-3 pr-4 text-xs font-bold uppercase tracking-wider text-zinc-500"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="py-3 text-xs font-bold uppercase tracking-wider text-zinc-500"
                    >
                      Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {project.measurements.map((m) => (
                    <tr key={m.label} className="border-b border-zinc-100">
                      <th
                        scope="row"
                        className="py-4 pr-4 text-sm font-semibold text-zinc-900"
                      >
                        {m.label}
                      </th>
                      <td className="py-4 pr-4 text-sm font-bold text-zinc-900">
                        {m.value}
                      </td>
                      <td className="py-4 pr-4">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${
                            m.verified
                              ? "bg-primary/10 text-[#8a6a10]"
                              : "bg-zinc-100 text-zinc-600"
                          }`}
                        >
                          {m.verified ? "Verified" : "Reported"}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-zinc-600">
                        {m.source}
                        <span className="block text-xs text-zinc-400 mt-0.5">
                          {m.measuredAt}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-zinc-200 bg-light-section px-5 py-4">
              <Info
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm text-zinc-600 leading-relaxed">
                Lighthouse figures are lab measurements from a single run and
                vary by device and network. They are reported here as a
                baseline, not as a guarantee of future results.
              </p>
            </div>
          </div>
        </section>

        {/* RELATED */}
        <section className="py-16 bg-light-section">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-6">
              Related services
            </p>
            <div className="flex flex-wrap gap-3">
              {project.relatedServices.map((s) => (
                <Link
                  key={s.link}
                  to={s.link}
                  className="px-5 py-2.5 rounded-full border border-primary text-primary font-bold text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {s.label}
                </Link>
              ))}
              {project.caseStudySlug && (
                <Link
                  to={`/case-studies/${project.caseStudySlug}`}
                  className="px-5 py-2.5 rounded-full border border-zinc-300 text-zinc-700 font-bold text-sm hover:border-primary hover:text-primary transition-colors"
                >
                  Related case study
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-dark-section text-white text-center px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(212,160,23,0.15),transparent)]" />
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={serif}>
              Facing the same problem?
            </h2>
            <p className="text-xl text-white/70 mb-10 text-balance">
              Start with a 30-minute fit conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                onClick={() =>
                  track.discoveryCallClick(`portfolio_${project.slug}_cta`)
                }
                className="inline-flex items-center bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg px-8 py-4 rounded-full btn-glow transition-colors"
              >
                Get Clarity
                <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center bg-white/5 border border-white/15 text-white hover:bg-white/10 font-bold text-lg px-8 py-4 rounded-full transition-colors backdrop-blur-md"
              >
                Back to the portfolio
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
