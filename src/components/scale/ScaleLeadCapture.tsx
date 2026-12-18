import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, ArrowRight, Loader2, Mail } from "lucide-react";
import { motion, Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

interface ScaleLeadCaptureProps {
  isSubmitting: boolean;
  submitError: string | null;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  /** Dismiss the optional capture and keep reading the results. */
  onSkip: () => void;
  /** Name of the executive matched to the weakest pillar, when known. */
  executiveName?: string;
}

/**
 * Optional results-delivery capture.
 *
 * Results are shown before this form, so nothing here gates the scorecard.
 * Marketing consent is a separate, unchecked checkbox — receiving the
 * scorecard does not require opting in to marketing email.
 */
export function ScaleLeadCapture({
  isSubmitting,
  submitError,
  onSubmit,
  onSkip,
  executiveName,
}: ScaleLeadCaptureProps) {
  return (
    <section className="py-16 px-6 bg-light-section">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="card-light rounded-3xl p-10 md:p-12 text-center"
        >
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-7 h-7 text-primary" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-3">
            Want a copy of your scorecard?
          </h2>
          <p className="text-zinc-600 leading-relaxed mb-2">
            Optional. Add your details and we'll email your results
            {executiveName ? (
              <>
                {" "}
                and offer a 30-minute review with{" "}
                <span className="font-semibold text-zinc-800">
                  {executiveName}
                </span>
                , who works with the bottleneck your score identified.
              </>
            ) : (
              <>
                {" "}
                and offer a 30-minute review with the executive best matched to
                your biggest bottleneck.
              </>
            )}
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            Your scorecard stays on this page either way.
          </p>

          <form
            onSubmit={onSubmit}
            className="space-y-4 text-left max-w-md mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  required
                  autoComplete="given-name"
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  required
                  autoComplete="family-name"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder="john@company.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="organization">Organization</Label>
              <Input
                id="organization"
                name="organization"
                autoComplete="organization"
                placeholder="Acme Corp"
              />
            </div>

            <div className="flex items-start gap-3 pt-1">
              <input
                id="marketingConsent"
                name="marketingConsent"
                type="checkbox"
                value="yes"
                className="mt-1 h-4 w-4 rounded border-zinc-300 text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              />
              <Label
                htmlFor="marketingConsent"
                className="text-sm font-normal text-zinc-600 leading-snug"
              >
                Also send me occasional YMBS insights by email. Optional —
                you'll get your scorecard either way.
              </Label>
            </div>

            {submitError && (
              <p className="text-sm text-red-500 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> {submitError}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-black hover:bg-primary/90 font-bold text-lg py-7 h-auto rounded-full transition-all hover:-translate-y-0.5"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                  Sending Your Scorecard...
                </>
              ) : (
                <>
                  Email My Scorecard <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>

            <button
              type="button"
              onClick={onSkip}
              className="w-full text-sm font-semibold text-muted-foreground hover:text-zinc-900 underline underline-offset-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 py-2"
            >
              No thanks — just show my results
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
