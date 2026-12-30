import { useMemo } from "react";
import { CalendarCheck, Phone, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  buildEmbedUrl,
  getCalendar,
  type CalendarKey,
} from "@/lib/discovery/calendars";

type Props = {
  calendarKey: CalendarKey;
  /** Overrides the registry's explanation of why this calendar was chosen. */
  reason?: string;
  heading?: string;
  className?: string;
};

/**
 * Optional scheduling step shown after a conversation request is submitted.
 *
 * Two states, both honest:
 * - a calendar id is configured → show the booking embed;
 * - no calendar id yet → offer the conversation-request fallback.
 *
 * Neither state ever renders a confirmed appointment. The calendar confirms the
 * time, not this component. `calendarId` is the only signal used here: it is
 * present only when the registry has an approved id for this calendar.
 */
export function SchedulingPanel({
  calendarKey,
  reason,
  heading = "Pick a time, if you'd like",
  className,
}: Props) {
  const calendar = useMemo(() => getCalendar(calendarKey), [calendarKey]);
  const advisorName = calendar.owner?.name ?? "the YMBS team";
  const advisorRole = calendar.owner?.role;

  return (
    <section
      className={cn(
        "rounded-2xl border border-border bg-card p-6 text-left shadow-sm sm:p-8",
        className,
      )}
      aria-labelledby={`scheduling-${calendar.key}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15">
          <CalendarCheck
            aria-hidden="true"
            className="h-5 w-5 text-primary-ink"
          />
        </span>
        <div>
          <h3
            id={`scheduling-${calendar.key}`}
            className="font-display text-xl font-bold text-foreground"
          >
            {heading}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {reason ?? calendar.purpose}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-foreground">Who you'll meet</dt>
          <dd className="mt-0.5 text-muted-foreground">
            {advisorName}
            {advisorRole ? ` — ${advisorRole}` : ""}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-foreground">Length</dt>
          <dd className="mt-0.5 text-muted-foreground">
            {calendar.durationMinutes
              ? `${calendar.durationMinutes} minutes`
              : "Confirmed when we reply"}
          </dd>
        </div>
      </dl>

      {calendar.calendarId ? (
        <div className="mt-5 overflow-hidden rounded-xl border border-border">
          <iframe
            src={buildEmbedUrl(calendar.calendarId)}
            title={`Book a time with ${advisorName}`}
            loading="lazy"
            className="h-[640px] w-full border-0"
          />
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4">
          <p className="flex items-start gap-2 text-sm text-foreground">
            <Info
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
            />
            <span>
              Online scheduling for this conversation is not open yet. Your
              request is already with us — we'll reply with times that work.
            </span>
          </p>
          <a
            href="tel:+14077837496"
            className="mt-3 inline-flex items-center gap-2 rounded text-sm font-semibold text-primary-ink underline underline-offset-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <Phone aria-hidden="true" className="h-4 w-4" />
            Or call 407-783-7496
          </a>
        </div>
      )}

      <p className="mt-4 text-xs text-muted-foreground">
        This is a conversation request, not a confirmed appointment. A time is
        booked only once the calendar confirms it.
      </p>
    </section>
  );
}
