# Calendar Routing Inventory

**Status:** Registry implemented; calendar IDs pending approval
**Source of truth:** `src/lib/discovery/calendars.ts`
**Last updated:** 2026-12-30

## Why this exists

Before this change, the Get Clarity page bound its scheduling step to a single
advisor's personal calendar. That misrepresented who a cross-disciplinary or
"not sure yet" visitor would actually meet, and it meant swapping a calendar
required editing a component.

Scheduling is now resolved from one registry. No component embeds a calendar id.

## Rules the implementation enforces

1. **A conversation request is not an appointment.** Submitting Get Clarity
   creates a request. Scheduling is a separate, optional step shown only after
   the request is submitted.
2. **Nothing claims a booking exists.** `bookable` on a `CalendarResolution`
   means only "an approved calendar id is configured and an embed can be shown."
   The calendar confirms the time.
3. **Unconfigured calendars degrade honestly.** With no id, the panel shows the
   conversation-request fallback and the phone number instead of a dead embed.
4. **Cross-disciplinary and uncertain inquiries go to the shared intake
   calendar**, never to one advisor's personal calendar.
5. **Advisor names come from the advisory registry** (`src/lib/scaleRouting.ts`),
   not from strings in the UI.

## Inventory

`CALENDAR_IDS` in `src/lib/discovery/calendars.ts` is currently empty. Every
calendar therefore resolves to its pending status and the UI shows the
conversation-request fallback. This is intentional: no calendar id is published
until it is approved and confirmed for this CRM location.

| Key | Label | Owner | Duration | Offered from | Status |
|---|---|---|---:|---|---|
| `get-clarity` | Get Clarity discovery call | Shared (unassigned) | 30 min | `/contact` default, `/assessments` "not sure" | Requires configuration |
| `operations` | Operations conversation | Thania Clevenger | 30 min | `/contact` (operations), operational readiness results | Requires configuration |
| `technology` | Technology conversation | Ashley Clevenger | 30 min | `/contact` (technology) | Requires configuration |
| `communications` | Communications conversation | Michelle Griffith | 30 min | `/contact` (communications), communications readiness results | Requires configuration |
| `leadership` | Leadership conversation | Nestor Ortiz | 30 min | `/contact` (leadership), leadership alignment results | Requires configuration |
| `scale` | SCALE™ results review | Shared (unassigned) | 45 min | `/scale/assessment` results | Requires creation |
| `cybersecurity` | Cybersecurity review | Ashley Clevenger | 30 min | `/assessments/cyber-readiness` results | Requires creation |
| `technology-assessment` | Technology assessment review | Ashley Clevenger | 30 min | `/assessments/technology` results | Requires creation |
| `seo` | Visibility review | Ashley Clevenger | 30 min | `/assessments/seo` results | Requires creation |
| `system-health` | System health review | Shared (unassigned) | 30 min | `/assessments/system-health` results | Requires creation |

### Summary

- **Reusable as-is:** none verified. No calendar id has been confirmed against
  this CRM location, so nothing can be marked configured yet.
- **Requires configuration:** the five discipline and intake calendars
  (`get-clarity`, `operations`, `technology`, `communications`, `leadership`).
  These are ordinary 30-minute discovery conversations and most likely already
  exist in the account under some name — they need to be identified and their
  ids recorded.
- **Requires creation:** the five review calendars (`scale`, `cybersecurity`,
  `technology-assessment`, `seo`, `system-health`). These are results-review
  conversations, not generic discovery calls, and should not reuse a discovery
  calendar.

## How to configure a calendar

1. Confirm the calendar exists in the CRM and that its availability, duration
   and host are approved.
2. Add the id to `CALENDAR_IDS` in `src/lib/discovery/calendars.ts`:

   ```ts
   export const CALENDAR_IDS: Partial<Record<CalendarKey, string>> = {
     "get-clarity": "<approved calendar id>",
   };
   ```

3. The registry recomputes `status` to `configured` and the UI swaps the
   fallback for the booking embed. No component change is required.

## What must not change without approval

- Calendar availability windows.
- Meeting durations recorded in `SEEDS`.
- Advisor ownership (`ownerId`) on any calendar.
- Adding a calendar id that has not been confirmed for this CRM location.

## Related

- `src/lib/discovery/calendars.ts` — registry and resolution logic
- `src/components/contact/SchedulingPanel.tsx` — the optional scheduling step
- `src/lib/discovery/routing.ts` — need-to-practice routing used to pick a calendar
- `docs/website-transformation/CRM-FIELD-REGISTRY.md` — CRM fields carried with a request
