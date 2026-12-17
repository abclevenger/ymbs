import { Link } from "react-router-dom";
import { ArrowRight, MessageSquareQuote, Compass } from "lucide-react";
import { track } from "@/lib/analytics";

/**
 * Homepage entry point for Michelle Griffith's strategic messaging work.
 * Sits alongside the website/rebuild deliverables so visitors understand
 * messaging can be a standalone project or part of a rebuild.
 */
export default function StrategicMessagingSection() {
  return (
    <section
      id="strategic-messaging"
      aria-labelledby="strategic-messaging-heading"
      className="py-16 md:py-24 bg-background"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">
          <div>
            <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">
              Messaging &amp; Communications
            </p>
            <h2
              id="strategic-messaging-heading"
              className="font-serif text-3xl md:text-4xl lg:text-[2.6rem] leading-[1.15] text-foreground mb-6"
            >
              Strategic Messaging &amp; Communications
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-8 max-w-xl">
              If your team explains what you do five different ways, a website
              rebuild is a good time to get everyone on the same page. Michelle
              Griffith helps businesses and nonprofits clarify what they do, who
              they serve, and how to talk about their work. Work with Michelle
              on a standalone messaging project or bring her in before YMBS
              designs and builds your new site.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                to="/contact?service=strategic-messaging"
                onClick={() =>
                  track.discoveryCallClick("homepage-strategic-messaging")
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Talk About Your Messaging
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/strategic-messaging"
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-primary/50 decoration-2 underline-offset-4 hover:decoration-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Explore Strategic Messaging
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-start gap-3">
                <MessageSquareQuote
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Standalone messaging project
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Agree on what to say, who needs to hear it, and how to put
                    it into words your team can use.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-start gap-3">
                <Compass
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Before a website rebuild
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Audience, positioning, and messaging decisions guide the
                    website copy, page structure, and calls to action.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
