/**
 * "What happens next" strip on the Get Clarity page — sets expectations for the
 * conversation request before the visitor reaches the form.
 */
export default function WhatHappensSection() {
  return (
    <section className="py-16 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-primary font-bold text-lg">1</span>
            </div>
            <h3 className="font-bold text-[#1A2433] mb-2">
              30-minute conversation
            </h3>
            <p className="text-sm text-muted-foreground">
              Understand the situation.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-primary font-bold text-lg">2</span>
            </div>
            <h3 className="font-bold text-[#1A2433] mb-2">
              Identify likely root cause
            </h3>
            <p className="text-sm text-muted-foreground">
              Determine which disciplines may be involved.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-primary font-bold text-lg">3</span>
            </div>
            <h3 className="font-bold text-[#1A2433] mb-2">
              Recommend the next step
            </h3>
            <p className="text-sm text-muted-foreground">
              Assessment, project, fractional support, or no engagement.
            </p>
          </div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-primary font-bold text-lg">4</span>
            </div>
            <h3 className="font-bold text-[#1A2433] mb-2">No obligation</h3>
            <p className="text-sm text-muted-foreground">
              No unnecessary sales pressure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
