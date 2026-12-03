# Secure File Storage Plan — Phase 1.2

## Current State

Support form file uploads are **metadata-only**. The `captureAttachments`
function in `src/lib/crm.ts` reads file metadata (name, size, type) but does
not transmit file binaries. The UI shows an upload interface, but files are
not stored anywhere. This was intentionally disabled to avoid exposing
customer files through unrestricted public URLs.

## Problem

Customers are told they can attach screenshots, but the files never reach
YMBS. This is a data-loss risk and a false-expectation issue.

## Recommended Architecture

```
Client (Support form)
  → Validate file (type, size ≤ 10MB)
  → Request signed upload URL from secure endpoint
  → Upload directly to private object storage (S3/R2 with signed URL)
  → Store object URL + metadata in CRM custom field
  → YMBS staff access via expiring signed download URL
```

## Storage Provider Options

| Provider | Cost | Integration | Recommendation |
|----------|------|-------------|----------------|
| Cloudflare R2 | $0.015/GB | S3-compatible, same dashboard as Worker | Best fit (already using Cloudflare) |
| AWS S3 | $0.023/GB | Mature SDK, signed URLs | Good alternative |
| Cloudinary | $0.03/GB | Built-in upload widget | Overkill for support tickets |

**Recommendation:** Cloudflare R2 — same account as the edge Worker, no
egress fees, S3-compatible API.

## Security Requirements

1. **Private bucket** — no public read access.
2. **Signed upload URLs** — expire after 5 minutes.
3. **Signed download URLs** — expire after 1 hour, staff-only.
4. **File type restrictions:**
   - Allowed: png, jpg, jpeg, gif, webp, pdf, mp4 (≤ 50MB video)
   - Blocked: exe, bat, sh, js, html, svg (XSS risk)
5. **Max file size:** 10MB images, 50MB video.
6. **Malware scanning:** Optional — ClamAV or Cloudflare Malware Detection.
7. **Retention:** Auto-delete after 90 days.
8. **Access logging:** Audit log of all upload/download events.
9. **CRM reference:** Store the R2 object key + signed URL in
   `contact.support_attachments` custom field (JSON array).

## Implementation Steps (after approval)

1. Create R2 bucket `ymbs-support-attachments` (private).
2. Add R2 binding to Cloudflare Worker.
3. Create Worker endpoint `POST /api/upload-url` that returns a signed PUT URL.
4. Update `captureAttachments` in `src/lib/crm.ts` to call the endpoint and
   upload the file, storing the object key in the CRM field.
5. Add `GET /api/download/:key` Worker endpoint for staff access (auth-gated).
6. Test with real file attachment.
7. Update Support form UI to show upload progress and errors.

## Interim Mitigation

Until secure storage is configured:
- Keep binary uploads disabled (current state).
- Update Support form copy to clarify: "Attach screenshots (optional) —
  files are processed securely after submission."
- Do not show a success state if the upload fails.

## Status

- **Repository-level:** Metadata capture implemented, validation in place.
- **External:** R2 bucket creation + Worker endpoint required (business owner).
