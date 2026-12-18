import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { track } from "@/lib/analytics";
import { ShieldCheck, Layers, Users, Wrench } from "lucide-react";
import { useState } from "react";
import ScalePreviewModal from "@/components/ScalePreviewModal";

const proofPoints = [
  {
    icon: Users,
    label: "Senior expertise, on your terms.",
    detail:
      "The right experience for a project, ongoing guidance, or hands-on support—without a full-time executive.",
  },
  {
    icon: ShieldCheck,
    label: "Experienced specialists",
  },
  {
    icon: Layers,
    label: "Ready-to-use frameworks",
  },
  {
    icon: Wrench,
    label: "Practical implementation",
  },
];

/**
 * Homepage hero — dark navy treatment with the existing Appalachian
 * ridge background image and parallax. Copy is Michelle's approved wording.
 *
 * Eyebrow: "Built for the backbone of America." (audience/brand statement).
 * H1:      "Senior expertise. Built for how you actually work." (core value proposition).
 * Mobile: stacks vertically with the proof panel beneath the hero copy.
 */
export default function HeroSection() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const [scaleOpen, setScaleOpen] = useState(false);

  return (
    <section
      id="hero-section"
      className="relative pt-28 pb-16 md:pt-32 md:pb-20 flex items-center text-left px-6 overflow-hidden bg-dark-section"
    >
      {/* Ridge photo is a CSS background, not an <img>.
          As an <img> it was the mobile LCP element: a 547 KB JPEG that
          Lighthouse measured at 7.7s LCP against a 1.6s FCP. Because it sits
          behind two gradient overlays and is decorative, it is not a
          meaningful LCP candidate — moving it to CSS lets the H1 paint at FCP
          (~1.6s) while the photo streams in underneath. The parallax transform
          and every overlay are unchanged, so the visual result is identical.

          No opacity animation here. This div IS the LCP element (it paints the
          largest area on mobile), so fading it in from 0 made the browser
          record LCP only once the 1.6s fade finished — measured as a 1520ms gap
          between FCP and LCP in a local trace. The inner div already sets the
          resting opacity, so dropping the fade changes nothing visually at
          rest; it only lets LCP land at first paint. The scale-in stays. */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ y }}
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        {/* id="hero-ridge" is load-bearing: the hosting layer strips every
            class and style attribute from the prerendered HTML, so this
            background could only paint after React hydrated and re-applied
            the classes — measured as a 5.7s mobile LCP against a 0.9s FCP.
            The id survives that stripping, so src/index.css carries a matching
            critical-CSS rule that paints this image at HTML parse time.

            NO inline backgroundImage here on purpose. The stylesheet is the
            single owner of the image URL, because it is the only copy that
            survives to the browser before hydration. An inline style would be
            stripped pre-hydration and then re-applied by React afterwards,
            which — once the CSS carries breakpoint-scoped sources — would
            override the responsive rule and force a second download of the
            desktop file on mobile. Keep the id and the opacity values in sync
            with the "CRITICAL HERO CSS" block in src/index.css. */}
        <div
          id="hero-ridge"
          className="absolute inset-0 bg-cover bg-center opacity-35 md:opacity-55 contrast-[1.12] saturate-[0.82] brightness-[0.92]"
        />
        {/* Horizontal: darkest on the left for headline readability, opening
            toward the right so mountain ridgelines become visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08172A]/95 via-[#08172A]/72 to-[#08172A]/50" />
        {/* Vertical: anchor the top and bottom for editorial depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08172A]/45 via-transparent to-[#08172A]/90" />
        {/* Soft vignette for premium framing (clear center-right) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_62%_42%,transparent_48%,rgba(8,23,42,0.55))]" />
        {/* Mobile: slightly stronger wash to keep small screens dark & simple */}
        <div className="absolute inset-0 bg-[#08172A]/35 md:hidden" />
      </motion.div>

      {/* Hero copy is NOT gated on a JS animation.
          It used to start at opacity:0 and fade in via framer-motion, which
          meant the H1 could not paint until the bundle had parsed, hydrated
          and started the animation — the actual cause of the 7.7s mobile LCP
          against a 1.6s FCP. Painting it immediately makes the H1 the LCP
          element at first paint. The ridge background is not faded in, so it
          cannot delay LCP either.

          id="hero-copy" is load-bearing: #hero-ridge is absolutely positioned,
          so once the hosting layer strips these classes the ridge would paint
          over the headline. The critical-CSS rule in src/index.css restores
          position/z-index for this id. Keep the id. */}
      <div
        id="hero-copy"
        className="relative z-10 w-full max-w-[1280px] mx-auto text-white"
      >
        {/* fr units (not %) so the column gap is subtracted from the track
            space instead of being added on top of it — 58%+42%+gap overflowed
            the viewport by 32px at 1280. */}
        <div className="grid md:grid-cols-[58fr_42fr] gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN — copy */}
          <div className="max-w-xl">
            <p className="text-xs md:text-base font-semibold text-primary mb-4 md:mb-5 uppercase tracking-[0.12em] md:tracking-[0.15em]">
              Built for the backbone of America.
            </p>

            <h1
              className="text-[2.25rem] md:text-6xl lg:text-[4.25rem] font-bold mb-4 md:mb-5 text-balance leading-[1.05] tracking-tight text-white"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Senior expertise. Built for how you actually work.
            </h1>

            <p className="text-base md:text-xl text-zinc-100 mb-3 md:mb-4 leading-relaxed text-balance font-medium">
              Get experienced support across Operations, Technology,
              Communications, and Leadership — flexibly engaged when you need
              it, without the overhead of a full-time executive team.
            </p>

            <div className="text-sm md:text-lg text-zinc-200 mb-6 md:mb-8 leading-relaxed text-balance">
              <p>
                From identifying what's holding your business back to
                implementing practical solutions that move it forward, we help
                you get real results — one priority at a time.
              </p>
            </div>

            <div className="mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-2">
                <button
                  className="btn-glow w-full sm:w-auto bg-primary text-black hover:bg-primary/90 font-bold text-sm md:text-base px-8 md:px-10 h-14 rounded-full transition-all duration-300 hover:-translate-y-1"
                  onClick={() => {
                    track.discoveryCallClick("hero");
                    navigate("/contact");
                  }}
                >
                  Get Clarity
                </button>
                <button
                  className="w-full sm:w-auto bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:text-white font-semibold text-sm md:text-base px-8 md:px-10 h-14 rounded-full transition-all duration-300 backdrop-blur-md"
                  onClick={() => {
                    track.assessmentStarted("SCALE");
                    track.assessmentFunnelStep("SCALE", "hero_preview_open");
                    setScaleOpen(true);
                  }}
                >
                  Take the SCALE™ Assessment
                </button>
              </div>
              {/* CTA microcopy — each line sits directly beneath its button */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-4">
                <p className="text-xs text-muted-foreground font-medium tracking-wide sm:flex-1 sm:max-w-[220px]">
                  Request a 30-minute conversation. We’ll follow up to arrange
                  it.
                </p>
                <p className="text-xs text-muted-foreground font-medium tracking-wide sm:flex-1 sm:max-w-[260px]">
                  A practical starting point to identify where the organization
                  may need attention.
                </p>
              </div>
            </div>

            <p className="text-sm font-medium text-primary/90 tracking-wide">
              Scale follows structure.
            </p>
          </div>

          {/* RIGHT COLUMN — editorial proof panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block self-start lg:mt-[-8px]"
          >
            <div className="rounded-2xl bg-background border border-primary/25 p-10 lg:p-14 lg:mr-2 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
              <p
                className="text-xl lg:text-2xl font-bold text-foreground mb-10 lg:mb-12 tracking-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                What you get
              </p>
              <ul className="space-y-9 lg:space-y-10">
                {proofPoints.map(({ icon: Icon, label, detail }) => (
                  <li key={label} className="flex items-center gap-5">
                    <span className="flex items-center justify-center w-13 h-13 lg:w-14 lg:h-14 rounded-full bg-primary/10 border border-primary/20 flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="text-lg lg:text-xl text-foreground font-medium leading-snug">
                        {label}
                      </span>
                      {detail && (
                        <span className="text-sm text-zinc-600 leading-relaxed">
                          {detail}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Mobile proof panel — stacked beneath hero copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden mt-10"
        >
          <div className="rounded-2xl bg-background border border-primary/25 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <p
              className="text-base font-bold text-foreground mb-5 tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              What you get
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {proofPoints.map(({ icon: Icon, label, detail }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-sm text-foreground font-medium leading-snug">
                      {label}
                    </span>
                    {detail && (
                      <span className="text-xs text-zinc-600 leading-snug">
                        {detail}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      <ScalePreviewModal open={scaleOpen} onOpenChange={setScaleOpen} />
    </section>
  );
}
