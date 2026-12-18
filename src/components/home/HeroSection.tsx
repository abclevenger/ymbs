import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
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
/**
 * Sunless variants. The photograph ships without a sun so the painted
 * `.sunset-sun` layer is the only sun on screen — with the sunny originals the
 * photographed sun stayed put while the painted one climbed, showing two suns.
 */
const HERO_MOBILE_WEBP =
  "https://files.leadconnectorhq.com/file/6b25b3cfb3af337a82986301/ymbs-hero-mobile-nosun.webp";
const HERO_MOBILE_JPG =
  "https://files.leadconnectorhq.com/file/6b25b3cfdd5f6a8bea5fd597/ymbs-hero-mobile-nosun.jpg";
const HERO_TABLET_WEBP =
  "https://files.leadconnectorhq.com/file/6b25b3cfd3d58a684be00890/ymbs-hero-tablet-nosun.webp";
const HERO_TABLET_JPG =
  "https://files.leadconnectorhq.com/file/6b25b3cfa35c70a8c3adbc64/ymbs-hero-tablet-nosun.jpg";
const HERO_DESKTOP_WEBP =
  "https://files.leadconnectorhq.com/file/6b25b3cf2bf66533592908ae/ymbs-hero-desktop-nosun.webp";
const HERO_DESKTOP_JPG =
  "https://files.leadconnectorhq.com/file/6b25b3cfee09a920148fa7fb/ymbs-hero-desktop-nosun.jpg";

const HERO_ALT =
  "Sunrise over autumn mountain ridges with red foliage and morning mist.";

/**
 * Sun position (x, y) and horizon line (hz) in *image* pixels for each crop,
 * plus the object-position vertical factor (`py`) that #hero-image uses.
 * The sunrise effect maps these into hero coordinates with the same cover math
 * the browser applies, so the sun always crests the real ridgeline.
 */
const SUN_POS = {
  desktop: { w: 1920, h: 1080, x: 1381, y: 226, hz: 252, d: 22, py: 0.4 },
  tablet: { w: 1152, h: 1536, x: 713, y: 491, hz: 521, d: 22, py: 0.5 },
  mobile: { w: 864, h: 1536, x: 463, y: 491, hz: 521, d: 22, py: 0.5 },
} as const;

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

type Geometry = {
  sx: number;
  hz: number;
  d: number;
  start: number;
  end: number;
  /**
   * True when the corridor between the header and the copy was tighter than the
   * orb, so the climb was abandoned and the orb parks just above the ridge.
   */
  capped: boolean;
  /** True when no corridor exists and the orb must not be painted at all. */
  hidden: boolean;
};

export default function HeroSection() {
  const [scaleOpen, setScaleOpen] = useState(false);
  const pinRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const sunsetClipRef = useRef<HTMLDivElement>(null);
  const sunsetSunRef = useRef<HTMLDivElement>(null);
  const sunsetDuskRef = useRef<HTMLDivElement>(null);
  const sunriseGlowRef = useRef<HTMLDivElement>(null);
  const sunriseCueRef = useRef<HTMLDivElement>(null);

  // Apply the priority hint on the node: React 18 warns about the camelCase
  // `fetchPriority` prop and the lowercase form does not typecheck.
  useEffect(() => {
    heroImgRef.current?.setAttribute("fetchpriority", "high");
  }, []);

  // Scroll-driven sunrise. The hero is sticky inside #sunrise-pin, so scrolling
  // through the pin drives the effect instead of sliding the hero away.
  useEffect(() => {
    const pin = pinRef.current;
    const hero = heroSectionRef.current;
    const img = heroImgRef.current;
    const clip = sunsetClipRef.current;
    const sun = sunsetSunRef.current;
    const dusk = sunsetDuskRef.current;
    const glow = sunriseGlowRef.current;
    const cue = sunriseCueRef.current;
    if (!pin || !hero || !img || !clip || !sun || !dusk) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let intro = reduce ? 1 : 0;
    let ticking = false;
    let scrollFrame = 0;
    let introFrame = 0;
    let geom: Geometry | null = null;

    /**
     * Everything that only changes on resize: the cover math, the orb size and
     * the travel corridor. Measuring the copy once per resize keeps the
     * per-frame work to a single rect read on the pin.
     *
     * Corridor priorities, in order:
     *   1. never overlap the copy block (headline, body, buttons)
     *   2. never go under the sticky header
     *   3. within what is left, rise as high as possible
     * The end position may only ever be lowered toward the ridge — never below
     * it. If the corridor is tighter than the orb, the climb is abandoned and
     * the orb parks just above the ridgeline; the glow and the lighting change
     * carry the effect instead.
     */
    const measure = () => {
      const vw = window.innerWidth;
      const p =
        vw <= 640
          ? SUN_POS.mobile
          : vw <= 1024
            ? SUN_POS.tablet
            : SUN_POS.desktop;
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      // Same cover math the browser applies to #hero-image.
      const s = Math.max(W / p.w, H / p.h);
      const ox = (W - p.w * s) / 2;
      const oy = (H - p.h * s) * p.py;
      const sx = ox + p.x * s;
      const hz = oy + p.hz * s;
      // Priority 2 — the sticky header. The utility bar collapses on scroll and
      // the sunrise plays out while the header is compact, so measuring the
      // expanded height would squeeze the corridor down to a few pixels.
      let headerFloor = 0;
      const header = document.querySelector("header");
      if (header) {
        const bar = header.firstElementChild;
        const barH =
          bar instanceof HTMLElement ? bar.getBoundingClientRect().height : 0;
        headerFloor = Math.max(header.getBoundingClientRect().height - barH, 0);
      }

      // Spec: max(p.d * s * 2.5, 56px) on desktop/tablet, 44px on mobile.
      const specD = Math.max(p.d * s * 2.5, vw <= 640 ? 44 : 56);
      // A short viewport can leave less sky than the orb needs. Rather than
      // hiding the sunrise outright, shrink the orb to fit the band between the
      // header and the ridgeline, down to a legible 34px floor. Below that
      // there is no sunrise to show and the glow carries the effect.
      const band = Math.max(hz - headerFloor - 4, 0);
      const d = Math.min(specD, Math.max(band / 1.1, 34));

      // Start mostly hidden below the ridge, so only the bloom shows at first.
      const start = hz + d * 0.6;
      // The orb grows 10% on the way up, so the corridor is budgeted for the
      // largest it will get.
      const rEnd = (d * 1.1) / 2;
      const GAP = 12;
      // Highest the orb may finish, and the ridge bound its bottom edge may
      // never cross.
      const highest = hz - H * 0.35;
      const ridge = hz - rEnd;

      // Priority 1 — the copy block. A genuine intersection needs both axes:
      // on desktop the copy sits on the left and the orb on the right, so they
      // never actually conflict even though both live inside the hero.
      let copyCeiling = Number.POSITIVE_INFINITY;
      let copyTop = Number.POSITIVE_INFINITY;
      let overlapsX = false;
      const copy = hero.querySelector<HTMLElement>("#hero-copy");
      if (copy) {
        const heroRect = hero.getBoundingClientRect();
        const copyRect = copy.getBoundingClientRect();
        copyTop = copyRect.top - heroRect.top;
        const copyLeft = copyRect.left - heroRect.left;
        const copyRight = copyRect.right - heroRect.left;
        overlapsX = sx + rEnd > copyLeft && sx - rEnd < copyRight;
        // The orb climbs from below, so its bottom edge is what has to clear
        // the top of the copy.
        if (overlapsX) copyCeiling = copyTop - rEnd;
      }

      // Priority 3 — rise as high as possible inside what is left.
      const floor = Math.max(highest, headerFloor + rEnd + 2);
      const ceiling = Math.min(copyCeiling, ridge);

      let end: number;
      let capped = false;
      let hidden = false;
      if (floor <= ceiling) {
        // There is room. Prefer the comfortable gap and give it up only when
        // the corridor is too tight to afford it — a short viewport can leave
        // just enough for the orb itself and nothing more.
        const gapped = Math.max(highest, headerFloor + rEnd + GAP);
        const gappedCeiling = Math.min(copyCeiling - GAP, ridge);
        end = gapped <= gappedCeiling ? gapped : floor;
      } else {
        // The corridor is tighter than the orb. Do not force it into a clamp:
        // park it just above the ridgeline (hz - d) and let the glow and the
        // lighting change carry the effect. `ridge` is the hard floor, so this
        // can only ever lower the orb toward the ridge, never below it.
        capped = true;
        // The header floor is a hard minimum and the ridge a hard maximum, so
        // the resting place is squeezed between them. Lowering toward the ridge
        // is allowed; crossing it is not.
        const headerMin = headerFloor + rEnd + 2;
        end = Math.min(Math.max(hz - d, headerMin), ridge);
        // No corridor at all, or the resting place is inside the copy: leave
        // the orb unpainted rather than covering text or sliding under chrome.
        if (headerMin > ridge) hidden = true;
        else if (overlapsX && end + rEnd > copyTop) hidden = true;
      }

      geom = { sx, hz, d, start, end, capped, hidden };
    };

    const draw = () => {
      ticking = false;
      if (!geom) measure();
      const g = geom;
      if (!g) return;

      // t is driven by how far the visitor has scrolled through the pin.
      const span = pin.offsetHeight - hero.offsetHeight;
      const pinTop = pin.getBoundingClientRect().top;
      const scrollT = span > 0 ? Math.min(Math.max(-pinTop / span, 0), 1) : 0;
      // The load intro contributes the first 10% so the sun visibly crests
      // before the visitor touches the scroll wheel.
      const t = reduce ? 1 : Math.min(0.1 * intro + scrollT, 1);

      const y = g.start + (g.end - g.start) * t;
      const d = g.d * (1 + 0.1 * t);

      clip.style.height = `${g.hz}px`;
      sun.style.left = `${g.sx}px`;
      sun.style.top = `${y}px`;
      sun.style.width = `${d}px`;
      sun.style.height = `${d}px`;
      sun.style.filter = `hue-rotate(${-18 * (1 - t)}deg) saturate(${
        1 + 0.6 * (1 - t)
      }) brightness(${0.85 + 0.25 * t})`;
      // When the corridor is too tight the orb can end up entirely below the
      // ridge, where the clip would hide it anyway. Skip the paint so the
      // effect is carried by the glow and the lighting instead of a stray arc.
      const clearsRidge = y - d / 2 < g.hz - 1;
      sun.style.opacity =
        g.hidden || !clearsRidge ? "0" : String(0.75 + 0.25 * t);

      // Deep pre-dawn blue at t=0 lifting to full colour at t=1.
      dusk.style.opacity = String(0.85 * (1 - t));

      if (glow) {
        glow.style.setProperty("--sx", `${g.sx}px`);
        glow.style.setProperty("--sy", `${y}px`);
        // 0.2 at t=0, reaching full at t=0.6, then holding.
        glow.style.opacity = String(t >= 0.6 ? 1 : 0.2 + (0.8 * t) / 0.6);
      }

      // The cue is a scroll prompt, so it answers to scroll only. Tying it to
      // `t` hid it on load, because the intro already pushes t past 0.05.
      if (cue) cue.style.opacity = scrollT > 0.05 ? "0" : "0.85";
    };

    const request = () => {
      if (ticking) return;
      ticking = true;
      scrollFrame = window.requestAnimationFrame(draw);
    };

    const onResize = () => {
      geom = null;
      request();
    };

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);

    if (!reduce) {
      const t0 = performance.now();
      const step = (now: number) => {
        intro = Math.min((now - t0) / 2000, 1);
        draw();
        if (intro < 1) introFrame = window.requestAnimationFrame(step);
      };
      introFrame = window.requestAnimationFrame(step);
    }

    if (img.complete) draw();
    else img.addEventListener("load", draw);

    // The copy's box — and therefore the whole corridor — depends on the
    // webfont and the hero image, both of which settle after the first paint.
    // Measuring once at mount would budget the climb against fallback metrics,
    // so re-measure when they land and on the first deliberate scroll.
    let cancelled = false;
    const remeasure = () => {
      if (!cancelled) onResize();
    };
    document.fonts?.ready.then(remeasure);
    window.addEventListener("load", remeasure);

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", request);
      window.removeEventListener("scroll", remeasure);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", remeasure);
      window.cancelAnimationFrame(scrollFrame);
      window.cancelAnimationFrame(introFrame);
      img.removeEventListener("load", draw);
    };
  }, []);

  return (
    <>
      {/* The pin gives the sunrise room to play out while the hero stays put. */}
      <div id="sunrise-pin" ref={pinRef}>
        <section
          id="hero-section"
          ref={heroSectionRef}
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
              className="hero-photo absolute inset-0 w-full h-full object-cover"
            />
          </picture>

          {/* Sunless photograph + these layers = the sunrise. Decorative only,
              so the whole group is hidden from assistive technology. */}
          <div className="sunset" aria-hidden="true">
            <div className="sunset-clip" ref={sunsetClipRef}>
              <div className="sunset-sun" ref={sunsetSunRef} />
            </div>
            <div className="sunrise-glow" ref={sunriseGlowRef} />
            <div className="sunset-dusk" ref={sunsetDuskRef} />
          </div>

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
                  Request a 30-minute conversation. We'll follow up to arrange
                  it.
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

          {/* Scroll cue — icon only, fades out once the sunrise starts. */}
          <div className="sunrise-cue" ref={sunriseCueRef} aria-hidden="true">
            <ChevronDown className="w-6 h-6" />
          </div>

          <ScalePreviewModal open={scaleOpen} onOpenChange={setScaleOpen} />
        </section>
      </div>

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
