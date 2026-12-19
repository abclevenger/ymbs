/**
 * ServiceConversionCTA — standardized closing CTA for service pages.
 *
 * Preserves the established CTA hierarchy:
 *   Primary:   Get Clarity
 *   Secondary: Take the SCALE™ Assessment
 *
 * Props allow context-specific headlines while maintaining
 * consistent button styling and tracking.
 */

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";

interface ServiceConversionCTAProps {
  headline?: string;
  subtext?: string;
  sourcePage: string;
}

export default function ServiceConversionCTA({
  headline = "Your next breakthrough may start with one conversation.",
  subtext = "A fit conversation. No obligation. No hard pitch. Just clarity.",
  sourcePage,
}: ServiceConversionCTAProps) {
  return (
    <section className="section-y md:section-y bg-dark-section text-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2
          className="text-3xl md:text-5xl font-bold mb-6 text-balance leading-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {headline}
        </h2>
        <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            onClick={() =>
              track.discoveryCallClick(`${sourcePage}_cta`, sourcePage)
            }
          >
            <Button
              size="lg"
              className="bg-primary text-black hover:bg-primary/90 font-bold text-lg px-8 py-6 h-auto rounded-full btn-glow"
            >
              Get Clarity
            </Button>
          </Link>
          <Link
            to="/scale/assessment"
            onClick={() => track.assessmentStarted(`${sourcePage}_cta_scale`)}
          >
            <Button
              size="lg"
              variant="outline"
              className="bg-white/5 border-white/15 text-white hover:bg-white/10 font-bold text-lg px-8 py-6 h-auto rounded-full backdrop-blur-md"
            >
              Take the SCALE™ Assessment
            </Button>
          </Link>
        </div>
        <p className="text-sm text-white/40 mt-8">
          30 minutes · No obligation · Leave with clearer priorities
        </p>
      </div>
    </section>
  );
}
