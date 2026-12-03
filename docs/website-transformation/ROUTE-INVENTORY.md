# YMBS Route Inventory

## Summary

| Metric | Count |
|--------|-------|
| Total valid page routes | 83 |
| Dynamic article routes | 16 (`/insights/:slug`) |
| Noindex utility routes | 3 |
| Redirects (legacy → canonical) | 40+ |
| Sitemap URLs | 83 |

## Route Categories

### Homepage
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/` | 200 | Yes | Yes |

### Four Disciplines
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/operations` | 200 | Yes | Yes |
| `/technology` | 301 → `/services/technology` | — | No (redirect) |
| `/communications` | 200 | Yes | Yes |
| `/leadership` | 200 | Yes | Yes |
| `/services/operations` | 200 | Yes | Yes |
| `/services/technology` | 200 | Yes | Yes |
| `/services/communications` | 200 | Yes | Yes |
| `/services/leadership` | 200 | Yes | Yes |

### Technology Sub-Services
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/services/technology/ai-automation` | 200 | Yes | Yes |
| `/services/technology/cybersecurity` | 200 | Yes | Yes |
| `/services/technology/connectivity` | 200 | Yes | Yes |
| `/services/technology/crm-workflow` | 200 | Yes | Yes |
| `/services/technology/website-seo` | 200 | Yes | Yes |
| `/services/technology/iot-physical-security` | 200 | Yes | Yes |
| `/services/technology/digital-signage` | 200 | Yes | Yes |
| `/services/technology/software-solutions` | 200 | Yes | Yes |
| `/services/technology/mobility-workforce` | 200 | Yes | Yes |

### Communications Sub-Services
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/services/communications/reputation-management` | 200 | Yes | Yes |
| `/services/communications/executive-communications` | 200 | Yes | Yes |

### Operations Sub-Services
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/services/operations/governance` | 200 | Yes | Yes |

### Leadership Sub-Services
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/services/leadership/community-engagement` | 200 | Yes | Yes |

### Solutions (Cross-Pillar)
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/solutions/organizational-growth` | 200 | Yes | Yes |
| `/solutions/ai-adoption` | 200 | Yes | Yes |
| `/solutions/technology-modernization` | 200 | Yes | Yes |
| `/solutions/organizational-change` | 200 | Yes | Yes |

### Industries / Who We Help
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/nonprofit-consulting` | 200 | Yes | Yes |
| `/law-firm-technology` | 200 | Yes | Yes |
| `/professional-services` | 200 | Yes | Yes |
| `/mission-driven-organizations` | 200 | Yes | Yes |

### Assessments
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/assessments` | 200 | Yes | Yes |
| `/scale/assessment` | 200 | Yes | Yes |
| `/assessments/cyber-readiness` | 200 | Yes | Yes |
| `/assessments/technology` | 200 | Yes | Yes |
| `/assessments/seo` | 200 | Yes | Yes |
| `/assessments/system-health` | 200 | Yes | Yes |
| `/assessments/dashboard` | 200 | No (noindex) | No |
| `/assessments/results` | 200 | No (noindex) | No |

### Team / Partners
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/team` | 200 | Yes | Yes |
| `/ashley-clevenger` | 200 | Yes | Yes |
| `/thania-clevenger` | 200 | Yes | Yes |
| `/michelle-griffith` | 200 | Yes | Yes |
| `/nestor-ortiz` | 200 | Yes | Yes |

### SCALE™
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/scale` | 200 | Yes | Yes |

### Insights / Blog
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/insights` | 200 | Yes | Yes |
| `/insights/:slug` | 200 | Yes | Yes (16 articles) |
| `/blog` | 301 → `/insights` | — | No (redirect) |

### Case Studies
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/case-studies/law-firm-intake-automation` | 200 | Yes | Yes |
| `/case-studies/nonprofit-tech-consolidation` | 200 | Yes | Yes |
| `/case-studies/law-firm-website-transformation` | 200 | Yes | Yes |
| `/case-studies/nonprofit-governance-operations` | 200 | Yes | Yes |
| `/case-studies/executive-readiness-stakeholder-comms` | 200 | Yes | Yes |
| `/client-results` | 200 | Yes | Yes |

### Engagement / Services
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/services` | 200 | Yes | Yes |
| `/fractional-coo` | 200 | Yes | Yes |
| `/strategic-planning` | 200 | Yes | Yes |
| `/executive-readiness-intensive` | 200 | Yes | Yes |
| `/integrated-executive-advisory` | 200 | Yes | Yes |
| `/law-firm-pr-system` | 200 | Yes | Yes |
| `/mission-foundation` | 200 | Yes | Yes |

### Company / About
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/company-profile` | 200 | Yes | Yes |
| `/partners` | 200 | Yes | Yes |
| `/portfolio` | 200 | Yes | Yes |

### Contact / Conversion
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/contact` | 200 | Yes | Yes |
| `/support` | 200 | Yes | Yes |

### Portal / Auth
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/elevation` | 200 | Yes | Yes — **review: should portal login be noindex?** |
| `/analytics-dashboard` | 200 | No (noindex) | No |

### Legal / Utility
| Route | Status | Indexable | Sitemap |
|-------|--------|-----------|---------|
| `/policy` | 200 | Yes | Yes |
| `/terms` | 200 | Yes | Yes |
| `/a2p` | 200 | Yes | Yes |
| `/accessibility` | 200 | Yes | Yes |
| `/suppliers` | 200 | Yes | Yes |
| `/llm-knowledge` | 200 | Yes | Yes |
| `/sitemap` | 200 | Yes | Yes |

## HTTP Routing Problem (P0)

### Observed Behavior (Production)
| URL Type | Expected | Actual (observed) | Root Cause |
|----------|----------|-------------------|------------|
| Legacy `.html` URL | 301 → clean URL | 200 (SPA shell) | Edge/host not honoring `_redirects` or `_middleware.ts` |
| `/technology` | 301 → `/services/technology` | 200 (SPA, then client redirect) | Same |
| `/blog` | 301 → `/insights` | 200 (SPA, then client redirect) | Same |
| Unknown URL | 404 | 200 (SPA shell + NotFound component) | SPA catch-all returns 200 |
| `/index.html` | 301 → `/` | 200 | Same |
| `/home` | 301 → `/` | 200 | Same |

### Code-Level Routing (Correct in Code)
The codebase has a well-designed routing layer:
- `src/lib/routes.ts` — single source of truth (valid routes, redirects, noindex)
- `functions/_middleware.ts` — Cloudflare Pages Functions middleware (301/404 at edge)
- `public/_redirects` — Netlify/Cloudflare redirect rules
- `scripts/generate-static-routing.mjs` — generates static HTML fallback files
- `src/test/route-sync.test.ts` — regression test syncing app routes with edge routes
- `src/test/http-routing.test.ts` — HTTP behavior tests

### Root Cause
The production hosting platform (AI Studio/Vibe) likely does **not** execute Cloudflare Pages Functions (`functions/_middleware.ts`) or process `public/_redirects`. The SPA catch-all (`/* → /index.html 200`) serves all requests, returning 200 for everything.

### Recommended Fix (Phase 5.1)
1. **Confirm hosting platform capabilities** — verify whether AI Studio supports edge functions or `_redirects`.
2. **If not supported:** Deploy the Cloudflare Worker (`cloudflare/edge-routing-worker.js`) at the Cloudflare edge (requires Cloudflare account/DNS access).
3. **If Cloudflare not available:** Implement a build-time prerender/SSG pass that generates real HTML files with correct meta tags for each route, and generates 404.html for unknown paths.
4. **Test with curl** — verify `curl -I https://ymbs.pro/technology` returns 301, `curl -I https://ymbs.pro/fake-url` returns 404.

## Redirect Inventory (Key Redirects)

| Source | Destination | Type |
|--------|-------------|------|
| `/technology` | `/services/technology` | 301 |
| `/blog` | `/insights` | 301 |
| `/blog/:slug` | `/insights/:slug` (where mapped) | 301 |
| `/post/:slug` | `/insights/:slug` (where mapped) | 301 |
| `/index.html` | `/` | 301 |
| `/home` | `/` | 301 |
| `/index` | `/` | 301 |
| `/*.html` | clean URL | 301 |
| `/services/seo` | `/services/technology/website-seo` | 301 |
| `/portfolio` | `/client-results` | 301 (if configured) |

Full redirect list is in `src/lib/routes.ts`.

## Navigation Audit

### Desktop Header Navigation
| Menu Item | Destination | Duplicate? |
|-----------|-------------|------------|
| What We Do → Operations | `/operations` | No |
| What We Do → Technology | `/services/technology` | No |
| What We Do → Communications | `/communications` | No |
| What We Do → Leadership | `/leadership` | No |
| What We Do → Integrated Advisory | `/integrated-executive-advisory` | No |
| Solutions | `/solutions/*` dropdown | No |
| Industries | `/nonprofit-consulting`, `/law-firm-technology`, etc. | No |
| Insights | `/insights` | No |
| About → Our Approach | `/scale` | No |
| About → SCALE | `/scale` | No |
| About → Team | `/team` | No |
| Assessments | `/assessments` | No |
| Get Clarity | `/contact` | No |
| Elevation Login | `/elevation` | No |
| Support | `/support` | No |

### Mobile Navigation
- Mobile nav (`MobileNav.tsx`) mirrors desktop structure.
- No duplicate destinations found.
- Touch targets meet 44px minimum.

### Footer Navigation
- Footer links to all major sections.
- No broken links found in code inspection.
- Social links present.

## Issues Found

| ID | Severity | Issue | Recommendation |
|----|----------|-------|----------------|
| RI-1 | P0 | Edge routing not enforced — 200 for everything | Phase 5.1 |
| RI-2 | P1 | `/elevation` in sitemap — portal login may not need indexing | Add noindex or remove from sitemap |
| RI-3 | P2 | Sitemap lastmod dates stale | Update on content changes |
| RI-4 | P2 | `/analytics-dashboard` correctly noindexed | No action needed |
| RI-5 | P3 | Some legacy `.html` static fallback files may be stale | Regenerate after route changes |
