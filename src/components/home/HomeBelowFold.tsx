/**
 * Everything on the homepage below the fold, bundled into a single lazy chunk.
 *
 * Why this exists (mobile LCP investigation, Dec 2026):
 *
 * The hero background JPEG is the LCP element, but it is rendered by React as
 * a CSS background. That means the browser cannot paint it until the JS bundle
 * has parsed, hydrated and mounted — measured at ~5.2s on a throttled mobile
 * profile, against a 1.0s FCP. The image itself had already finished
 * downloading by 1.5s; the 3.7s gap was pure element render delay caused by
 * the bundle size.
 *
 * The homepage was pulling every below-fold section (the scroll-driven
 * transformation story, the disciplines grid, the deliverables library, the
 * team section, the final CTA) into the initial chunk. None of that is needed
 * to paint the hero, so it now ships as one separate chunk that loads in
 * parallel and mounts after first paint.
 *
 * One chunk rather than one-per-section: sixteen separate requests would add
 * more round-trips than the bytes saved. All of these are below the fold, so
 * the Suspense fallback is never visible during a normal read.
 */
import BusinessTransformationStory from "./BusinessTransformationStory";
import FourDisciplines from "./FourDisciplines";
import EngagementModels from "./EngagementModels";
import AssessBuildLead from "./AssessBuildLead";
import { HomepageProofStrip } from "@/components/proof/HomepageProof";
import ClientsBar from "./ClientsBar";
import CredibilitySection from "./CredibilitySection";
import WhoWeServe from "./WhoWeServe";
import ProblemDiscovery from "./ProblemDiscovery";
import EcosystemSection from "./EcosystemSection";
import HowWeWork from "./HowWeWork";
import DeliverablesLibrary from "./DeliverablesLibrary";
import StrategicMessagingSection from "./StrategicMessagingSection";
import ScaleSection from "./ScaleSection";
import TeamSection from "./TeamSection";
import FinalCta from "./FinalCta";
import MountainDivider from "@/components/MountainDivider";

export default function HomeBelowFold() {
  return (
    <>
      <BusinessTransformationStory />
      <FourDisciplines />
      <EngagementModels />
      <AssessBuildLead />
      <HomepageProofStrip variant="light" />
      <ClientsBar />
      <CredibilitySection />
      <WhoWeServe />
      <ProblemDiscovery />
      <EcosystemSection />
      <MountainDivider orientation="light-to-dark" />
      <HowWeWork />
      <MountainDivider orientation="dark-to-light" />
      <DeliverablesLibrary />
      <StrategicMessagingSection />
      <MountainDivider orientation="light-to-dark" />
      <ScaleSection />
      <MountainDivider orientation="dark-to-light" />
      <TeamSection />
      <MountainDivider orientation="light-to-dark" />
      <FinalCta />
    </>
  );
}
