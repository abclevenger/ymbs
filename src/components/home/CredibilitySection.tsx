import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";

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
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const strengths = [
  {
    title: "Senior-level strategic expertise",
    desc: "Decades of combined executive experience across operations, technology, communications, and leadership.",
  },
  {
    title: "Cross-disciplinary business experience",
    desc: "One coordinated team that understands how every part of your organization connects.",
  },
  {
    title: "Practical implementation capabilities",
    desc: "We don't just advise — we build the systems, processes, and workflows that move organizations forward.",
  },
  {
    title: "Technology and operational alignment",
    desc: "Technology choices that serve business objectives, not the other way around.",
  },
  {
    title: "Long-term organizational improvement",
    desc: "Frameworks and methodologies designed to create lasting, measurable improvement.",
  },
];

const proofPoints = [
  "Veteran-owned business",
  "APR-credentialed communications leadership",
  "Proprietary SCALE™ and V.I.T.A.L.™ frameworks",
  "Living Technology Record methodology",
];

export default function CredibilitySection() {
  return (
    <section
      aria-labelledby="credibility-heading"
      className="bg-background py-20 lg:py-24"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="mx-auto max-w-[1280px] px-6"
      >
        <motion.div variants={fadeUp} className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Why organizations trust YMBS
          </p>
          <h2
            id="credibility-heading"
            className="text-3xl font-bold text-foreground sm:text-4xl lg:text-[2.75rem]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Experience that translates into execution.
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Strengths */}
          <motion.div variants={fadeUp} className="space-y-6">
            {strengths.map((s) => (
              <div key={s.title} className="border-l-2 border-primary/30 pl-5">
                <h3 className="text-base font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Proof points */}
          <motion.div
            variants={fadeUp}
            className="rounded-xl border border-border bg-card/50 p-7"
          >
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Verified credentials &amp; frameworks
            </h3>
            <ul className="space-y-4">
              {proofPoints.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 text-primary">✦</span>
                  <span className="text-[0.95rem] text-foreground">{p}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/client-results"
              onClick={() =>
                track.discoveryCallClick("credibility_section_link")
              }
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-primary/80"
            >
              Explore our experience &amp; deliverables
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
