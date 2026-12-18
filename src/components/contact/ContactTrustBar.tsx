import { track } from "@/lib/analytics";

/**
 * Contact details strip beneath the Get Clarity form.
 */
export default function ContactTrustBar() {
  return (
    <section className="py-12 bg-zinc-50 border-t border-zinc-200">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-sm font-bold text-zinc-900 mb-1">
              Yellow Mountain Business Solutions
            </p>
            <p className="text-xs text-muted-foreground">
              Veteran-Owned · Based in Florida
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-zinc-900 mb-1">Call Us</p>
            <a
              href="tel:+14077837496"
              onClick={() => track.phoneClick("/contact")}
              className="text-sm text-primary hover:underline"
            >
              407-783-7496
            </a>
          </div>
          <div>
            <p className="text-sm font-bold text-zinc-900 mb-1">Email Us</p>
            <a
              href="mailto:info@ymbs.pro"
              onClick={() => track.emailClick("/contact")}
              className="text-sm text-primary hover:underline"
            >
              info@ymbs.pro
            </a>
          </div>
          <div>
            <p className="text-sm font-bold text-zinc-900 mb-1">
              Response Time
            </p>
            <p className="text-xs text-muted-foreground">
              We follow up on submitted inquiries
            </p>
          </div>
        </div>
        <p className="text-center mt-8 text-sm text-muted-foreground">
          No obligation. No hard pitch. Your details are used to respond to your
          request.
        </p>
      </div>
    </section>
  );
}
