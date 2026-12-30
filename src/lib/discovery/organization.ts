/**
 * Step 2 option sets for Get Clarity.
 *
 * Kept as data so the form, the review summary and the CRM message all read the
 * same labels. Values are stable slugs — labels can change without breaking a
 * stored session or a submitted record.
 */
export interface DiscoveryOption {
  value: string;
  label: string;
}

export const ORG_TYPES: DiscoveryOption[] = [
  { value: "small-business", label: "Small business" },
  {
    value: "professional-services",
    label: "Professional services or law firm",
  },
  { value: "nonprofit", label: "Nonprofit or mission-driven organization" },
  { value: "government", label: "Local government or public agency" },
  { value: "other", label: "Something else" },
];

export const ORG_SIZES: DiscoveryOption[] = [
  { value: "1-10", label: "1–10 people" },
  { value: "11-50", label: "11–50 people" },
  { value: "51-200", label: "51–200 people" },
  { value: "200-plus", label: "More than 200 people" },
];

export const URGENCY_OPTIONS: DiscoveryOption[] = [
  { value: "now", label: "Now — something is actively broken" },
  { value: "quarter", label: "This quarter" },
  { value: "year", label: "Within the year" },
  { value: "exploring", label: "Exploring options" },
];

export const DESIRED_OUTCOMES: DiscoveryOption[] = [
  { value: "clarity", label: "Clarity on what to fix first" },
  { value: "documented", label: "Documented, repeatable processes" },
  { value: "connected-systems", label: "Systems that talk to each other" },
  { value: "security", label: "Security and continuity" },
  { value: "visibility", label: "Visibility and reputation" },
  { value: "alignment", label: "Leadership alignment" },
  { value: "capacity", label: "Capacity without more headcount" },
];

export function labelFor(options: DiscoveryOption[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? "";
}

export function labelsFor(
  options: DiscoveryOption[],
  values: string[],
): string[] {
  return values
    .map((value) => labelFor(options, value))
    .filter((label): label is string => label.length > 0);
}
