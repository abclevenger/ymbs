import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { methodologies } from "@/lib/insights/disciplines";

/**
 * Approved methodology summaries. Every card links to an existing page that
 * already explains the framework, so this section never becomes a stub.
 */
export default function MethodologySection() {
  return (
    <section aria-labelledby="methodologies-heading" className="space-y-6">
      <div className="max-w-2xl">
        <h2
          id="methodologies-heading"
          className="text-2xl font-bold text-[#0B1D33] md:text-3xl"
        >
          Explore our methodologies
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The frameworks behind the advice — how YMBS assesses an organization,
          aligns its communications and keeps technology decisions grounded in
          what a business actually runs.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {methodologies.map((method) => (
          <div
            key={method.name}
            className="flex flex-col rounded-xl border border-[#E3DFD4] bg-white shadow-sm p-5"
          >
            <h3 className="text-base font-bold text-primary">{method.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3D4757]">
              {method.description}
            </p>
            <Link
              to={method.link}
              className="mt-4 flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {method.linkLabel}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
