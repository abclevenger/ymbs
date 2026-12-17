import { motion } from "framer-motion";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NEEDS_OPTIONS } from "@/components/contact/needsOptions";

type Props = {
  selectedNeeds: string[];
  onToggle: (id: string) => void;
  onNext: () => void;
  error?: string;
};

export default function ContactNeedsStep({
  selectedNeeds,
  onToggle,
  onNext,
  error,
}: Props) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-2xl font-bold mb-2">What do you need help with?</h3>
        <p className="text-muted-foreground mb-6">
          Select all that apply to your organization.
        </p>
        {error && (
          <p className="text-sm text-red-500 mb-4 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4" /> {error}
          </p>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {NEEDS_OPTIONS.map((need) => {
          const isSelected = selectedNeeds.includes(need.id);
          return (
            <div
              key={need.id}
              onClick={() => onToggle(need.id)}
              role="checkbox"
              aria-checked={isSelected}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggle(need.id);
                }
              }}
              className={`cursor-pointer p-6 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg text-brand-dark">
                  {need.label}
                </h4>
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 ${isSelected ? "border-primary bg-primary" : "border-muted-foreground"}`}
                >
                  {isSelected && (
                    <CheckCircle2 className="w-3 h-3 text-brand-dark" />
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{need.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="pt-6 flex justify-end">
        <Button
          type="button"
          size="lg"
          onClick={onNext}
          disabled={selectedNeeds.length === 0}
          className="font-bold"
        >
          Next Step <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
