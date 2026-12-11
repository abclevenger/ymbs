import { motion, Variants } from "framer-motion";
import { Gauge } from "lucide-react";
import { communicationsKpis, scorecardNote } from "@/lib/communicationsLayer";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

/**
 * Brand Voice and Messaging Scorecard — measurable communications results that
 * plug into the same KPI scorecard format used across the SCALE™ cycle.
 */
export default function ScaleCommunicationsScorecard() {
  return (
    <section className="py-20 md:py-24 bg-light-section border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Gauge className="w-5 h-5 text-primary" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Measurement
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Brand Voice and Messaging Scorecard
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Eleven indicators, reviewed in order: brand voice and messaging
            first, then internal alignment, then external growth through
            V.I.T.A.L.™
          </p>
        </div>

        <motion.ol
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-2xl border border-border bg-card overflow-hidden divide-y divide-border"
        >
          {communicationsKpis.map((k) => (
            <motion.li
              key={k.n}
              variants={fadeUp}
              className="p-5 md:p-6 grid gap-3 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-6"
            >
              <div className="flex items-center gap-3 md:block">
                <span className="w-7 h-7 rounded-md bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                  {k.n}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground md:hidden">
                  {k.stage}
                </span>
              </div>

              <div>
                <div className="hidden md:block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">
                  {k.stage}
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">
                  {k.kpi}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {k.measurement}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end md:gap-1 md:text-right md:min-w-[11rem]">
                <span className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground">
                  {k.pillar}
                </span>
                <span className="text-xs text-muted-foreground">{k.owner}</span>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <p className="mt-6 text-sm text-muted-foreground max-w-3xl leading-relaxed">
          {scorecardNote}
        </p>
      </div>
    </section>
  );
}
