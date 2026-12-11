import { motion, Variants } from "framer-motion";
import { Megaphone } from "lucide-react";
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
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

/**
 * "Communications as a shared layer" — shows how strategic communications
 * contributes to each of the five SCALE™ pillars, so communications reads as a
 * layer across the framework rather than a fifth, separate service.
 */
export default function ScaleCommunicationsLayer() {
  return (
    <section className="py-20 md:py-24 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-primary" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Shared layer
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Communications strengthens every pillar
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {communicationsFrameworkLine}
          </p>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {pillarCommunications.map((p) => (
            <motion.li
              key={p.letter}
              variants={fadeUp}
              className="bg-card rounded-2xl border border-border p-6 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-base shrink-0">
                  {p.letter}
                </span>
                <h3 className="text-base font-bold text-foreground">
                  {p.pillar}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {p.adds}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        <p className="mt-8 text-sm text-muted-foreground max-w-3xl leading-relaxed">
          Communications is guided by a fractional chief communications officer
          working alongside the other disciplines, so messaging, positioning and
          reputation stay consistent as the organization changes.
        </p>
      </div>
    </section>
  );
}
