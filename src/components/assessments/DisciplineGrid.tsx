import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Lock,
  Megaphone,
  MessagesSquare,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DISCIPLINES,
  type Discipline,
  type DisciplineOffering,
} from "@/lib/assessments/disciplines";
import { APPROVED_SERVICES } from "@/lib/commercialServices";

const ICONS = {
  Settings,
  Cpu,
  Megaphone,
  Users,
} as const;

/**
 * Service ids are foreign keys into the approved catalog, so names are resolved
 * here rather than copied into the discipline data. Only approved services are
 * in `APPROVED_SERVICES`, so an unapproved offering can never leak onto the page.
 */
const SERVICE_NAMES = new Map(APPROVED_SERVICES.map((s) => [s.id, s.name]));

const STATUS = {
  live: {
    label: "Live assessment",
    icon: CheckCircle2,
    className: "border-primary/40 bg-primary/10 text-primary",
  },
  consultation: {
    label: "Guided consultation",
    icon: MessagesSquare,
    className: "border-border bg-muted text-foreground",
  },
  "in-development": {
    label: "In development",
    icon: Lock,
    className: "border-border bg-muted/60 text-muted-foreground",
  },
} as const;

/**
 * Available work first. Anything still in development always sorts to the
 * bottom of its discipline card, so a visitor scanning the grid never has to
 * read a status badge to know what they can actually start today.
 */
const KIND_ORDER: Record<DisciplineOffering["kind"], number> = {
  live: 0,
  consultation: 1,
  "in-development": 2,
};

/**
 * Column pairing for the desktop layout: Operations above Communications on the
 * left, Technology above Leadership on the right. Each column is laid out
 * independently so cards size to their own content.
 */
const DISCIPLINE_COLUMNS: Discipline[][] = [
  DISCIPLINES.filter((d) => d.id === "operations" || d.id === "communications"),
  DISCIPLINES.filter((d) => d.id === "technology" || d.id === "leadership"),
];

/** "Thania Clevenger" → "TC". Decorative only; the full name is always rendered. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function OfferingRow({ offering }: { offering: DisciplineOffering }) {
  const status = STATUS[offering.kind];
  const StatusIcon = status.icon;
  const isAvailable = offering.kind !== "in-development" && offering.href;

  return (
    <li className="border-t border-border pt-4 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="font-display text-base font-semibold text-foreground">
          {offering.name}
        </h4>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
            status.className,
          )}
        >
          <StatusIcon aria-hidden="true" className="h-3 w-3" />
          {status.label}
        </span>
        {offering.minutes && (
          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <Clock aria-hidden="true" className="h-3 w-3" />
            {offering.minutes} min
          </span>
        )}
      </div>

      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {offering.description}
      </p>

      {isAvailable ? (
        <Link
          to={offering.href as string}
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          {offering.cta}
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Not available yet — we'll announce it when it's ready.
        </p>
      )}
    </li>
  );
}

function DisciplineCard({ discipline }: { discipline: Discipline }) {
  const Icon = ICONS[discipline.icon];

  /**
   * Only offerings a visitor can act on today. Anything still being built is
   * filtered out rather than shown with an "in development" badge: a public
   * page should not advertise work in progress, and an empty status row also
   * left a large gap between the last offering and the advisor line.
   */
  const offerings = discipline.offerings
    .filter((offering) => offering.kind !== "in-development")
    .sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);

  /** Deduped, approved service names behind this discipline's offerings. */
  const relatedServices = Array.from(
    new Set(offerings.flatMap((offering) => offering.serviceIds)),
  )
    .map((id) => SERVICE_NAMES.get(id))
    .filter((name): name is string => Boolean(name))
    .slice(0, 2);

  return (
    <article className="card-interactive flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="card-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="card-heading font-display text-xl font-semibold text-foreground">
            {discipline.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-primary">
            {discipline.question}
          </p>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {discipline.blurb}
      </p>

      {/* Offerings sit directly under the blurb. The old `flex-1
          justify-center` list split the leftover height above *and* below the
          offerings, which opened a visible hole through the middle of the
          shorter cards. Space now collects once, just above the advisor row. */}
      <ul className="mt-5 space-y-4">
        {offerings.map((offering) => (
          <OfferingRow key={offering.id} offering={offering} />
        ))}
      </ul>

      {/* Related services give the shorter cards real content instead of
          padding, so all four cards read as equally full. */}
      {relatedServices.length > 0 && (
        <div className="mt-5 border-t border-border pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Related services
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground">
            {relatedServices.join(" · ")}
          </p>
        </div>
      )}

      {/* Advisor row closes the card. Cards hug their own content (see the
          grid below), so there is no leftover height to pin against. */}
      <div className="mt-5">
        <div className="flex items-center gap-2.5 border-t border-border pt-4">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary"
          >
            {initials(discipline.lead)}
          </span>
          <p className="text-xs text-muted-foreground">
            Led by{" "}
            <span className="font-medium text-foreground">
              {discipline.lead}
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}

export function DisciplineGrid() {
  return (
    <section aria-labelledby="disciplines-heading">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Four disciplines
        </p>
        <h2
          id="disciplines-heading"
          className="mt-2 font-display text-2xl font-semibold text-foreground sm:text-3xl"
        >
          Where the problem usually lives
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Each discipline has its own assessments and its own advisor. Live
          assessments run immediately; consultations are a conversation with the
          person who leads that work.
        </p>
      </div>

      {/* Two independent columns rather than a shared 2×2 grid.
          A grid forces both cards in a row to the same height, and the offering
          counts are lopsided (Technology has three, Operations one), so ~230px
          of empty space had to land somewhere — inside the shorter card, or as
          a hole beneath it. Stacking each column on its own lets every card end
          where its content ends, with no gap anywhere. */}
      <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
        {DISCIPLINE_COLUMNS.map((column) => (
          <div key={column[0].id} className="flex flex-col gap-5">
            {column.map((discipline) => (
              <DisciplineCard key={discipline.id} discipline={discipline} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
