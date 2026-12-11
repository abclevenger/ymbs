import { motion, Variants } from "framer-motion";
import { CheckCircle2, Compass, Target } from "lucide-react";
import {
  communicationsFrameworkLine,
  communicationsLeadershipOpportunities,
  pillarCommunications,
  vitalConnections,
} from "@/lib/communicationsLayer";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

/**
 * Communications as a shared layer across the SCALE™ pillars, plus how the
 * V.I.T.A.L.™ method connects to discovery, roadmaps, packaged offerings and
 * measurement. Rendered on the Communications discipline page.
 */
export default function CommunicationsStrategicLayer() {
  return (
    <>
      {/* Pillar contribution */}
      <section className="py-20 bg-white border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">
              A shared layer, not a separate silo
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4 text-[#1A2433]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Communications strengthens every SCALE™ pillar
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed">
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
                className="bg-light-section rounded-2xl border border-zinc-200 p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-lg bg-primary text-black flex items-center justify-center font-bold text-base shrink-0">
                    {p.letter}
                  </span>
                  <h3 className="text-base font-bold text-[#1A2433]">
                    {p.pillar}
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {p.adds}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* V.I.T.A.L. connections */}
      <section className="py-20 bg-light-section border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-4">
              <Compass className="w-5 h-5 text-primary" aria-hidden="true" />
              <p className="text-primary font-bold text-sm tracking-widest uppercase">
                V.I.T.A.L.™ in practice
              </p>
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold mb-4 text-[#1A2433]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              How the communications method connects to the work
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Discovery, V.I.T.A.L.™, packaged offerings and measurement are not
              separate products. They are the same communications method applied
              at different depths.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-4 md:grid-cols-2"
          >
            {vitalConnections.map((v) => (
              <motion.div
                key={v.method}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-zinc-200 p-6"
              >
                <h3
                  className="text-base font-bold mb-2 text-[#1A2433]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {v.method}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {v.connection}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Leadership opportunities */}
      <section className="py-20 bg-white border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-5 h-5 text-primary" aria-hidden="true" />
              <p className="text-primary font-bold text-sm tracking-widest uppercase">
                Where communications leadership helps most
              </p>
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold text-[#1A2433]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Five places senior communications counsel earns its keep
            </h2>
          </div>

          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {communicationsLeadershipOpportunities.map((o) => (
              <li
                key={o.title}
                className="bg-light-section rounded-2xl border border-zinc-200 p-6 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-[#1A2433] mb-1">
                    {o.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {o.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
