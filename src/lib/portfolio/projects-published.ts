import type { PortfolioProject } from "./types";

/**
 * Projects with `publicationStatus: "published"`.
 *
 * These are the only projects that get a detail page, a sitemap entry and a
 * rendered measurement table. Each one must carry a real challenge, scope and
 * deliverables — `src/test/portfolio.test.ts` enforces that.
 *
 * Adding a project here requires:
 *   1. Written client permission (or YMBS ownership),
 *   2. A measurement source for every number,
 *   3. The route added to src/lib/routes.ts, functions/_middleware.ts,
 *      cloudflare/edge-routing-worker.js and public/sitemap.xml.
 */
export const PUBLISHED_PROJECTS: PortfolioProject[] = [
  {
    slug: "ymbs-website-transformation",
    name: "Yellow Mountain Business Solutions",
    industry: "Professional Services",
    services: ["Website Modernization", "Technical SEO", "Performance"],
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Static prerendering",
    ],
    engagementType: "internal-product",
    deploymentStatus: "live",
    publicationStatus: "published",
    clientPermission: "not-required",
    evidenceLevel: 2,
    featured: true,
    liveUrl: "https://ymbs.pro",
    description:
      "YMBS's own site, rebuilt as a prerendered React application: every route ships real HTML, a canonical URL and structured data before JavaScript runs.",
    challenge:
      "The previous site served an application shell for every URL. Body copy, titles and canonicals only appeared after JavaScript executed, so crawlers and AI answer engines saw thin, near-duplicate documents. Legacy URLs returned HTTP 200 instead of redirecting, and the content library had no consistent canonical structure.",
    scope:
      "A full rebuild of the marketing site on a component architecture, with static prerendering for every route, a single authoritative route registry, route-level code splitting, a governed content library, and an evidence registry that blocks unsupported claims from reaching production.",
    deliverables: [
      "Prerendered HTML for every public route, with per-page title, description, canonical and JSON-LD",
      "Single route registry driving the application, the edge layer and the sitemap",
      "Route-level code splitting so the homepage ships only what it renders",
      "Governed Insights library with authorship and approval gates",
      "Evidence registry that gates credentials, testimonials and portfolio claims",
      "Reusable production routing validator for future client sites",
    ],
    measurements: [
      {
        label: "Desktop Lighthouse performance",
        value: "98",
        verified: false,
        source: "Owner-reported Lighthouse baseline",
        measuredAt: "2026-12",
      },
      {
        label: "Mobile Lighthouse performance",
        value: "92",
        verified: false,
        source: "Owner-reported Lighthouse baseline",
        measuredAt: "2026-12",
      },
      {
        label: "Accessibility",
        value: "100",
        verified: false,
        source: "Owner-reported Lighthouse baseline",
        measuredAt: "2026-12",
      },
      {
        label: "Lighthouse SEO",
        value: "100",
        verified: false,
        source: "Owner-reported Lighthouse baseline",
        measuredAt: "2026-12",
      },
      {
        label: "Sitemap URLs returning prerendered HTML",
        value: "117 / 117",
        verified: true,
        source:
          "Repository verification — public/sitemap.xml + prerender audit",
        measuredAt: "2026-12-18",
      },
      {
        label: "Published Insights articles",
        value: "50",
        verified: true,
        source: "Repository verification — insights sitemap parity test",
        measuredAt: "2026-12-18",
      },
      {
        label: "Regression tests passing",
        value: "368",
        verified: true,
        source: "Repository verification — vitest suite",
        measuredAt: "2026-12-18",
      },
    ],
    outcomes: [],
    screenshots: {},
    caseStudySlug: "law-firm-website-transformation",
    lastAuditDate: "2026-12-18",
    relatedServices: [
      { label: "Website & SEO Implementation", link: "/services/seo" },
      {
        label: "Website & SEO (Technology)",
        link: "/services/technology/website-seo",
      },
      { label: "SEO Assessment", link: "/assessments/seo" },
    ],
    classificationNote:
      "YMBS's own property. No client permission required. Measurements marked verified are reproducible from the repository; Lighthouse figures are owner-reported and labelled as such.",
  },
];
