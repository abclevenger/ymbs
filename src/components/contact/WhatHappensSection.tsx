/**
 * "What happens next" strip on the Get Clarity page — sets expectations for the
 * conversation request before the visitor reaches the form.
 *
 * Colors come from theme tokens (not zinc/white) so the strip stays readable in
 * both themes, and the grid is 2×2 on mobile so the last step is never pushed
 * under the fixed chat launcher.
 */
const STEPS = [
  {
    title: "30-minute conversation",
    body: "Understand the situation.",
  },
  {
    title: "Identify likely root cause",
    body: "Determine which disciplines may be involved.",
  },
  {
    title: "Recommend the next step",
    body: "Assessment, project, fractional support, or no engagement.",
  },
  {
    title: "No obligation",
    body: "No unnecessary sales pressure.",
  },
];

export default function WhatHappensSection() {
  return (
    <section
      aria-labelledby="what-happens-heading"
      className="section-y-sm border-b border-border bg-muted/40"
    >
      <div className="mx-auto max-w-4xl px-6">
        <h2
          id="what-happens-heading"
          className="mb-6 text-center font-display text-xl font-semibold text-foreground"
        >
          What happens next
        </h2>
        <ol className="grid grid-cols-2 gap-4 text-center md:grid-cols-4 md:gap-6">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <span className="text-base font-bold text-primary-ink">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-sm font-bold text-foreground md:text-base">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
