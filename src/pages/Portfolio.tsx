import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Info } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import {
  getPortfolioIndustries,
  getPortfolioServices,
  getPublicListing,
} from "@/lib/portfolio";
import { track } from "@/lib/analytics";
import { useEffect } from "react";

const PATH = "/portfolio";
const TITLE = "Website Transformation Portfolio | YMBS";
const DESCRIPTION =
  "YMBS website transformation work: modernized, prerendered sites built for search visibility, accessibility and lead generation. Projects are labelled by status, and metrics are published only with client approval.";

const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

export default function Portfolio() {
  const [industry, setIndustry] = useState("All");
  const [service, setService] = useState("All");

  useEffect(() => {
    track.highIntentPageView(PATH, "Website Transformation Portfolio");
  }, []);

  const projects = useMemo(() => getPublicListing(), []);
  const industries = useMemo(() => ["All", ...getPortfolioIndustries()], []);
  const services = useMemo(() => ["All", ...getPortfolioServices()], []);

  const filtered = projects.filter(
    (p) =>
      (industry === "All" || p.industry === industry) &&
      (service === "All" || p.services.includes(service)),
  );

  return (
    <>
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        canonical={PATH}
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Website Transformation Portfolio",
            description: DESCRIPTION,
            url: `https://ymbs.pro${PATH}`,
            isPartOf: { "@type": "WebSite", url: "https://ymbs.pro" },
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "YMBS website transformation projects",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: `https://ymbs.pro${PATH}/${p.slug}`,
            })),
          },
        ]}
      />

      <div className="flex flex-col min-h-screen bg-background">
        {/* HERO */}
        <section className="relative pt-32 pb-20 flex items-center justify-center text-center px-6 overflow-hidden bg-dark-section">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute inset-0 hero-gradient" />

          <div className="relative z-10 max-w-4xl mx-auto text-white">
            <p className="text-primary font-bold tracking-wider uppercase text-sm mb-6">
              Website Transformation Portfolio
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold mb-8 text-balance leading-tight text-white"
              style={serif}
            >
              Websites rebuilt to be found,{" "}
              <span className="text-gradient-primary">
                trusted and measured.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-6 max-w-3xl mx-auto text-balance">
              Every project here was rebuilt around the same priorities:
              prerendered content a crawler can read, performance that holds on
              a phone, and a clear path from a search result to a conversation.
            </p>
          </div>
        </section>

        {/* DISCLOSURE */}
        <section className="py-8 bg-white border-b border-zinc-200">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-light-section px-5 py-4">
              <Info
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm text-zinc-600 leading-relaxed">
                <span className="font-bold text-zinc-900">
                  How this portfolio is published.
                </span>{" "}
                Each project is labelled with its real status. Performance
                metrics, outbound links and client attribution appear only where
                they are measured and approved in writing. Projects awaiting
                approval are listed without metrics rather than presented as
                completed engagements.
              </p>
            </div>
          </div>
        </section>

        {/* GRID */}
        <section className="py-20 bg-light-section">
          <div className="max-w-7xl mx-auto px-6">
            {/* Filters */}
            <div className="mb-12 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                  Industry
                </p>
                <div className="flex flex-wrap gap-2">
                  {industries.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setIndustry(option)}
                      aria-pressed={industry === option}
                      className={`px-5 py-2 rounded-full text-sm font-bold transition-colors duration-200 ${
                        industry === option
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-white text-zinc-600 border border-zinc-200 hover:border-primary/50 hover:text-zinc-900"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
                  Service
                </p>
                <div className="flex flex-wrap gap-2">
                  {services.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setService(option)}
                      aria-pressed={service === option}
                      className={`px-5 py-2 rounded-full text-sm font-bold transition-colors duration-200 ${
                        service === option
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "bg-white text-zinc-600 border border-zinc-200 hover:border-primary/50 hover:text-zinc-900"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {filtered.length} project{filtered.length === 1 ? "" : "s"} shown
            </p>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center">
                <p className="text-lg font-bold text-zinc-900 mb-2">
                  No projects match those filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIndustry("All");
                    setService("All");
                  }}
                  className="text-primary font-bold underline underline-offset-4"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filtered.map((project) => (
                  <PortfolioCard key={project.slug} project={project} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* WHERE TO GO NEXT */}
        <section className="py-20 bg-white border-t border-zinc-200">
          <div className="max-w-5xl mx-auto px-6">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4 text-[#1A2433] text-center"
              style={serif}
            >
              Prefer the detail behind the work?
            </h2>
            <p className="text-lg text-zinc-600 text-center max-w-2xl mx-auto mb-10">
              Case studies walk through the situation, the approach and the
              deliverables. The experience page covers credentials, frameworks
              and the work products an engagement produces.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                to="/client-results"
                className="card-light card-interactive group/card p-7 flex flex-col"
              >
                <h3
                  className="text-xl font-bold text-zinc-900 mb-2"
                  style={serif}
                >
                  Experience &amp; Deliverables
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed flex-grow">
                  Credentials, frameworks and the deliverables YMBS produces.
                </p>
                <span className="mt-5 inline-flex items-center text-zinc-900 font-bold group-hover/card:underline group-focus-within/card:underline decoration-primary decoration-2 underline-offset-4">
                  Explore experience
                  <ArrowRight
                    className="ml-2 w-4 h-4 transition-transform duration-250 ease-out group-hover/card:translate-x-1 group-focus-within/card:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
              <Link
                to="/case-studies/law-firm-website-transformation"
                className="card-light card-interactive group/card p-7 flex flex-col"
              >
                <h3
                  className="text-xl font-bold text-zinc-900 mb-2"
                  style={serif}
                >
                  Case Studies
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed flex-grow">
                  Situation, approach and deliverables, written up in full.
                </p>
                <span className="mt-5 inline-flex items-center text-zinc-900 font-bold group-hover/card:underline group-focus-within/card:underline decoration-primary decoration-2 underline-offset-4">
                  Read a case study
                  <ArrowRight
                    className="ml-2 w-4 h-4 transition-transform duration-250 ease-out group-hover/card:translate-x-1 group-focus-within/card:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-dark-section relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(212,160,23,0.1),transparent)]" />
          <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
            <h2
              className="text-3xl md:text-4xl font-bold mb-6 text-white"
              style={serif}
            >
              Ready to modernize your own site?
            </h2>
            <p className="text-lg text-white/70 mb-10 text-balance">
              Start with a 30-minute fit conversation. You leave with clearer
              priorities, whether or not we work together.
            </p>
            <Link
              to="/contact"
              onClick={() => track.discoveryCallClick("portfolio_final_cta")}
              className="inline-flex items-center bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-4 text-lg rounded-full btn-glow transition-colors"
            >
              Get Clarity
              <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
            </Link>
            <p className="text-sm text-white/50 mt-6">
              30 minutes • No obligation • Leave with clearer priorities
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
