import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  PlayCircle,
  Award,
  Users,
  Package,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { track } from "@/lib/analytics";
import ScalePreviewModal from "@/components/ScalePreviewModal";

/**
 * Homepage hero — sunrise photograph, one responsive asset per breakpoint.
 *
 * The hosting layer strips every `class`, `style` and inline <style> block from
 * the prerendered HTML, so the hero layout is owned by the id-keyed rules in
 * src/index.css (see docs/website-transformation/CRITICAL-CSS-CONVENTION.md).
 * The Tailwind classes below mirror those rules for hydration consistency, but
 * the stylesheet is the single source of truth.
 *
 * The <picture> element (not a CSS background) is what makes each device fetch
 * only its own file. The matching preloads live in index.html and use the same
 * media queries, so the preloaded file is always the selected file.
 *
 * Priority hint: the preloads in index.html carry `fetchpriority="high"` for the
 * exact file each breakpoint selects, so the hero request starts at HTML parse
 * time with the right priority before this component exists. The <img> also
 * sets the attribute directly in an effect — React 18 does not recognise
 * `fetchPriority` (it warns and the lowercase prop fails typechecking), so the
 * attribute is applied on the node rather than rendered as a prop.
 *
 * COPY IS OWNED BY THE COMMUNICATIONS TEAM. Every string below is the approved
 * original wording — do not reword, shorten or "improve" it. The source of
 * truth is docs/website-transformation/HOMEPAGE-CONTENT-INVENTORY.md.
 */
const HERO_MOBILE_WEBP =
  "https://files.leadconnectorhq.com/file/6b25a9184654d87179c229ef/ymbs-hero-mobile.webp";
const HERO_MOBILE_JPG =
  "https://files.leadconnectorhq.com/file/6b25a918ee09a920148e62fc/ymbs-hero-mobile.jpg";
const HERO_TABLET_WEBP =
  "https://files.leadconnectorhq.com/file/6b25a918b3af337a829722cf/ymbs-hero-tablet.webp";
const HERO_TABLET_JPG =
  "https://files.leadconnectorhq.com/file/6b25a918b3af337a829722da/ymbs-hero-tablet.jpg";
const HERO_DESKTOP_WEBP =
  "https://files.leadconnectorhq.com/file/6b25a918b3af337a829722e0/ymbs-hero-desktop.webp";
const HERO_DESKTOP_JPG =
  "https://files.leadconnectorhq.com/file/6b25a9189e14be218ec797c9/ymbs-hero-desktop.jpg";

const HERO_ALT =
  "Sunrise over autumn mountain ridges with red foliage and morning mist.";

type ProofPoint = {
  icon: LucideIcon;
  label: string;
  /** Only the first point carried a description line in the approved copy. */
  detail?: string;
};

const proofPoints: ProofPoint[] = [
  {
    icon: Award,
    label: "Senior expertise, on your terms.",
    detail:
      "The right experience for a project, ongoing guidance, or hands-on support—without a full-time executive.",
  },
  {
    icon: Users,
    label: "Experienced specialists",
  },
  {
    icon: Package,
    label: "Ready-to-use frameworks",
  },
  {
    icon: Wrench,
    label: "Practical implementation",
  },
];

export default function HeroSection() {
  const [scaleOpen, setScaleOpen] = useState(false);
  const heroImgRef = useRef<HTMLImageElement>(null);

  // Apply the priority hint on the node: React 18 warns about the camelCase
  // `fetchPriority` prop and the lowercase form does not typecheck.
  useEffect(() => {
    heroImgRef.current?.setAttribute("fetchpriority", "high");
  }, []);

  return (
    <>
      <section
        id="hero-section"
        className="relative flex items-end justify-center overflow-hidden bg-dark-section text-white text-center px-6 pb-12"
      >
        <picture id="hero-picture" className="absolute inset-0 block">
          <source
            media="(max-width: 640px)"
            srcSet={HERO_MOBILE_WEBP}
            type="image/webp"
          />
          <source
            media="(max-width: 640px)"
            srcSet={HERO_MOBILE_JPG}
            type="image/jpeg"
          />
          <source
            media="(min-width: 641px) and (max-width: 1024px)"
            srcSet={HERO_TABLET_WEBP}
            type="image/webp"
          />
          <source
            media="(min-width: 641px) and (max-width: 1024px)"
            srcSet={HERO_TABLET_JPG}
            type="image/jpeg"
          />
          <source
            media="(min-width: 1025px)"
            srcSet={HERO_DESKTOP_WEBP}
            type="image/webp"
          />
          <img
            id="hero-image"
            src={HERO_DESKTOP_JPG}
            alt={HERO_ALT}
            width={1920}
            height={1080}
            loading="eager"
            ref={heroImgRef}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>

        {/* Uniform darkening so white text clears AA against the brightest sky. */}
        <div id="hero-overlay" aria-hidden="true" />
        {/* Directional scrim that keeps the sun clear of the copy. */}
        <div id="hero-scrim" aria-hidden="true" />

        <div id="hero-copy" className="relative z-10 w-full max-w-[640px]">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-primary mb-3 sm:mb-4">
            Built for the backbone of America.
          </p>

          <h1
            id="hero-heading"
            className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 leading-[1.08] tracking-tight text-white"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Senior expertise. Built for how you actually work.
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed mb-3">
            Get experienced support across Operations, Technology,
            Communications, and Leadership — flexibly engaged when you need it,
            without the overhead of a full-time executive team.
          </p>

          <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6 sm:mb-8">
            From identifying what's holding your business back to implementing
            practical solutions that move it forward, we help you get real
            results — one priority at a time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center lg:justify-start">
            <div className="flex flex-col items-center lg:items-start">
              <Link
                to="/contact"
                onClick={() => track.discoveryCallClick("hero")}
                className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-lg bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors"
              >
                Get Clarity
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <p className="mt-2 max-w-[17rem] text-xs sm:text-sm text-white/75 leading-snug text-center lg:text-left">
                Request a 30-minute conversation. We'll follow up to arrange it.
              </p>
            </div>

            <div className="flex flex-col items-center lg:items-start">
              <button
                type="button"
                onClick={() => {
                  track.assessmentStarted("SCALE");
                  setScaleOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-lg border border-white/40 bg-white/10 text-white font-semibold text-base hover:bg-white/20 transition-colors"
              >
                <PlayCircle className="w-5 h-5" aria-hidden="true" />
                Take the SCALE™ Assessment
              </button>
              <p className="mt-2 max-w-[17rem] text-xs sm:text-sm text-white/75 leading-snug text-center lg:text-left">
                A practical starting point to identify where the organization
                may need attention.
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Scale follows structure.
          </p>
        </div>

        <ScalePreviewModal open={scaleOpen} onOpenChange={setScaleOpen} />
      </section>

      {/* Proof strip — answers "what do I actually get?" before the fold ends. */}
      <section className="bg-dark-section border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4 text-center lg:text-left">
            What you get
          </p>

          <ul className="hidden lg:grid grid-cols-4 gap-x-6 gap-y-4">
            {proofPoints.map(({ icon: Icon, label, detail }) => (
              <li key={label} className="flex gap-2.5 text-sm text-white/85">
                <Icon
                  className="w-4 h-4 mt-0.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-white">{label}</p>
                  {detail && (
                    <p className="mt-0.5 text-white/70 leading-snug">
                      {detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 lg:hidden">
            {proofPoints.map(({ icon: Icon, label, detail }) => (
              <li key={label} className="flex gap-2.5 text-sm text-white/85">
                <Icon
                  className="w-4 h-4 mt-0.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-white">{label}</p>
                  {detail && (
                    <p className="mt-0.5 text-white/70 leading-snug">
                      {detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
