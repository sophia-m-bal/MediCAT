#!/usr/bin/env python3
"""
Generates src/data/dayIndex.ts from the authored month files.

    python3 scripts/build_day_index.py

WHY THIS EXISTS
---------------
resolveDay.ts has to answer "is there a Monday Degenerative case anywhere in the
authored content?" without downloading all twelve month chunks to find out. The
index is a tiny statically-imported table — one line per authored day, holding
only what's needed to CHOOSE a case. The case itself is then lazy-loaded from
the one month that has it.

Run this after adding a month to content.ts, or after changing any month file.
It is deterministic: same inputs, same output, so it is safe to commit.
"""

import re
import sys
import json
from pathlib import Path
from datetime import date

ROOT = Path(__file__).resolve().parent.parent
MONTH_DIRS = [ROOT / "src" / "data" / "months", ROOT]
OUT = ROOT / "src" / "data" / "dayIndex.ts"

# Indexed by (weekday()+1) % 7, i.e. 0 = Sunday. Mirrors schedule.ts — if you
# change the rule there, change it here too.
CATEGORY = [
    "Wellness & Research",      # Sun
    "Degenerative/Chronic",     # Mon
    "Infectious",               # Tue
    "Genetic/Congenital",       # Wed
    "Autoimmune/Inflammatory",  # Thu
    "Acute/Traumatic",          # Fri
    "Wellness & Research",      # Sat
]


def find_month_files():
    seen, files = set(), []
    for d in MONTH_DIRS:
        if not d.is_dir():
            continue
        for f in sorted(d.glob("[0-9][0-9][0-9][0-9]-[0-9][0-9].ts")):
            if f.name not in seen:
                seen.add(f.name)
                files.append(f)
    return files


def parse(path):
    src = path.read_text(encoding="utf-8")
    month_id = path.stem

    keys = re.findall(r'"(\d{4}-\d{2}-\d{2})": \{', src)
    titles = re.findall(r'title: "((?:[^"\\]|\\.)*)"', src)
    modes = re.findall(r'mode: "(\w+)"', src)

    if not (len(keys) == len(titles) == len(modes)):
        print(f"  ! {path.name}: {len(keys)} days / {len(titles)} titles / "
              f"{len(modes)} modes — counts disagree, skipping", file=sys.stderr)
        return month_id, []

    rows = []
    for iso, title, mode in zip(keys, titles, modes):
        if not iso.startswith(month_id):
            print(f"  ! {path.name}: {iso} is outside {month_id}", file=sys.stderr)
            continue
        d = date(*map(int, iso.split("-")))
        rows.append({
            "iso": iso,
            "cat": CATEGORY[(d.weekday() + 1) % 7],
            "mode": mode,
            "title": title.replace('\\"', '"'),
        })
    return month_id, rows


def main():
    files = find_month_files()
    if not files:
        print("No month files found. Looked in:", *[str(d) for d in MONTH_DIRS], sep="\n  ")
        return 1

    all_rows, per_month = [], {}
    for f in files:
        month_id, rows = parse(f)
        if rows:
            per_month[month_id] = len(rows)
            all_rows.extend(rows)

    all_rows.sort(key=lambda r: r["iso"])

    lines = [
        "// src/data/dayIndex.ts",
        "//",
        "// GENERATED FILE — DO NOT EDIT BY HAND.",
        "// Regenerate with:  python3 scripts/build_day_index.py",
        "//",
        "// A tiny table of every authored day, used by resolveDay.ts to pick a",
        "// stand-in case without downloading every month chunk. Holds only what's",
        "// needed to choose; the case itself is lazy-loaded from content.ts.",
        "",
        'import type { Category, DayMode } from "./types";',
        "",
        "export type IndexedDay = {",
        "  iso: string;",
        "  cat: Category;",
        "  mode: DayMode;",
        "  title: string;",
        "};",
        "",
        "export const DAY_INDEX: IndexedDay[] = [",
    ]
    for r in all_rows:
        lines.append(
            f'  {{ iso: "{r["iso"]}", cat: "{r["cat"]}", '
            f'mode: "{r["mode"]}", title: {json.dumps(r["title"], ensure_ascii=False)} }},'
        )
    lines += [
        "];",
        "",
        "/** Authored days matching a category, oldest first. */",
        "export const daysInCategory = (cat: Category): IndexedDay[] =>",
        "  DAY_INDEX.filter((d) => d.cat === cat);",
        "",
        "/** Is this exact calendar date authored? */",
        "export const isAuthored = (iso: string): boolean =>",
        "  DAY_INDEX.some((d) => d.iso === iso);",
        "",
        f"export const TOTAL_AUTHORED_DAYS = {len(all_rows)};",
        "",
    ]

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(lines), encoding="utf-8")

    print(f"Wrote {OUT.relative_to(ROOT)}")
    for m, n in sorted(per_month.items()):
        print(f"  {m}  {n:2} days")
    print(f"  {'total':7} {len(all_rows)} days")

    from collections import Counter
    c = Counter(r["cat"] for r in all_rows)
    print("\nby category (this is the stand-in pool):")
    for cat in ["Degenerative/Chronic", "Infectious", "Genetic/Congenital",
                "Autoimmune/Inflammatory", "Acute/Traumatic", "Wellness & Research"]:
        print(f"  {cat:26} {c.get(cat, 0):3}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
