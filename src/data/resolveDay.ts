// src/data/resolveDay.ts
// ─────────────────────────────────────────────────────────────────────────────
// THE APP MUST NEVER SHOW A BLANK DAY.
//
// The curriculum ties month → organ system, which means an unauthored month
// isn't "less content" — it's an empty screen. This module removes that failure
// mode. Given any date it returns a playable case, and says honestly where that
// case came from.
//
//   kind: "live"    → today's own authored case. The normal path.
//   kind: "archive" → today isn't authored, so this is a stand-in drawn from
//                     authored content IN THE SAME WEEKDAY CATEGORY. Monday is
//                     still Degenerative; the Daily Pulse rule holds.
//   kind: "empty"   → nothing authored at all. Only happens on a fresh install.
//
// ── THE IMPORTANT PART ───────────────────────────────────────────────────────
// Everything downstream keys off `sourceIso`, NOT today's date. If today is
// 14 Jan and we're serving the 3 Aug case, then the trivia, treatment lab,
// management card and pathology sorter must all come from 3 Aug too. Pass
// `sourceIso` to loadForDate() and the whole day stays coherent.
//
// `iso` is still today — use it for the date shown in the header.
// ─────────────────────────────────────────────────────────────────────────────

import type { Category, DayEntry, MonthData } from "./types";
import { todayISO, categoryForDate, monthIdForDate } from "./schedule";
import { loadMonth } from "./content";
import { DAY_INDEX, daysInCategory, type IndexedDay } from "./dayIndex";

export type DayResolution =
  | {
      kind: "live" | "archive";
      iso: string;        // today — for display
      sourceIso: string;  // where the content came from — for every other load
      monthId: string;    // sourceIso's month — for theming and month-level content
      category: Category;
      month: MonthData;
      day: DayEntry;
    }
  | { kind: "empty"; iso: string; category: Category };

// ── Per-viewer bookkeeping ───────────────────────────────────────────────────
// Browser storage is per-viewer and can throw (private windows, blocked site
// data, previews). Every access is wrapped, and the app renders correctly when
// it comes back empty — a viewer with no storage just sees stand-ins repeat.

const PICK_KEY = "medicat:pick:";   // iso → sourceIso, so a refresh is stable
const SEEN_KEY = "medicat:seen";    // sourceIso[] already played

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* no storage — stand-ins may repeat, which is acceptable */
  }
}

function seenSet(): Set<string> {
  try {
    const raw = read(SEEN_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

/** Call once a player finishes a case, so stand-ins move on to fresh material. */
export function markSeen(sourceIso: string): void {
  const seen = seenSet();
  seen.add(sourceIso);
  write(SEEN_KEY, JSON.stringify([...seen]));
}

export const hasSeen = (sourceIso: string): boolean => seenSet().has(sourceIso);

export const seenCount = (): number => seenSet().size;

// ── Choosing a stand-in ──────────────────────────────────────────────────────

/** Stable 32-bit hash. Same date always lands on the same candidate, so two
 *  devices with the same history show the same case and a refresh never
 *  reshuffles mid-play. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickStandIn(iso: string, category: Category): IndexedDay | null {
  // A choice already made for this date wins, so the case can't change under
  // someone mid-play — including after markSeen() shrinks the candidate pool.
  const remembered = read(PICK_KEY + iso);
  if (remembered) {
    const hit = DAY_INDEX.find((d) => d.iso === remembered);
    if (hit) return hit;
  }

  // Only ever draw on content whose own date has already passed. Without this,
  // a gap in December happily serves a case written for January — and then
  // January serves it again as that day's live case, so the player meets it
  // twice and the first time was a spoiler.
  const pool = daysInCategory(category).filter((d) => d.iso < iso);
  if (pool.length === 0) return null;

  const seen = seenSet();
  const unseen = pool.filter((d) => !seen.has(d.iso));
  // Once everything in a category has been played, start the rotation over
  // rather than going blank.
  const candidates = unseen.length > 0 ? unseen : pool;

  const chosen = candidates[hash(iso) % candidates.length];
  write(PICK_KEY + iso, chosen.iso);
  return chosen;
}

// ── The resolver ─────────────────────────────────────────────────────────────

/**
 * Resolve a playable case for a date. Defaults to today.
 *
 *   const res = await resolveDay();
 *   if (res.kind === "empty") return <NoContent />;
 *   const trivia = await loadForDate<string>("trivia", res.sourceIso);
 */
export async function resolveDay(iso: string = todayISO()): Promise<DayResolution> {
  const category = categoryForDate(iso);

  // 1. Today's own case, if this month is authored.
  const ownMonth = await loadMonth(monthIdForDate(iso));
  const ownDay = ownMonth?.days[iso];
  if (ownMonth && ownDay) {
    return {
      kind: "live",
      iso,
      sourceIso: iso,
      monthId: monthIdForDate(iso),
      category,
      month: ownMonth,
      day: ownDay,
    };
  }

  // 2. A stand-in from the same weekday category.
  const standIn = pickStandIn(iso, category);
  if (standIn) {
    const monthId = monthIdForDate(standIn.iso);
    const month = await loadMonth(monthId);
    const day = month?.days[standIn.iso];
    if (month && day) {
      return {
        kind: "archive",
        iso,
        sourceIso: standIn.iso,
        monthId,
        category,
        month,
        day,
      };
    }
  }

  // 3. Nothing authored anywhere.
  return { kind: "empty", iso, category };
}

/**
 * Copy for the banner shown above an archive case. Say plainly that it's from
 * the back catalogue — a player who notices the date mismatch on their own will
 * trust the app less than one who was told.
 */
export function archiveNotice(res: DayResolution): string | null {
  if (res.kind !== "archive") return null;
  return `From the archive — ${res.month.theme.emoji} ${res.month.theme.name}. ` +
         `Today's own case isn't written yet, so here's one you haven't played.`;
}
