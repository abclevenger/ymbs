/**
 * ServiceEngagementComparison — a compact, responsive 4-column
 * comparison of YMBS engagement models.
 *
 * Present on service pages so customers can distinguish between
 * Project-Based, Fractional, Advisory, and Implementation without
 * revisiting the homepage.
 */

import { Clock, Repeat, Compass, Wrench } from "lucide-react";

const MODELS = [
  {
    icon: Clock,
    title: "Project-Based",
    desc: "Focused expertise around a defined initiative or problem.",
    best: "You have a specific challenge to solve.",
  },
  {
    icon: Repeat,
    title: "Fractional",
    desc: "Ongoing senior-level support without another full-time executive.",
    best: "You need executive leadership, not another hire.",
    featured: true,
  },
  {
    icon: Compass,
    title: "Advisory",
    desc: "Strategic guidance, prioritization, and decision support.",
    best: "You need expertise to guide your own team.",
  },
  {
    icon: Wrench,
    title: "Implementation",
    desc: "Hands-on help putting the plan, systems, and processes into practice.",
    best: "You know what to do — you need help doing it.",
  },
];

export default function ServiceEngagementComparison() {
  return (
    <section className="section-y md:section-y bg-cream-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-sm font-bold uppercase tracking-wider text-primary mb-3">
            Engagement Options
          </p>
          <h2
            className="text-2xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            The right expertise. The right level of engagement.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Whether you need help solving a specific challenge or accessing
            ongoing executive leadership, YMBS adapts to your organization.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {MODELS.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.title}
                className={`rounded-lg border p-5 md:p-6 flex flex-col ${
                  m.featured
                    ? "border-primary/50 bg-primary/5 ring-1 ring-primary/20"
                    : "border-border bg-card"
                }`}
              >
                <Icon
                  className={`w-7 h-7 mb-4 ${
                    m.featured ? "text-primary" : "text-muted-foreground"
                  }`}
                />
                <h3 className="font-bold text-foreground mb-2">{m.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {m.desc}
                </p>
                <p className="text-xs font-semibold text-primary pt-3 border-t border-border">
                  {m.best}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
