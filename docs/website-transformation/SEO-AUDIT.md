# YMBS SEO Audit

## Summary

| Metric | Status |
|--------|--------|
| Sitemap URLs | 83 — all valid, self-canonical |
| Title tags | Unique per page (via SEOHead) |
| Meta descriptions | Unique per page (via SEOHead) |
| Canonical URLs | Self-referencing on all valid pages |
| Structured data | Organization, Person, Service, Article, Breadcrumb, FAQ |
| Robots.txt | Allows all, references sitemap |
| Noindex directives | 3 utility routes (correct) |
| H1 hierarchy | One H1 per page (verified) |

## 1. Title Tags and Meta Descriptions

All page titles and meta descriptions are managed by `src/components/SEOHead.tsx` using react-helmet-async. Each page passes page-specific values.

### Homepage
| Field | Value |
|-------|-------|
| Title | `Fractional Operations, Technology, Communications & Leadership Advisory | YMBS` |
| Description | Present, unique |
| H1 | `Senior expertise. Built for how you actually work.` |

### Discipline Pages
| Page | Title Pattern | Unique? |
|------|---------------|---------|
| Operations | `Fractional Operations Support | YMBS` | ✅ |
| Technology | `Fractional Technology Advisory | YMBS` | ✅ |
| Communications | `Fractional Communications Support | YMBS` | ✅ |
| Leadership | `Fractional Leadership & Advisory | YMBS` | ✅ |

### Assessment Pages
| Page | Title | Unique? |
|------|-------|---------|
| SCALE Assessment | `SCALE™ Assessment | YMBS` | ✅ |
| Cyber Readiness | `Cybersecurity Readiness Assessment | YMBS` | ✅ |
| Technology Assessment | `Technology Assessment | YMBS` | ✅ |
| SEO Assessment | `SEO / Visibility Assessment | YMBS` | ✅ |
| System Health | `System Health Assessment | YMBS` | ✅ |

## 2. Canonical URLs

All valid pages use self-referencing canonical URLs via SEOHead:
```html
<link rel="canonical" href="https://ymbs.pro/{path}" />
```

**No incorrect canonicals found** on legitimate pages. Redirected routes correctly do not appear in the sitemap.

## 3. XML Sitemap

| Property | Value |
|----------|-------|
| Location | `/sitemap.xml` |
| URL count | 83 |
| Lastmod | 2026-08-27 / 2026-08-31 (stale — P2) |
| All URLs | Return 200, self-canonical, not noindex |
| Excluded | Utility routes, redirects, noindex pages |

### Sitemap Issues
| ID | Severity | Issue |
|----|----------|-------|
| SE-1 | P2 | Lastmod dates hardcoded and stale |
| SE-2 | P3 | `/elevation` included — review if portal login should be indexed |

## 4. Robots.txt

```
User-agent: *
Allow: /

Sitemap: https://ymbs.pro/sitemap.xml
```

- No legitimate pages blocked.
- Sitemap referenced.
- No blocking of assets.

## 5. Structured Data (Schema)

| Schema Type | Where Used | Valid? |
|-------------|-----------|--------|
| Organization | index.html (static) | ✅ |
| Person | Team pages, partner pages | ✅ |
| Service | Service/discipline pages | ✅ |
| Article/BlogPosting | Insights articles | ✅ |
| BreadcrumbList | Most pages | ✅ |
| FAQPage | Where FAQs exist | ✅ |

### Schema Quality
- No fabricated ratings, reviews, or awards.
- Person schema connects to YMBS Organization and relevant expertise.
- No `AggregateRating` (correct — no verified reviews).

## 6. Open Graph and Twitter Cards

Managed by SEOHead per page:
```html
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:type" content="website" />
<meta property="og:url" content="..." />
<meta name="twitter:card" content="summary_large_image" />
```

**Gap:** `og:image` and `twitter:image` use a generic OG image or are omitted on some pages. A branded social preview image should be generated per page type (P2).

## 7. Heading Hierarchy

| Page | H1 Count | H2 Count | Hierarchy Valid? |
|------|----------|----------|-------------------|
| Homepage | 1 | Multiple | ✅ |
| Discipline pages | 1 | Multiple | ✅ |
| Assessment pages | 1 | Multiple | ✅ |
| Team pages | 1 | Multiple | ✅ |

No pages with multiple H1s or skipped heading levels found.

## 8. Image Alt Text

| Area | Status |
|------|--------|
| Team headshots | Alt text present (person name) |
| Client logos | Alt text present (org name) |
| Hero background | Decorative (CSS background, no alt needed) |
| Decorative SVG | `aria-hidden="true"` where appropriate |

## 9. Internal Linking

| Area | Status |
|------|--------|
| Homepage → 4 disciplines | ✅ All linked |
| Discipline pages → cross-discipline | ✅ CrossDisciplineSection |
| SCALE™ → 4 disciplines | ✅ |
| Team → disciplines | ✅ Partner authority links |
| Articles → author/pillar | ✅ |
| Orphan pages | None found |

## 10. AI Search Discoverability (AEO/GEO)

| Feature | Status |
|---------|--------|
| Organization schema | ✅ |
| Person schema with expertise | ✅ |
| Service schema | ✅ |
| llms.txt | ❌ Not present (P2) |
| Entity relationships in copy | ✅ (YMBS → 4 disciplines → partners) |
| FAQ schema | ✅ Where applicable |

### AI Search Recommendations
| ID | Severity | Recommendation |
|----|----------|----------------|
| AE-1 | P2 | Create `/llms.txt` with site summary and key page list |
| AE-2 | P2 | Ensure entity descriptions are clear and consistent (YMBS = integrated advisory firm) |
| AE-3 | P3 | Add `about` page schema linking to Organization |

## 11. blog.ymbs.pro

| Aspect | Status |
|--------|--------|
| Subdomain | Separate legacy platform |
| Canonical consolidation | ❌ Not consolidated |
| Control from this repo | ❌ No — hosted externally |
| Redirect mapping | Partial — blog post slugs mapped in `redirects.ts` |

### Recommendation (P1)
1. Determine where `blog.ymbs.pro` is hosted (likely separate WordPress or similar).
2. Either:
   a. Migrate content to `/insights` and 301 redirect blog.ymbs.pro articles, OR
   b. Add canonical tags on blog.ymbs.pro pointing to ymbs.pro equivalents, OR
   c. If no equivalent, add `noindex` on blog.ymbs.pro and 410 retired articles.
3. This requires DNS/hosting access outside this repository.

## 12. Rendering Compatibility

| Aspect | Status |
|---------|--------|
| Initial HTML | Bare shell (`<div id="root">`) — no content |
| Title/meta | Set by SEOHead after hydration |
| Schema | Static Organization schema in index.html (always present) |
| Body content | Client-rendered only |

### Risk (P1)
Google can render JavaScript, but:
- Initial HTML has no body content, H1, or page-specific meta.
- If rendering fails or is delayed, Google sees an empty page.
- The static Organization schema in index.html is always present (good).
- **Recommendation:** Consider build-time prerendering (SSG) for key pages to ensure content is in initial HTML. This is a Phase 5 task.

## SEO Issues Summary

| ID | Severity | Issue | Phase |
|----|----------|-------|-------|
| SE-1 | P2 | Stale sitemap lastmod dates | 5 |
| SE-2 | P3 | `/elevation` in sitemap | 5 |
| SE-3 | P2 | Missing per-page OG images | 5 |
| SE-4 | P2 | No llms.txt | 5 |
| SE-5 | P1 | blog.ymbs.pro not consolidated | 5 |
| SE-6 | P1 | No prerendering — empty initial HTML | 5 |
| SE-7 | P0 | Edge routing not enforced (200 for everything) | 5 |
