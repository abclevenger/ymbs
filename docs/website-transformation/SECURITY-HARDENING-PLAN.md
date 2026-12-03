# Security Hardening Plan — Phase 1.2

## Severity Classification

### P0 — Critical (production-blocking)
1. **No genuine HTTP 301/404** — soft 404s and missing redirects harm indexing.
   Fix: Cloudflare Worker (Option A). Status: code ready, deployment blocked.
2. **No security headers** — CSP, HSTS, X-Frame-Options, X-Content-Type-Options
   absent. Fix: Cloudflare Worker headers (see SECURITY-HEADER-REGISTRY.md).

### P1 — High
3. **Client-side-only form validation** — no server-side validation, rate
   limiting, or bot protection. Mitigated: honeypot + throttle added to
   `crm.ts`. Full fix requires edge-layer enforcement (Cloudflare Worker).
4. **Support attachments metadata-only** — files captured as metadata, not
   binary. No storage provider. Fix: see SECURE-FILE-STORAGE-PLAN.md.
5. **TrailGuide social-proof injection** — fabricated activity notifications
   injected by external script. Fix: disable in provider config (external).

### P2 — Important
6. **No CSP** — allows arbitrary inline script injection by third parties.
7. **Source maps exposed** in production build (verify `sourcemap` config).
8. **No consent management** — analytics fires before explicit consent.

## Corrections Implemented (repository-level)

### Honeypot field (`src/lib/crm.ts`)
- Added `honeypot` optional field to `SubmitLeadInput`.
- If non-empty, submission is silently dropped (returns fake success).
- Forms should add a visually-hidden `<input name="company_website" />` honeypot.

### Client-side submission throttle (`src/lib/crm.ts`)
- 4-second minimum interval between submissions from the same browser session.
- Prevents rapid duplicate/bot submissions.
- **Note:** This is a UX safeguard only. Enforceable rate limiting must live
  at the edge layer (Cloudflare Worker rate-limiting rules).

## Corrections Requiring External Action

| Item | Action Required | Owner |
|------|----------------|-------|
| HTTP 301/404 | Enable Cloudflare proxy + deploy Worker | Business owner |
| Security headers | Deploy Worker with header rules | Business owner |
| TrailGuide social proof | Disable feature in provider dashboard | Business owner |
| Secure file storage | Configure S3/Cloudinary + update `captureAttachments` | Business owner |
| Server-side validation | Implement in Cloudflare Worker or backend (Phase 8) | Dev team |

## Secure Backend Design (future — Phase 8)

For server-side form processing:

```
Client → Cloudflare Worker (rate limit, honeypot check, CSP) →
  Secure API endpoint (validation, CRM proxy, attachment storage) →
  LeadConnector CRM
```

Requirements:
- Private CRM credentials never exposed to frontend.
- Server-side validation mirrors client-side Zod schemas.
- Rate limiting: 5 submissions / IP / 10 minutes.
- Bot verification: Turnstile or hCaptcha at edge.
- Controlled retries with idempotency keys (prevent duplicate contacts).
- Secure logging: redact PII, never log assessment answers.
