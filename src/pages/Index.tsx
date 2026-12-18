import { useEffect, lazy, Suspense } from "react";
import { track, initScrollDepthTracking } from "@/lib/analytics";
import SEOHead from "@/components/SEOHead";
import HeroSection from "@/components/home/HeroSection";
import FractionalModel from "@/components/home/FractionalModel";

/* Below-fold homepage sections ship as a separate chunk so the hero LCP
   image is not blocked by their parse/hydrate cost. See HomeBelowFold.tsx. */
const HomeBelowFold = lazy(() => import("@/components/home/HomeBelowFold"));

export default function Index() {
  useEffect(() => {
    track.highIntentPageView("/", "Home");
    const cleanup = initScrollDepthTracking("/");
    return cleanup;
  }, []);

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary selection:text-[#0B1D33]">
      <SEOHead
        title="Fractional Operations, Technology, Communications & Leadership Advisory | YMBS"
        description="YMBS gives small and mid-sized businesses, nonprofits, and mission-driven organizations fractional access to senior specialists across operations, technology, communications, and leadership—without a full executive team."
        canonical="/"
        ogImage="https://vibe.filesafe.space/1776094666446468637/assets/a457cb22-ba78-45fd-ae0e-82b0d85afbc4.png"
      />

      {/* Above the fold — synchronous, so the hero paints as early as possible. */}
      <HeroSection />
      <FractionalModel />

      {/* Below the fold — deferred chunk. The fallback reserves no height and
          renders nothing visible, so there is no layout shift when it mounts. */}
      <Suspense fallback={null}>
        <HomeBelowFold />
      </Suspense>
    </div>
  );
}
