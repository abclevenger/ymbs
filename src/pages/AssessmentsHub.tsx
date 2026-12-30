import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track, initScrollDepthTracking } from "@/lib/analytics";
import SEOHead from "@/components/SEOHead";
import { DiagnosticRouter } from "@/components/assessments/DiagnosticRouter";
import { ScaleFlagship } from "@/components/assessments/ScaleFlagship";
import { DisciplineGrid } from "@/components/assessments/DisciplineGrid";

const TITLE = "Business Assessments | Find What's Holding You Back — YMBS";
const DESCRIPTION =
  "Guided business assessments across operations, technology, communications and leadership. Find the real constraint, see a preliminary score, and get a practical next step.";

/**
 * Assessments Hub — /assessments
 *
 * Structure, top to bottom:
 *   1. Compact hero — one promise, two CTAs (Get Clarity, then SCALE™).
 *   2. Diagnostic router — multi-select symptoms → deterministic recommendation.
 *   3. SCALE™ flagship — full width, because it reads the whole organization.
 *   4. Four disciplines in a 2×2 grid — live assessments, consultations, and
 *      what is genuinely not built yet, labelled as such.
 *
 * The page is a router, not a directory: every path leads to a real tool or a
 * real conversation, and nothing unfinished is presented as available.
 *
 * Two import rules that have broken this file before:
 *   - `Breadcrumbs` is a NAMED export (`{ Breadcrumbs }`), not a default.
 *   - Dark-section CTAs use `variant="onDark"`; there is no `outline-light`
 *     variant, and `outline` resolves to a cream surface that hides white text.
 */
export default function AssessmentsHub() {
  useEffect(() => {
    track.highIntentPageView("/assessments", "Assessments");
    const cleanup = initScrollDepthTracking("/assessments");
    return cleanup;
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        canonical="/assessments"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "YMBS Business Assessments",
          description: DESCRIPTION,
          url: "https://ymbs.pro/assessments",
        }}
      />

      {/* Compact hero — deliberately short so the diagnostic is above the fold. */}
      <section className="relative overflow-hidden bg-dark-section px-6 pb-12 pt-28 text-white md:pb-14 md:pt-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(252,223,2,0.12),transparent)]"
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white/80">
            <ClipboardList
              aria-hidden="true"
              className="h-4 w-4 text-primary"
            />
            Business assessments
          </span>

          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl">
            Find What&rsquo;s Holding Your Business Back.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Guided assessments across operations, technology, communications and
            leadership. Each one names the constraint, gives you a preliminary
            score, and points at the next practical step — without a sales call
            first.
          </p>

          {/* SCALE™ is the primary action on this page: it is the only
              assessment that reads all five pillars at once, so it is the
              right first step for a visitor who cannot yet name the problem.
              Get Clarity stays available as the secondary path. */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link to="/scale/assessment">
                Take the SCALE™ Assessment
                <ArrowRight aria-hidden="true" className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="dark-outline">
              <Link to="/contact">Get Clarity</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Layout already renders the single <main id="main-content"> landmark;
          a second <main> here would create a duplicate landmark. */}
      <div className="flex-1 bg-background px-6 pb-20 pt-10">
        <div className="mx-auto max-w-6xl space-y-12">
          <DiagnosticRouter />
          <ScaleFlagship />
          <DisciplineGrid />

          {/* Closing CTA is navy: it is the last thing on the page and the
              page's two other bookends (hero, SCALE™ card) are navy, so an
              ivory box here read as a third, weaker section. */}
          <section
            aria-labelledby="assessments-next-heading"
            className="rounded-2xl border border-primary/25 bg-dark-section p-6 text-white sm:p-8"
          >
            <h2
              id="assessments-next-heading"
              className="font-display text-xl font-semibold text-white"
            >
              Not sure which one applies?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
              That is the normal case. Start with the diagnostic above, or take
              the SCALE™ assessment — it reads all five pillars at once and is
              the right first step when the symptoms cross disciplines.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button asChild>
                <Link to="/contact">
                  Get Clarity
                  <ArrowRight aria-hidden="true" className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Link
                to="/scale"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                How the SCALE™ framework works
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
