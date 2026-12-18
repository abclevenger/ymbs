const MONTHS: Record<string, string> = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

/**
 * Normalizes the human-readable dates used in the article library
 * ("Oct 12, 2025") into ISO 8601 ("2025-10-12") for structured data.
 * Values that are already ISO, or that cannot be parsed, are returned as-is so
 * a bad date never silently becomes a different day.
 */
export function toIsoDate(value: string): string {
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;

  const match = trimmed.match(
    /^([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{1,2}),?\s+(\d{4})$/,
  );
  if (!match) return trimmed;

  const month = MONTHS[match[1].toLowerCase()];
  if (!month) return trimmed;

  return `${match[3]}-${month}-${match[2].padStart(2, "0")}`;
}

/** ISO 8601 date for the original publication date. */
export function publishedIso(date: string): string {
  return toIsoDate(date);
}

/**
 * ISO 8601 date for `dateModified`. Falls back to the publication date when an
 * article has never received a substantive revision — never invents a date.
 */
export function modifiedIso(date: string, updated?: string): string {
  return updated ? toIsoDate(updated) : toIsoDate(date);
}

/** Sort key: the date an article actually became public. */
export function publicationSortKey(
  date: string,
  scheduledDate?: string,
): string {
  return scheduledDate ? toIsoDate(scheduledDate) : toIsoDate(date);
}
