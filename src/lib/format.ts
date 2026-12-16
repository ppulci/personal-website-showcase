const fullDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const monthYear = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  timeZone: "UTC",
});

/**
 * Formats an ISO date ("2026-12-16" or "2026-12") for display.
 * Anything else (such as a "[Date]" placeholder) is returned unchanged.
 * Formatting in UTC keeps server and browser output identical.
 */
export function formatDate(value: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return fullDate.format(new Date(`${value}T00:00:00Z`));
  }
  if (/^\d{4}-\d{2}$/.test(value)) {
    return monthYear.format(new Date(`${value}-01T00:00:00Z`));
  }
  return value;
}

/** Machine-readable value for <time dateTime>, or undefined for placeholders. */
export function isoOrUndefined(value: string): string | undefined {
  return /^\d{4}-\d{2}(-\d{2})?$/.test(value) ? value : undefined;
}
