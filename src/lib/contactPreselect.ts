/**
 * URL → contact-form service preselection.
 *
 * Service pages and campaign links point at `/contact?service=<slug>`. Only
 * slugs that resolve to a real contact-form option preselect a service;
 * anything else is ignored so a plain `/contact` visit keeps its normal
 * empty default. The visitor can always change the selection afterwards.
 */
export const CONTACT_SERVICE_PRESELECT: Record<string, string> = {
  "strategic-messaging": "strategic-messaging",
  messaging: "strategic-messaging",
  communications: "communications",
  operations: "operations",
  technology: "technology",
  leadership: "leadership",
  website: "website",
  seo: "seo",
  general: "general",
};

/**
 * Resolve a `service` (or legacy `need`) query value to a contact-form option id.
 * Returns null when the value is missing or does not match a known option.
 */
export function resolvePreselectedNeed(
  raw: string | null | undefined,
  validIds: readonly string[],
): string | null {
  if (!raw) return null;
  const slug = raw.trim().toLowerCase();
  if (!slug) return null;
  const mapped = CONTACT_SERVICE_PRESELECT[slug] ?? slug;
  return validIds.includes(mapped) ? mapped : null;
}
