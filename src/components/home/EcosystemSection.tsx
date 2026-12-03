import { motion, Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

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

/**
 * YMBS ecosystem — shows how YMBS, SCALE™, V.I.T.A.L.™, Elevation, and the
 * Living Technology Record connect as one integrated capability set.
 * Uses only verified framework data from the existing registry.
 */
const ecosystemItems = [
  {
    name: "YMBS",
    role: "Strategic advisory & implementation",
    desc: "Fractional senior expertise across four disciplines — Operations, Technology, Communications, and Leadership.",
    link: "/services",
    linkText: "Explore services",
    featured: true,
  },
  {
    name: "SCALE™",
    role: "Organizational readiness framework",
    desc: "Structure, Culture, Alignment, Liability & Governance, and Execution — the operating system behind everything we do.",
    link: "/scale",
    linkText: "Explore SCALE™",
  },
  {
    name: "V.I.T.A.L.™",
    role: "Communications methodology",
    desc: "Visibility → Interest → Trial → Acceptance → Loyalty — putting SCALE™ into action in PR and marketing work.",
    link: "/scale#vital",
    linkText: "See V.I.T.A.L.™",
  },
  {
    name: "Elevation",
    role: "Client service delivery platform",
    desc: "The platform where clients track progress, manage deliverables, and stay connected to their advisory team.",
    link: "/elevation",
    linkText: "Explore Elevation",
  },
  {
    name: "Living Technology Record",
    role: "Technology intelligence & management",
    desc: "A maintained record of every technology asset, vendor, contract, renewal, and cost — kept current instead of discovered during a crisis.",
    link: "/services/technology",
    linkText: "Explore Technology",
  },
];

export default function EcosystemSection() {
  return (
    <section
      className="py-16 md:py-24 bg-alt-section"
      aria-labelledby="ecosystem-heading"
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
            The YMBS ecosystem
          </p>
          <h2
            id="ecosystem-heading"
            className="text-3xl md:text-[2.5rem] font-bold text-[#1A2433] tracking-tight leading-[1.12]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Connected capabilities. One coordinated approach.
          </h2>
          <p className="text-base md:text-lg text-zinc-600 leading-relaxed mt-4">
            YMBS brings together advisory, frameworks, and tools so your
            organization isn't managing disconnected vendors — it's working with
            one integrated partner.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {ecosystemItems.map((item) => (
            <motion.div
              variants={fadeUp}
              key={item.name}
              className={`rounded-2xl p-7 md:p-8 flex flex-col h-full transition-all ${
                item.featured
                  ? "bg-[#1A2433] text-white border border-primary/30 lg:row-span-1 lg:col-span-1"
                  : "card-light border border-zinc-200"
              }`}
            >
              <h3
                className={`text-xl font-bold mb-2 ${
                  item.featured ? "text-white" : "text-[#1A2433]"
                }`}
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {item.name}
              </h3>
              <p
                className={`text-sm font-semibold mb-4 ${
                  item.featured ? "text-primary" : "text-primary"
                }`}
              >
                {item.role}
              </p>
              <p
                className={`text-[15px] leading-relaxed mb-6 flex-1 ${
                  item.featured ? "text-zinc-300" : "text-zinc-600"
                }`}
              >
                {item.desc}
              </p>
              <Link
                to={item.link}
                className={`inline-flex items-center gap-2 text-sm font-bold transition-all hover:gap-3 ${
                  item.featured ? "text-primary" : "text-primary"
                }`}
              >
                {item.linkText}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
