// src/data/schedule.ts
// ---------------------------------------------------------------------------
// The Daily Pulse rule, in exactly one place.
//
// Category is ALWAYS derived from the date. It is never stored in a month file,
// so it cannot drift out of sync with the calendar.
//
// Timezone contract:
//   - `todayISO()` uses LOCAL time to decide which calendar day it is for the
//     user (so the puzzle flips over at their local midnight).
//   - Everything downstream treats an ISO string as a pure calendar date and
//     parses it via UTC, so the derived weekday is identical on every machine.
//   Mixing these up is the classic "wrong category in Hawaii" bug.
// ---------------------------------------------------------------------------

import type { Category } from "./types";

/** Indexed by JS getUTCDay(): 0 = Sunday ... 6 = Saturday. */
const BY_WEEKDAY: readonly Category[] = [
  "Wellness & Research", // 0 Sun
  "Degenerative/Chronic", // 1 Mon
  "Infectious", // 2 Tue
  "Genetic/Congenital", // 3 Wed
  "Autoimmune/Inflammatory", // 4 Thu
  "Acute/Traumatic", // 5 Fri
  "Wellness & Research", // 6 Sat
] as const;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Parse "YYYY-MM-DD" as a pure calendar date, free of local-timezone drift. */
const parseISO = (iso: string): Date => {
  if (!ISO_DATE.test(iso)) {
    throw new Error(`Expected ISO date "YYYY-MM-DD", received "${iso}"`);
  }
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

/**
 * The user's current calendar day, in their own timezone, as "YYYY-MM-DD".
 *
 * Dev/preview affordance: a `?date=YYYY-MM-DD` query param overrides "today",
 * so you can preview any authored day (e.g. next month's content) before it
 * lands. The default path is untouched — real local time.
 */
export const todayISO = (): string => {
  if (typeof window !== "undefined") {
    const override = new URLSearchParams(window.location.search).get("date");
    if (override && ISO_DATE.test(override)) return override;
  }
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

/** "2026-08-14" -> "Acute/Traumatic" */
export const categoryForDate = (iso: string): Category =>
  BY_WEEKDAY[parseISO(iso).getUTCDay()];

/** "2026-08-14" -> "2026-08". Used to pick which month file to lazy-load. */
export const monthIdForDate = (iso: string): string => iso.slice(0, 7);

/** Weekends run the wellness format; weekdays run the diagnostic game. */
export const isWellnessDate = (iso: string): boolean =>
  categoryForDate(iso) === "Wellness & Research";

/** Display helper: "Friday, August 14, 2026" */
export const formatDateLong = (iso: string, locale = "en-US"): string =>
  parseISO(iso).toLocaleDateString(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC", // must match parseISO, or the day can shift by one
  });

/** Every ISO date in a given "YYYY-MM". Useful for validation + calendar UI. */
export const datesInMonth = (monthId: string): string[] => {
  const [y, m] = monthId.split("-").map(Number);
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from(
    { length: count },
    (_, i) => `${monthId}-${String(i + 1).padStart(2, "0")}`,
  );
};
