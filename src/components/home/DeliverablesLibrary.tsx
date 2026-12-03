import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DELIVERABLES_LIBRARY } from "@/lib/verifiedProof";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const iconMap: Record<string, string> = {
  Operations: "⚙",
  Technology: "◈",
  Communications: "◆",
  Leadership: "★",
  Assessment: "◎",
  Engagement: "→",
};

export default function DeliverablesLibrary() {
  return (
    <section
      aria-labelledby="deliverables-heading"
      className="bg-muted/30 py-20 lg:py-24"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="mx-auto max-w-[1280px] px-6"
      >
        <motion.div variants={fadeUp} className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            What the work can produce
          </p>
          <h2
            id="deliverables-heading"
            className="text-3xl font-bold text-foreground sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Practical outputs. Not just recommendations.
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
            Illustrative examples of deliverables across our four disciplines.
            Actual deliverables depend on the organization, priorities, and
            scope of engagement.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DELIVERABLES_LIBRARY.map((group) => (
            <motion.div
              key={group.discipline}
              variants={fadeUp}
              className="rounded-lg border border-border bg-card p-6"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="text-lg text-primary">
                  {iconMap[group.discipline] ?? "●"}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  {group.discipline}
                </h3>
              </div>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[0.875rem] text-muted-foreground"
                  >
                    <span className="mt-0.5 text-primary/60">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-xl text-sm text-muted-foreground">
            Deliverables are illustrative examples. Scope is determined during
            discovery based on your organization's actual needs.
          </p>
          <Link
            to="/client-results"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-primary/80"
          >
            See more deliverables
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
