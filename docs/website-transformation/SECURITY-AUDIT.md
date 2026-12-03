# YMBS Security Audit

## Summary

| Area | Status |
|------|--------|
| Authentication | None in app (external portal) |
| Secrets exposure | ✅ No secrets in code |
| Security headers | ❌ Missing (P0) |
| Form validation | ✅ zod validation on all forms |
| Spam protection | ⚠️ Limited |
| Rate limiting | ❌ None (frontend-only) |
| Dependency vulnerabilities | Not scanned (P2) |
| Privacy/consent | ⚠️ No cookie consent banner |

## 1. Security Headers (P0)

### Current State
No security headers are set in the application or deployment configuration. The following headers are **absent**:

| Header | Purpose | Risk |
|--------|---------|------|
| Content-Security-Policy (CSP) | Prevents XSS, data injection | High — no XSS protection |
| X-Frame-Options | Prevents clickjacking | Medium — site can be framed |
| X-Content-Type-Options | Prevents MIME sniffing | Low |
| Referrer-Policy | Controls referrer leakage | Low |
| Strict-Transport-Security (HSTS) | Forces HTTPS | Medium — no HSTS |
| Permissions-Policy | Restricts browser features | Low |

### Recommendation
Add security headers via:
1. Cloudflare Worker / edge function (if available), OR
2. `public/_headers` file (if host supports it), OR
3. Meta tags in index.html (limited effectiveness)

Suggested CSP (permissive enough for current integrations):
```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://seo.ymbs.pro https://widgets.leadconnectorhq.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: https:;
  connect-src 'self' https://backend.leadconnectorhq.com https://www.google-analytics.com https://seo.ymbs.pro;
  frame-src https://www.googletagmanager.com;
```

## 2. Secrets and Sensitive Information

| Item | Status |
|------|--------|
| API keys in code | ✅ None — CRM uses public tracking credentials |
| Environment variables | None used (no .env file) |
| Hardcoded passwords | ✅ None found |
| Private keys | ✅ None found |
| Customer data in code | ✅ None found |

**CRM credentials** (`trackingId`, `locationId`) in `src/lib/crm.ts` are public browser-side tracking identifiers, not secrets. This is the intended Lead Connector pattern.

## 3. Authentication and Authorization

| Aspect | Status |
|--------|--------|
| App-level auth | None — frontend-only SPA |
| Elevation portal | External platform, separate auth |
| Admin routes | `/analytics-dashboard`, `/assessments/dashboard` — noindex but no auth |
| Session management | None |
| Role permissions | None |

### Risk
- `/analytics-dashboard` and `/assessments/dashboard` are noindex but publicly accessible. They show assessment results based on URL params, not user-specific data, so the risk is low.
- **Recommendation (P3):** Consider adding basic auth or removing these routes if they expose any sensitive aggregate data.

## 4. Form Validation and Spam Protection

### Validation
| Form | Validation | Status |
|------|-----------|--------|
| Contact | zod schema (email, required) | ✅ |
| SCALE Assessment | zod schema | ✅ |
| Executive Readiness | zod schema | ✅ |
| Cyber/SEO/Tech/System Health | zod schema | ✅ |
| Support | zod schema | ✅ |

### Spam Protection
| Method | Status |
|--------|--------|
| Honeypot field | ❌ Not implemented |
| reCAPTCHA | ❌ Not implemented |
| Turnstile | ❌ Not implemented |
| Rate limiting | ❌ Not implemented (frontend-only) |

### Recommendation (P2)
- Add a honeypot field to all forms (simple, no dependency).
- Consider Cloudflare Turnstile (free, privacy-friendly) for high-value forms.
- Rate limiting must be at edge layer (Cloudflare Worker).

## 5. Dependency Vulnerabilities

No automated vulnerability scan was run in this phase.

### Recommendation (P2)
- Run `npm audit` or `bun audit` and review findings.
- Set up Dependabot or similar for ongoing monitoring.
- Pay attention to: react, react-dom, framer-motion, react-router-dom (high-usage deps).

## 6. Privacy and Consent

| Requirement | Status |
|-------------|--------|
| Cookie consent banner | ❌ Not present |
| Privacy policy | ✅ `/policy` |
| Terms of service | ✅ `/terms` |
| Accessibility statement | ✅ `/accessibility` |
| GDPR compliance | ⚠️ No consent mechanism for analytics cookies |
| CCPA compliance | ⚠️ No "Do Not Sell My Info" mechanism |

### Recommendation (P2)
- Implement a cookie consent banner for GTM/analytics cookies.
- Ensure privacy policy mentions TrailGuide/SearchAtlas tracking.
- Add CCPA notice if serving California users.

## 7. Third-Party Integrations

| Integration | Risk | Notes |
|-------------|------|-------|
| Google Tag Manager | Low | Standard analytics |
| TrailGuide/SearchAtlas | Medium | External script, injects DOM (social proof toasts) |
| Lead Connector CRM | Low | Standard API, public credentials |
| Lead Connector Chat Widget | Low | Standard widget |
| Google Fonts | Low | External font loading |
| LeadConnector file CDN | Low | Image/logo hosting |

### TrailGuide Risk Assessment
- The TrailGuide script (`dynamic_optimization.js`) runs with full page access.
- It injects fabricated social-proof notifications (fake recent activity).
- It cannot be controlled from this repository — only from the TrailGuide/SearchAtlas dashboard.
- **Recommendation (P1):** Disable the social-proof feature in the TrailGuide dashboard. If not possible, consider removing the script entirely and losing its SEO optimization features.

## 8. HTTPS and TLS

| Aspect | Status |
|------|--------|
| HTTPS | ✅ Enforced (via host/Cloudflare) |
| HSTS | ❌ Not set |
| Mixed content | ✅ None — all resources use HTTPS |
| Certificate | Not verified (assumed valid via host) |

## Security Issues Summary

| ID | Severity | Issue | Phase |
|----|----------|-------|-------|
| SC-1 | P0 | No security headers (CSP, X-Frame-Options, etc.) | 5 |
| SC-2 | P1 | TrailGuide injects fabricated content, no control from repo | 5 |
| SC-3 | P2 | No spam protection (honeypot/Turnstile) | 4 |
| SC-4 | P2 | No dependency vulnerability scanning | 1 |
| SC-5 | P2 | No cookie consent banner | 5 |
| SC-6 | P2 | No HSTS header | 5 |
| SC-7 | P3 | Admin routes publicly accessible (noindex only) | 5 |
| SC-8 | P3 | No rate limiting (requires edge layer) | 5 |
