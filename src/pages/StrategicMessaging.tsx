import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, Variants } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Compass,
  FileText,
  LayoutTemplate,
  MessageSquare,
  Mic,
  MousePointerClick,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import SEOHead from "@/components/SEOHead";
import { track, initScrollDepthTracking } from "@/lib/analytics";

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

const clarityItems = [
  {
    icon: Compass,
    title: "What you do",
    body: "A plain-language description of the work you actually do — not the version that only makes sense inside your organization.",
  },
  {
    icon: Users,
    title: "Who you serve",
    body: "The audiences that matter most, what each one needs to understand, and which one you are speaking to first.",
  },
  {
    icon: MousePointerClick,
    title: "What you want people to do next",
    body: "The action behind the message: call, apply, refer, enroll, donate, or ask a question.",
  },
  {
    icon: MessageSquare,
    title: "How your team says it",
    body: "Language your staff, board, and partners can reuse without rewriting it every time they describe the organization.",
  },
];

const rebuildSteps = [
  {
    icon: FileText,
    step: "1",
    title: "Messaging decisions come first",
    body: "Before a page is designed, you agree on audience, positioning, and the core messages the site has to carry.",
  },
  {
    icon: LayoutTemplate,
    step: "2",
    title: "Copy is written from those decisions",
    body: "Website copy is drafted from the agreed messages, so the site says what your team has already approved.",
  },
  {
    icon: Compass,
    step: "3",
    title: "Page structure follows how people decide",
    body: "Pages are ordered around the questions your audiences actually ask, not around your internal org chart.",
  },
  {
    icon: MousePointerClick,
    step: "4",
    title: "Calls to action match the message",
    body: "Each page ends with one clear next step that lines up with what the page just told the reader.",
  },
];

const executiveSituations = [
  "A major announcement or organizational change needs a clear communications plan.",
  "Executives need preparation for interviews, testimony, presentations, or difficult questions.",
  "The organization lacks defined crisis-response roles, messages, or approval procedures.",
  "Stakeholders are receiving inconsistent information across channels.",
  "Leadership describes the organization differently depending on who is speaking.",
];

export default function StrategicMessaging() {
  useEffect(() => {
    track.highIntentPageView("/strategic-messaging", "Communications");
    const cleanup = initScrollDepthTracking("/strategic-messaging");
    return cleanup;
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <SEOHead
        title="Strategic Messaging & Communications | Michelle Griffith, APR"
        description="Michelle Griffith, APR helps small businesses and nonprofits agree on what to say, who needs to hear it, and how to put it into words their team can use."
        canonical="/strategic-messaging"
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Strategic Messaging & Communications",
            description:
              "Strategic messaging and communications engagements that clarify what an organization does, who it serves, and what it wants people to understand or do next.",
            serviceType: "Strategic Communications Consulting",
            url: "https://ymbs.pro/strategic-messaging",
            provider: {
              "@type": "Organization",
              name: "Yellow Mountain Business Solutions",
              url: "https://ymbs.pro",
            },
            areaServed: [{ "@type": "Country", name: "United States" }],
            audience: {
              "@type": "BusinessAudience",
              audienceType:
                "Small and mid-sized businesses, nonprofits, law firms, and mission-driven organizations",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Strategic Messaging & Communications",
            description:
              "Michelle Griffith, APR helps organizations agree on what to say, who needs to hear it, and how to put it into words their team can use.",
            url: "https://ymbs.pro/strategic-messaging",
          },
        ]}
      />

      {/* HERO */}
      <section className="relative bg-dark-section overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,160,23,0.10),transparent_60%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 pt-10 pb-20 md:pt-12 md:pb-28">
          <div className="mb-8">
            <Breadcrumbs />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs md:text-sm font-semibold text-primary mb-5 uppercase tracking-[0.15em]"
            >
              Strategic Messaging &amp; Communications
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Strategic Messaging &amp; Communications
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-4"
            >
              Michelle Griffith helps your team agree on what you do, who you
              serve, and how to explain it consistently across your website,
              presentations, and stakeholder communications.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="text-base text-zinc-400 leading-relaxed mb-8"
            >
              Available as a standalone messaging project, or as part of a YMBS
              website rebuild.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              >
                <Link
                  to="/contact?service=strategic-messaging"
                  onClick={() =>
                    track.discoveryCallClick("strategic-messaging-hero")
                  }
                >
                  Talk About Your Messaging
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/michelle-griffith">Meet Michelle Griffith</Link>
              </Button>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 text-sm text-zinc-400"
            >
              <BadgeCheck className="w-5 h-5 text-primary shrink-0" />
              <span>
                Michelle Griffith, APR — Accredited in Public Relations
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHAT MICHELLE HELPS YOU SETTLE */}
      <section className="py-20 md:py-28 bg-light-section">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-6"
        >
          <motion.div variants={fadeUp} className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4">
              The work
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-5">
              Four questions that decide whether your message holds
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Messaging work is not a tagline exercise. It is deciding, in plain
              language, what your organization is and how everyone who speaks
              for it should describe it.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {clarityItems.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="card-light p-7 md:p-8"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TWO WAYS TO WORK WITH MICHELLE */}
      <section className="py-20 md:py-28 bg-alt-section border-y border-border">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-6"
        >
          <motion.div variants={fadeUp} className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4">
              Two ways to engage
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-5">
              Standalone messaging work, or part of a website rebuild
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Some organizations need the message settled before anything else
              happens. Others are rebuilding the website and want the messaging
              decided as part of it. Both are available.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div variants={fadeUp} className="card-light p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-3">
                Option one
              </p>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Strategic messaging as its own engagement
              </h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-6">
                A focused engagement to settle audience, positioning, and core
                messages — independent of any website project. Useful when
                leadership, staff, and partners are describing the organization
                differently and it is starting to cost you.
              </p>
              <ul className="space-y-3">
                {[
                  "Audience and stakeholder clarity",
                  "Positioning and core messages",
                  "Language your team can reuse",
                  "A reference your staff and board can work from",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-[15px] text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="card-light p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-3">
                Option two
              </p>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Messaging inside a YMBS website rebuild
              </h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-6">
                When YMBS rebuilds a website, messaging can be part of the
                project. Decisions about audience, positioning, and messages
                guide the website copy, the page structure, and the calls to
                action — so the site is built on agreed language instead of
                written around it afterward.
              </p>
              <ul className="space-y-3">
                {[
                  "Messaging decisions made before design",
                  "Website copy drafted from approved messages",
                  "Page structure built around how audiences decide",
                  "Calls to action that match the message",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-[15px] text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* HOW SHE WORKS WITH THE WEBSITE TEAM */}
      <section className="py-20 md:py-28 bg-light-section">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-6"
        >
          <motion.div variants={fadeUp} className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4">
              Working together
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-5">
              How Michelle works with the YMBS website team
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Messaging and build are two different jobs, and they run in that
              order. Michelle leads the messaging and communications work;
              Ashley leads the technology and implementation side. The sequence
              keeps the site from being designed around language nobody has
              agreed on yet.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rebuildSteps.map((step) => (
              <motion.div
                key={step.title}
                variants={fadeUp}
                className="card-light p-7"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <step.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                    Step {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* EXECUTIVE + CRISIS COMMUNICATIONS */}
      <section className="py-20 md:py-28 bg-dark-section relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,160,23,0.06),transparent_70%)] pointer-events-none" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative max-w-7xl mx-auto px-6"
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <motion.div variants={fadeUp}>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4">
                Executive &amp; crisis communications
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-5">
                When the message has to hold under pressure
              </h2>
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Some communications work is not about a website at all. It is
                about a leader walking into a room, a board meeting, a media
                interview, or a difficult announcement — and being prepared for
                the hardest questions.
              </p>
              <p className="text-[15px] text-zinc-400 leading-relaxed mb-8">
                Michelle helps leaders prepare for difficult announcements,
                media interviews, and sensitive stakeholder conversations.
                Crisis planning is available by appointment — it is preparation,
                not an on-call emergency response service.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              >
                <Link
                  to="/contact?service=strategic-messaging"
                  onClick={() =>
                    track.discoveryCallClick("strategic-messaging-executive")
                  }
                >
                  Talk About Executive Communications
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="card-dark p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Situations this work covers
                </h3>
              </div>
              <ul className="space-y-4">
                {executiveSituations.map((situation) => (
                  <li key={situation} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-[15px] text-zinc-300 leading-relaxed">
                      {situation}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-white/10 flex items-start gap-3">
                <Mic className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Includes executive and spokesperson coaching, message
                  frameworks, stakeholder communication plans, and difficult
                  Q&amp;A preparation.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* BACKGROUND + RELATED */}
      <section className="py-20 md:py-28 bg-light-section">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-7xl mx-auto px-6"
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div variants={fadeUp}>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4">
                Background
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-5">
                Who you would be working with
              </h2>
              <p className="text-[15px] text-muted-foreground leading-relaxed mb-6">
                Michelle Griffith aligns strategic communications,
                organizational positioning, and growth strategy. Before joining
                YMBS, she spent more than a decade at Clearview Communications,
                including leadership of the firm, and served in national
                communications and crisis-response roles. Organizations bring
                her in when reputation, stakeholder trust, or a critical public
                moment is on the line.
              </p>
              <div className="flex items-start gap-3 mb-8">
                <BadgeCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-[15px] text-foreground">
                  <span className="font-semibold">
                    Accredited in Public Relations (APR)
                  </span>{" "}
                  — Universal Accreditation Board / PRSA.
                </p>
              </div>
              <Link
                to="/michelle-griffith"
                className="text-primary font-bold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all"
              >
                Michelle Griffith&apos;s full profile
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-4">
                Related
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-6">
                Where this fits in the rest of YMBS
              </h2>
              <div className="space-y-3">
                {[
                  {
                    label: "Communications services overview",
                    href: "/services/communications",
                    desc: "Executive communications, reputation, and messaging support.",
                  },
                  {
                    label: "Executive readiness & stakeholder communications",
                    href: "/case-studies/executive-readiness-stakeholder-comms",
                    desc: "A representative engagement: messaging framework, stakeholder plan, and difficult Q&A preparation.",
                  },
                  {
                    label: "Verified experience & deliverables",
                    href: "/client-results",
                    desc: "The experience YMBS can substantiate, and what engagements produce.",
                  },
                  {
                    label: "SCALE™ organizational assessment",
                    href: "/scale/assessment",
                    desc: "Where communications readiness fits into the five SCALE™ dimensions.",
                  },
                ].map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="block card-light p-5 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                          {link.label}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                          {link.desc}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 bg-dark-section relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,160,23,0.08),transparent_70%)] pointer-events-none" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative max-w-4xl mx-auto px-6 text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-5"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Start with the message
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg text-zinc-300 leading-relaxed mb-9 max-w-2xl mx-auto"
          >
            Tell us how your organization currently describes itself, and where
            the versions disagree. That is usually enough to see what needs
            settling.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            >
              <Link
                to="/contact?service=strategic-messaging"
                onClick={() =>
                  track.discoveryCallClick("strategic-messaging-final")
                }
              >
                Talk About Your Messaging
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/scale/assessment">Take the SCALE™ Assessment</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
