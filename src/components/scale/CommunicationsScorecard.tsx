import { motion, Variants } from "framer-motion";
import { communicationsKpis, scorecardNote } from "@/lib/communicationsLayer";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Brand Voice and Messaging Scorecard — measurable communications indicators
 * mapped to SCALE™ pillars, ordered from brand voice through V.I.T.A.L. growth.
 *
 * Owner labels are engagement roles, not internal staff names.
 */
export default function CommunicationsScorecard() {
  return (
    <section
      aria-labelledby="communications-scorecard-heading"
      className="py-20 md:py-24 bg-light-section border-t border-border"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
            Measurement
          </p>
          <h2
            id="communications-scorecard-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mb-5 leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Brand Voice and Messaging Scorecard
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Communications results are tracked the same way as operational and
            technology results: a baseline, a target, and a named owner. The
            scorecard runs in order — brand voice and messaging first, then
            internal alignment, then external growth through V.I.T.A.L.™.
          </p>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-2xl border border-border bg-card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[54rem] border-collapse text-left">
              <caption className="sr-only">
                Brand Voice and Messaging Scorecard: eleven communications
                indicators with measurement method, SCALE™ pillar and reporting
                owner.
              </caption>
              <thead>
                <tr className="bg-muted/60 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  <th scope="col" className="w-12 px-4 py-3 font-semibold">
                    #
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Stage
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Indicator
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    How it is measured
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Pillar
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Reporting owner
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {communicationsKpis.map((row) => (
                  <tr key={row.n} className="align-top">
                    <td className="px-4 py-4 text-sm font-semibold text-primary">
                      {row.n}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium text-foreground whitespace-nowrap">
                      {row.stage}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium text-foreground">
                      {row.kpi}
                    </td>
                    <td className="px-4 py-4 text-sm text-muted-foreground max-w-md">
                      {row.measurement}
                    </td>
                    <td className="px-4 py-4 text-sm text-muted-foreground">
                      {row.pillar}
                    </td>
                    <td className="px-4 py-4 text-sm text-muted-foreground">
                      {row.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-3xl">
          {scorecardNote}
        </p>
      </div>
    </section>
  );
}
