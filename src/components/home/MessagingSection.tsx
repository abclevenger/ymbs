import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import { ArrowRight, MessageSquare, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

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
 * Homepage introduction to Michelle Griffith's strategic messaging work.
 * Links to the full /strategic-messaging page. Copy is limited to verified
 * claims (APR credential, approved bio language).
 *
 * The primary CTA deep-links to the contact form with the
 * "Strategic Messaging & Communications" service preselected
 * (see src/lib/contactPreselect.ts).
 */
export default function MessagingSection() {
  return (
    <section className="py-20 md:py-24 bg-alt-section border-y border-border">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-5">
              Strategic Messaging &amp; Communications
            </h2>
            <p className="text-[15px] md:text-base text-muted-foreground leading-relaxed mb-6">
              If your team explains what you do five different ways, a website
              rebuild is a good time to get everyone on the same page. Michelle
              Griffith helps businesses and nonprofits clarify what they do, who
              they serve, and how to talk about their work. Work with Michelle on
              a standalone messaging project or bring her in before YMBS designs
              and builds your new site.
            </p>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-8">
              <BadgeCheck className="w-5 h-5 text-primary shrink-0" />
              <span>Michelle Griffith, APR — Accredited in Public Relations</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              >
                <Link to="/contact?service=strategic-messaging">
                  Talk About Your Messaging
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="font-semibold">
                <Link to="/strategic-messaging">
                  Explore Strategic Messaging
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="card-light p-8 md:p-10">
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <MessageSquare className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">
              What gets settled
            </h3>
            <ul className="space-y-4">
              {[
                "What you do — in plain language, not internal shorthand",
                "Who you serve, and which audience you speak to first",
                "What you want people to understand or do next",
                "Language your staff, board, and partners can reuse",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-[15px] text-foreground leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
