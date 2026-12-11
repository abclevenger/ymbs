import { motion, Variants } from "framer-motion";
import {
  communicationsFrameworkLine,
  pillarCommunications,
} from "@/lib/communicationsLayer";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const pillarAccent: Record<string, string> = {
  Structure: "tracking-[0.18em]",
};

/**
 * "Communications strengthens every pillar" — shows strategic communications as
 * a shared layer across all five SCALE™ stages rather than a standalone service.
 */
export default function CommunicationsPillarLayer() {
  return (
    <section
      aria-labelledby="communications-layer-heading"
      className="py-20 md:py-24 bg-background border-t border-border"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
            Communications layer
          </p>
          <h2
            id="communications-layer-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mb-5 leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Communications strengthens every pillar
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            {communicationsFrameworkLine}
          </p>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="divide-y divide-border border-y border-border"
        >
          {pillarCommunications.map((pillar) => (
            <motion.li
              key={pillar.pillar}
              variants={fadeUp}
              className="grid gap-4 py-7 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10 md:items-start"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground"
                >
                  {pillar.letter}
                </span>
                <h3
                  className={`text-base font-semibold text-foreground ${pillarAccent[pillar.pillar] ?? ""}`}
                >
                  {pillar.pillar}
                </h3>
              </div>
              <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                {pillar.adds}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
