import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  isBlogHost,
  default as BlogLayout,
} from "@/components/layout/BlogLayout";
import { resolveLegacyRedirect, resolveBlogRedirect } from "@/lib/redirects";
/* Critical path stays synchronous: homepage, layout shell, 404.
   All other routes are code-split so the initial bundle only ships
   what the homepage needs (Phase 2.5 — performance). */
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/layout/Layout";
import ChatWidgetAccent from "@/components/ChatWidgetAccent";

const Operations = lazy(() => import("./pages/Operations"));
const Leadership = lazy(() => import("./pages/Leadership"));
const Communications = lazy(() => import("./pages/Communications"));
const StrategicMessaging = lazy(() => import("./pages/StrategicMessaging"));
const Services = lazy(() => import("./pages/Services"));

const Insights = lazy(() => import("./pages/Insights"));
const CyberAssessment = lazy(() => import("./pages/CyberAssessment"));
const TechAssessment = lazy(() => import("./pages/TechAssessment"));
const SeoAssessment = lazy(() => import("./pages/SeoAssessment"));
const Contact = lazy(() => import("./pages/Contact"));
const Policy = lazy(() => import("./pages/Policy"));
const Terms = lazy(() => import("./pages/Terms"));
const A2p = lazy(() => import("./pages/A2p"));
const Accessibility = lazy(() => import("./pages/Accessibility"));
const SystemHealthAssessment = lazy(
  () => import("./pages/SystemHealthAssessment"),
);
const AssessmentDashboard = lazy(() => import("./pages/AssessmentDashboard"));
const Elevation = lazy(() => import("./pages/Elevation"));
const SeoServices = lazy(() => import("./pages/SeoServices"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const PortfolioProject = lazy(() => import("./pages/PortfolioProject"));
const Team = lazy(() => import("./pages/Team"));
const Sitemap = lazy(() => import("./pages/Sitemap"));
const Suppliers = lazy(() => import("./pages/Suppliers"));
const Support = lazy(() => import("./pages/Support"));
const LlmKnowledge = lazy(() => import("./pages/LlmKnowledge"));
const ScaleFramework = lazy(() => import("./pages/ScaleFramework"));
const ScaleAssessment = lazy(() => import("./pages/ScaleAssessment"));
const MichelleGriffith = lazy(() => import("./pages/MichelleGriffith"));
const ExecutiveReadinessIntensive = lazy(
  () => import("./pages/ExecutiveReadinessIntensive"),
);
const LawFirmPRSystem = lazy(() => import("./pages/LawFirmPRSystem"));
const NonprofitConsulting = lazy(() => import("./pages/NonprofitConsulting"));
const LawFirmTechnology = lazy(() => import("./pages/LawFirmTechnology"));
const FractionalCOO = lazy(() => import("./pages/FractionalCOO"));
const StrategicPlanning = lazy(() => import("./pages/StrategicPlanning"));
const MissionFoundation = lazy(() => import("./pages/MissionFoundation"));
const IntegratedExecutiveAdvisory = lazy(
  () => import("./pages/IntegratedExecutiveAdvisory"),
);
const CompanyProfile = lazy(() => import("./pages/CompanyProfile"));
const ClientResults = lazy(() => import("./pages/ClientResults"));
const ThaniaClevenger = lazy(() => import("./pages/ThaniaClevenger"));
const AshleyClevenger = lazy(() => import("./pages/AshleyClevenger"));
const NestorOrtiz = lazy(() => import("./pages/NestorOrtiz"));
const AnalyticsDashboard = lazy(() => import("./pages/AnalyticsDashboard"));
const CaseStudyLawFirmIntake = lazy(
  () => import("./pages/CaseStudyLawFirmIntake"),
);
const CaseStudyNonprofitTech = lazy(
  () => import("./pages/CaseStudyNonprofitTech"),
);
const CaseStudyLawFirmWebsite = lazy(
  () => import("./pages/CaseStudyLawFirmWebsite"),
);
const CaseStudyNonprofitGovernance = lazy(
  () => import("./pages/CaseStudyNonprofitGovernance"),
);
const CaseStudyExecutiveReadiness = lazy(
  () => import("./pages/CaseStudyExecutiveReadiness"),
);
const AssessmentResults = lazy(() => import("./pages/AssessmentResults"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const BlogSubdomainRedirect = lazy(
  () => import("./pages/BlogSubdomainRedirect"),
);
const InsightsArticle = lazy(() => import("./pages/InsightsArticle"));
const AiAutomation = lazy(() => import("./pages/services/AiAutomation"));
const Cybersecurity = lazy(() => import("./pages/services/Cybersecurity"));
const Connectivity = lazy(() => import("./pages/services/Connectivity"));
const CrmWorkflow = lazy(() => import("./pages/services/CrmWorkflow"));
const WebsiteSeo = lazy(() => import("./pages/services/WebsiteSeo"));
const IotPhysicalSecurity = lazy(
  () => import("./pages/services/IotPhysicalSecurity"),
);
const DigitalSignage = lazy(() => import("./pages/services/DigitalSignage"));
const SoftwareSolutions = lazy(
  () => import("./pages/services/SoftwareSolutions"),
);
const MobilityWorkforce = lazy(
  () => import("./pages/services/MobilityWorkforce"),
);
const ReputationManagement = lazy(
  () => import("./pages/services/ReputationManagement"),
);
const ExecutiveCommunications = lazy(
  () => import("./pages/services/ExecutiveCommunications"),
);
const Governance = lazy(() => import("./pages/services/Governance"));
const CommunityEngagement = lazy(
  () => import("./pages/services/CommunityEngagement"),
);
import { initCrossDomainTracking } from "@/lib/analytics";
import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
const TechnologyHub = lazy(() => import("./pages/TechnologyHub"));
const ProfessionalServices = lazy(() => import("./pages/ProfessionalServices"));
const MissionDriven = lazy(() => import("./pages/MissionDriven"));
const PartnerNetwork = lazy(() => import("./pages/PartnerNetwork"));
const AssessmentsHub = lazy(() => import("./pages/AssessmentsHub"));
const SolutionOrganizationalGrowth = lazy(
  () => import("./pages/solutions/OrganizationalGrowth"),
);
const SolutionAiAdoption = lazy(() => import("./pages/solutions/AiAdoption"));
const SolutionTechnologyModernization = lazy(
  () => import("./pages/solutions/TechnologyModernization"),
);
const SolutionOrganizationalChange = lazy(
  () => import("./pages/solutions/OrganizationalChange"),
);
const queryClient = new QueryClient();

const onBlogHost = isBlogHost();
initCrossDomainTracking();

/** Route-level chunk loading fallback — branded, minimal, no layout shift. */
function RouteFallback() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Loading page…</span>
      <span
        className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary"
        aria-hidden="true"
      />
    </div>
  );
}

/**
 * Client-side fallback for legacy .html URLs on the main domain.
 * The server (_redirects) already issues 301s, but this guarantees a
 * correct redirect even on hosts that ignore _redirects, and prevents
 * the NotFound shell from rendering as a soft-404.
 * Renders NotFound when no legacy match exists.
 */
function LegacyRedirectHandler() {
  const location = useLocation();
  const dest =
    resolveLegacyRedirect(location.pathname) ||
    resolveBlogRedirect(location.pathname);
  useEffect(() => {
    if (dest) {
      window.location.replace(dest);
    }
  }, [dest, location.pathname]);
  if (dest) {
    // Redirect screen — noindex so the brief flash is never indexed
    useEffect(() => {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "robots";
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", "noindex");
      return () => {
        if (meta?.getAttribute("content") === "noindex") meta.remove();
      };
    }, []);
    return (
      <div className="min-h-screen flex items-center justify-center bg-navy text-white">
        <p className="text-white/60">Redirecting…</p>
      </div>
    );
  }
  return <NotFound />;
}

/**
 * Redirects the retired /blog routes to the canonical /insights blog.
 * /blog → /insights
 * /blog/:slug → /insights/:slug
 * Uses window.location.replace so the old URL never enters browser history
 * and Google treats it as a 301-style consolidation.
 */
function BlogRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy text-white">
      <p className="text-white/60">Redirecting…</p>
    </div>
  );
}

function BlogSlugRedirect() {
  const location = useLocation();
  const slug = location.pathname.split("/").filter(Boolean)[1];
  const dest = slug ? `/insights/${slug}` : "/insights";
  useEffect(() => {
    window.location.replace(dest);
  }, [dest]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy text-white">
      <p className="text-white/60">Redirecting…</p>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    {/* Light-first: the public site must not inherit an OS dark theme. See
        ThemeProvider.resolveTheme for the reasoning. */}
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ChatWidgetAccent />
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            {onBlogHost ? (
              <BlogLayout>
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route path="/" element={<Blog />} />
                    <Route path="/:slug" element={<BlogArticle />} />
                    {/* On the subdomain, /blog/:slug redirects to /:slug (canonical) */}
                    <Route
                      path="/blog/:slug"
                      element={<BlogSubdomainRedirect />}
                    />
                    {/* Legacy /post/:slug → canonical article, or 404 if no replacement */}
                    <Route
                      path="/post/:slug"
                      element={<BlogSubdomainRedirect />}
                    />
                    {/* Multi-segment unknown paths (e.g. /behind-the-brand/tag/x) → 404, not blog index */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BlogLayout>
            ) : (
              <Layout>
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/services" element={<Services />} />
                    <Route
                      path="/services/operations"
                      element={<Operations />}
                    />
                    <Route
                      path="/services/technology"
                      element={<TechnologyHub />}
                    />
                    <Route
                      path="/services/leadership"
                      element={<Leadership />}
                    />
                    <Route
                      path="/services/communications"
                      element={<Communications />}
                    />
                    <Route
                      path="/strategic-messaging"
                      element={<StrategicMessaging />}
                    />
                    {/* Keeping old routes for backward compatibility if needed, or redirecting. We'll just map them to the same components for now */}
                    <Route path="/insights" element={<Insights />} />
                    <Route
                      path="/assessments/cyber-readiness"
                      element={<CyberAssessment />}
                    />
                    <Route
                      path="/assessments/technology"
                      element={<TechAssessment />}
                    />
                    <Route
                      path="/assessments/seo"
                      element={<SeoAssessment />}
                    />
                    <Route
                      path="/assessments/system-health"
                      element={<SystemHealthAssessment />}
                    />
                    <Route
                      path="/assessments/dashboard"
                      element={<AssessmentDashboard />}
                    />
                    {/* Central assessments hub — diagnostic entry point */}
                    <Route path="/assessments" element={<AssessmentsHub />} />
                    {/* Cross-pillar solution pages — enter through the problem */}
                    <Route
                      path="/solutions/organizational-growth"
                      element={<SolutionOrganizationalGrowth />}
                    />
                    <Route
                      path="/solutions/ai-adoption"
                      element={<SolutionAiAdoption />}
                    />
                    <Route
                      path="/solutions/technology-modernization"
                      element={<SolutionTechnologyModernization />}
                    />
                    <Route
                      path="/solutions/organizational-change"
                      element={<SolutionOrganizationalChange />}
                    />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/policy" element={<Policy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/a2p" element={<A2p />} />
                    <Route path="/accessibility" element={<Accessibility />} />
                    <Route path="/elevation" element={<Elevation />} />
                    <Route path="/services/seo" element={<SeoServices />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    {/* Published portfolio detail pages. Explicit routes only —
                        a dynamic /portfolio/:slug would make every unknown slug
                        a soft 404 on a host that cannot return HTTP 404. */}
                    <Route
                      path="/portfolio/ymbs-website-transformation"
                      element={
                        <PortfolioProject slug="ymbs-website-transformation" />
                      }
                    />
                    <Route path="/team" element={<Team />} />
                    <Route path="/sitemap" element={<Sitemap />} />
                    <Route path="/suppliers" element={<Suppliers />} />
                    <Route path="/support" element={<Support />} />
                    <Route path="/llm-knowledge" element={<LlmKnowledge />} />
                    <Route path="/scale" element={<ScaleFramework />} />
                    <Route
                      path="/scale/assessment"
                      element={<ScaleAssessment />}
                    />
                    <Route
                      path="/michelle-griffith"
                      element={<MichelleGriffith />}
                    />
                    <Route
                      path="/executive-readiness-intensive"
                      element={<ExecutiveReadinessIntensive />}
                    />
                    <Route
                      path="/law-firm-pr-system"
                      element={<LawFirmPRSystem />}
                    />
                    <Route
                      path="/nonprofit-consulting"
                      element={<NonprofitConsulting />}
                    />
                    <Route
                      path="/professional-services"
                      element={<ProfessionalServices />}
                    />
                    <Route
                      path="/mission-driven-organizations"
                      element={<MissionDriven />}
                    />
                    <Route path="/partners" element={<PartnerNetwork />} />
                    <Route
                      path="/law-firm-technology"
                      element={<LawFirmTechnology />}
                    />
                    <Route path="/fractional-coo" element={<FractionalCOO />} />
                    <Route
                      path="/strategic-planning"
                      element={<StrategicPlanning />}
                    />
                    <Route
                      path="/mission-foundation"
                      element={<MissionFoundation />}
                    />
                    <Route
                      path="/integrated-executive-advisory"
                      element={<IntegratedExecutiveAdvisory />}
                    />
                    <Route
                      path="/company-profile"
                      element={<CompanyProfile />}
                    />
                    <Route path="/client-results" element={<ClientResults />} />
                    <Route
                      path="/thania-clevenger"
                      element={<ThaniaClevenger />}
                    />
                    <Route
                      path="/ashley-clevenger"
                      element={<AshleyClevenger />}
                    />
                    <Route path="/nestor-ortiz" element={<NestorOrtiz />} />
                    <Route
                      path="/analytics-dashboard"
                      element={<AnalyticsDashboard />}
                    />
                    <Route
                      path="/case-studies/law-firm-intake-automation"
                      element={<CaseStudyLawFirmIntake />}
                    />
                    <Route
                      path="/case-studies/nonprofit-tech-consolidation"
                      element={<CaseStudyNonprofitTech />}
                    />
                    <Route
                      path="/case-studies/law-firm-website-transformation"
                      element={<CaseStudyLawFirmWebsite />}
                    />
                    <Route
                      path="/case-studies/nonprofit-governance-operations"
                      element={<CaseStudyNonprofitGovernance />}
                    />
                    <Route
                      path="/case-studies/executive-readiness-stakeholder-comms"
                      element={<CaseStudyExecutiveReadiness />}
                    />
                    <Route
                      path="/assessments/results"
                      element={<AssessmentResults />}
                    />
                    {/* Insights — the single canonical blog. /insights/:slug is the
                    article detail page. */}
                    <Route
                      path="/insights/:slug"
                      element={<InsightsArticle />}
                    />
                    {/* Legacy /blog routes redirect to /insights to consolidate the
                    two blog systems into one canonical blog. */}
                    <Route
                      path="/blog"
                      element={<BlogRedirect to="/insights" />}
                    />
                    <Route path="/blog/:slug" element={<BlogSlugRedirect />} />
                    {/* Technology sub-services */}
                    <Route
                      path="/services/technology/ai-automation"
                      element={<AiAutomation />}
                    />
                    <Route
                      path="/services/technology/cybersecurity"
                      element={<Cybersecurity />}
                    />
                    <Route
                      path="/services/technology/connectivity"
                      element={<Connectivity />}
                    />
                    <Route
                      path="/services/technology/crm-workflow"
                      element={<CrmWorkflow />}
                    />
                    <Route
                      path="/services/technology/website-seo"
                      element={<WebsiteSeo />}
                    />
                    <Route
                      path="/services/technology/iot-physical-security"
                      element={<IotPhysicalSecurity />}
                    />
                    <Route
                      path="/services/technology/digital-signage"
                      element={<DigitalSignage />}
                    />
                    <Route
                      path="/services/technology/software-solutions"
                      element={<SoftwareSolutions />}
                    />
                    <Route
                      path="/services/technology/mobility-workforce"
                      element={<MobilityWorkforce />}
                    />
                    {/* Communications sub-services */}
                    <Route
                      path="/services/communications/reputation-management"
                      element={<ReputationManagement />}
                    />
                    <Route
                      path="/services/communications/executive-communications"
                      element={<ExecutiveCommunications />}
                    />
                    {/* Operations sub-services */}
                    <Route
                      path="/services/operations/governance"
                      element={<Governance />}
                    />
                    {/* Leadership sub-services */}
                    <Route
                      path="/services/leadership/community-engagement"
                      element={<CommunityEngagement />}
                    />
                    {/* Legacy .html URLs redirect (server 301 first); else NotFound */}
                    <Route path="*" element={<LegacyRedirectHandler />} />
                  </Routes>
                </Suspense>
              </Layout>
            )}
          </BrowserRouter>
        </MotionConfig>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
