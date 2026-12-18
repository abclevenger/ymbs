import { motion, Variants } from "framer-motion";
import { ClipboardCheck, Hammer, Compass } from "lucide-react";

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
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const stages = [
  {
    icon: ClipboardCheck,
    step: "Assess",
    title: "Assess",
    desc: "Understand organizational challenges through structured diagnostics and strategic assessments.",
    deliverables: [
      "SCALE™ readiness assessment",
      "Technology stack audit",
      "Operational gap analysis",
    ],
  },
  {
    icon: Hammer,
    step: "Build",
    title: "Build",
    desc: "Implement practical solutions, improve systems and strengthen organizational capabilities.",
    deliverables: [
      "Process documentation & SOPs",
      "CRM and workflow buildout",
      "Communications planning",
    ],
  },
  {
    icon: Compass,
    step: "Lead",
    title: "Lead",
    desc: "Provide ongoing executive guidance, accountability and continuous improvement.",
    deliverables: [
      "Fractional executive support",
      "Strategic advisory sessions",
      "Implementation oversight",
    ],
  },
];

/**
 * Assess → Build → Lead — the YMBS engagement model. Positioned as a
 * central homepage section explaining what customers receive at each stage.
 * Light section, three equal columns on desktop.
 */
export default function AssessBuildLead() {
  return (
    <section
      className="py-16 md:py-24 bg-alt-section"
      aria-labelledby="assess-build-lead-heading"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="max-w-[1280px] mx-auto px-6"
      >
        <motion.div
          variants={fadeUp}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">
            Our transformation approach
          </p>
          <h2
            id="assess-build-lead-heading"
            className="text-3xl md:text-[2.5rem] font-bold text-[#1A2433] tracking-tight leading-[1.12]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Assess. Build. Lead.
          </h2>
          <p className="text-base md:text-lg text-zinc-600 leading-relaxed mt-4">
            A clear path from understanding what's holding you back to
            implementing solutions and sustaining the gains.
          </p>
          <p className="text-sm text-muted-foreground mt-3 max-w-xl mx-auto">
            The engagement models define how you work with us. Assess → Build →
            Lead defines how we approach your transformation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {stages.map((s, i) => (
            <motion.div
              variants={fadeUp}
              key={i}
              className="card-light rounded-2xl p-8 md:p-9 flex flex-col h-full relative"
            >
              {/* Step number badge */}
              <div className="flex items-center gap-4 mb-6">
                <span className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex-shrink-0">
                  <s.icon className="w-7 h-7 text-primary" aria-hidden="true" />
                </span>
                <span
                  className="text-4xl font-bold text-primary/30"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3
                className="text-[1.5rem] font-bold mb-3 text-[#1A2433]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {s.title}
              </h3>
              <p className="text-[15px] text-zinc-600 leading-relaxed mb-6">
                {s.desc}
              </p>

              <div className="mt-auto pt-5 border-t border-zinc-200">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                  What you receive
                </p>
                <ul className="space-y-2">
                  {s.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-sm text-[#1A2433]"
                    >
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-[10px] mt-0.5"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Connecting note: engagement models vs Assess → Build → Lead */}
        <p className="text-center text-sm text-muted-foreground mt-10 max-w-2xl mx-auto">
          The engagement models define how you work with us.{" "}
          <span className="text-[#1A2433] font-semibold">
            Assess → Build → Lead
          </span>{" "}
          defines how YMBS approaches your transformation.
        </p>
      </motion.div>
    </section>
  );
}
