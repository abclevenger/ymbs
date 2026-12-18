import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Restrained closing conversion block. Two destinations, no repeated booking
 * prompts elsewhere in the directory.
 */
export default function InsightsConversion() {
  return (
    <section
      aria-labelledby="insights-conversion-heading"
      className="rounded-2xl border border-primary/25 bg-gradient-to-br from-[#16233A] to-[#0F1A2B] p-8 md:p-10"
    >
      <h2
        id="insights-conversion-heading"
        className="text-2xl font-bold text-white md:text-3xl"
      >
        Put these insights to work
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 md:text-base">
        Understanding the challenge is the first step. Our team helps
        organizations turn that understanding into practical improvements across
        operations, technology, communications and leadership.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          asChild
          className="h-12 rounded-full bg-primary px-7 font-bold text-black hover:bg-primary/90"
        >
          <Link to="/services">
            Explore Our Services
            <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-12 rounded-full border-white/25 bg-transparent px-7 font-semibold text-white hover:bg-white/10 hover:text-white"
        >
          <Link to="/contact">Schedule a Conversation</Link>
        </Button>
      </div>
    </section>
  );
}
