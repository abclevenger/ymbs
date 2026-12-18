import { motion, Variants } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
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

interface EngagementMode {
  title: string;
  desc: string;
  benefits: string[];
  bestFit: string;
  cta: { label: string; href: string; pillar: string };
}

const modes: EngagementMode[] = [
  {
    title: "Project-Based",
    desc: "For organizations with a defined challenge, initiative, or deliverable that needs experienced execution.",
    benefits: [
      "Defined objectives and project scope",
      "Clear deliverables and milestones",
      "Implementation responsibilities mapped",
    ],
    bestFit: "Organizations facing a specific challenge or initiative.",
    cta: { label: "Discuss your project", href: "/contact", pillar: "project" },
  },
  {
    title: "Fractional Leadership",
    desc: "For organizations requiring senior-level expertise without a full-time executive appointment.",
    benefits: [
      "Ongoing strategic leadership",
      "Executive accountability and oversight",
      "Leadership continuity without full-time overhead",
    ],
    bestFit:
      "Organizations that need senior expertise but can't justify a full-time hire.",
    cta: {
      label: "Explore fractional leadership",
      href: "/integrated-executive-advisory",
      pillar: "leadership",
    },
  },
  {
    title: "Strategic Advisory",
    desc: "For organizations requiring independent expertise, evaluation, and decision support for important decisions.",
    benefits: [
      "Strategic assessments and recommendations",
      "Technology and vendor evaluations",
      "Executive decision support and planning",
    ],
    bestFit:
      "Organizations needing experienced guidance for critical decisions.",
    cta: { label: "Explore advisory", href: "/contact", pillar: "advisory" },
  },
  {
    title: "Implementation",
    desc: "For organizations that understand their challenges but need experienced help executing solutions.",
    benefits: [
      "Systems implementation and integration",
      "Process improvements and automation",
      "Change management and knowledge transfer",
    ],
    bestFit: "Organizations ready to execute but lacking internal capacity.",
    cta: {
      label: "Discuss implementation",
      href: "/contact",
      pillar: "implementation",
    },
  },
];

/**
 * Engagement Models — four ways to work with YMBS. Visually consistent
 * cards with benefits, best-fit profile, and contextual CTAs. Positioned
 * as engagement options, not a competing service section.
 *
 * Relationship to Assess → Build → Lead:
 *   The four engagement models define HOW customers work with YMBS.
 *   Assess → Build → Lead defines HOW YMBS approaches transformation.
 */
export default function EngagementModels() {
  return (
    <section
      className="py-16 md:py-24 bg-light-section border-t border-zinc-100"
      aria-labelledby="engagement-models-heading"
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
            How you can work with us
          </p>
          <h2
            id="engagement-models-heading"
            className="text-3xl md:text-[2.5rem] font-bold text-[#1A2433] tracking-tight leading-[1.12]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            The right expertise. The right level of engagement.
          </h2>
          <p className="text-base md:text-lg text-zinc-600 leading-relaxed mt-4">
            Whether you need help solving a specific challenge, implementing a
            complex initiative, or accessing ongoing executive leadership, YMBS
            adapts to the needs of your organization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {modes.map((m, i) => (
            // The motion wrapper owns the entrance animation (it writes an
            // inline transform). The card itself sits inside so the CSS
            // hover/focus transform is never overridden by that inline style.
            <motion.div variants={fadeUp} key={i} className="h-full">
              <div className="card-light card-interactive group/card rounded-2xl p-7 md:p-8 flex flex-col h-full">
                <h3
                  className="text-[1.35rem] font-bold mb-3 text-[#1A2433]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {m.title}
                </h3>
                <p className="text-[15px] text-zinc-600 leading-relaxed mb-6">
                  {m.desc}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {m.benefits.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-[#1A2433]"
                    >
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-0.5"
                        aria-hidden="true"
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 border-t border-zinc-200">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Best fit
                  </p>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                    {m.bestFit}
                  </p>
                  <Link
                    to={m.cta.href}
                    onClick={() =>
                      track.discoveryCallClick(`engagement_${m.cta.pillar}`)
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary underline-offset-4 decoration-2 group-hover/card:underline group-focus-within/card:underline"
                  >
                    {m.cta.label}
                    <ArrowRight className="w-4 h-4 transition-transform duration-[250ms] ease-out group-hover/card:translate-x-1 group-focus-within/card:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Connecting note: engagement models vs Assess → Build → Lead */}
        <motion.p
          variants={fadeUp}
          className="text-center text-sm text-muted-foreground mt-10 max-w-2xl mx-auto"
        >
          These engagement models define how you work with YMBS.{" "}
          <span className="text-[#1A2433] font-semibold">
            Assess → Build → Lead
          </span>{" "}
          defines how YMBS approaches your transformation.
        </motion.p>
      </motion.div>
    </section>
  );
}
