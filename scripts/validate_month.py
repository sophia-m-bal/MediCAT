#!/usr/bin/env python3
"""
MediCAT month validator — enforces the [AUTO] rules in AUTHORING.md.

    python3 scripts/validate_month.py src/data/months/2026-08.ts
    python3 scripts/validate_month.py src/data/months/*.ts

Exits 1 on any error, so it can be wired into CI or a pre-commit hook.
Warnings do not fail the run but are worth reading.

Deliberately regex-based rather than TS-aware: month files are flat data
literals, and this keeps the check dependency-free.
"""

import re
import sys
import json
from datetime import date

# Indexed by (weekday()+1) % 7, i.e. 0 = Sunday
CATEGORY = [
    "Wellness & Research",      # Sun
    "Degenerative/Chronic",     # Mon
    "Infectious",               # Tue
    "Genetic/Congenital",       # Wed
    "Autoimmune/Inflammatory",  # Thu
    "Acute/Traumatic",          # Fri
    "Wellness & Research",      # Sat
]

CLUES_PER_DAY = 5
BLANKS_PER_DAY = 5
MIN_DISTRACTORS = 3
MIN_CLUE_CHARS = 15

# §2.1 — never a diagnose-day answer.
FORBIDDEN = [
    "child abuse", "shaken baby", "non-accidental",
    "crib death", "sids", "sudden infant death", "stillbirth",
    "miscarriage", "abortion",
    "suicide", "self-harm", "self harm", "overdose",
    "anorexia", "bulimia", "binge eating", "diabulimia",
    "eating disorder",
]

# §1.1 — symptoms and lab findings masquerading as diagnoses.
SYMPTOM_ANSWERS = [
    "headache", "rash", "nausea", "wheezing", "vertigo", "dyspnea",
    "hearing loss", "scales", "macule", "fainting", "cough", "fatigue",
    "pain", "itching", "swelling", "fever", "dizziness",
]


def strings(block, field):
    """Pull the string literals out of a named array field.

    `[^\\]]*` rather than `.*?` matters: with re.S a lazy dot will happily run
    past this array's closing bracket and capture the *next* field's contents,
    which silently turns an empty `accepts: []` into the symptoms list.
    """
    m = re.search(field + r":\s*\[([^\]]*)\]", block, re.S)
    if not m:
        return None
    return [json.loads('"%s"' % s) for s in
            re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(1))]


def scalar(block, field):
    m = re.search(field + r':\s*"([^"]*)"', block)
    return m.group(1) if m else None


def check(path):
    src = open(path, encoding="utf-8").read()
    errors, warnings = [], []

    # ── Unescaped inner double-quotes ────────────────────────────────────
    # These break the TypeScript build but can still slip past the field
    # regexes below, so check the raw source before anything else.
    for ln, line in enumerate(src.splitlines(), 1):
        body = re.match(r'\s*(?:narrative|title|patient|debrief):\s*"(.*)",?\s*$', line)
        if body and re.search(r'(?<!\\)"', body.group(1)):
            errors.append(
                f"line {ln}: unescaped inner double-quote — this will not compile. "
                f"Use single quotes or \\\" inside a string literal.")

    mid = re.search(r'id:\s*"(\d{4}-\d{2})"', src)
    if not mid:
        return [f"{path}: no month id found"], []
    month_id = mid.group(1)
    year, mon = map(int, month_id.split("-"))

    parts = re.split(r'\n    "(\d{4}-\d{2}-\d{2})": \{', src)
    days = list(zip(parts[1::2], parts[2::2]))
    if not days:
        return [f"{path}: no day entries found"], []

    seen = set()
    for iso, b in days:
        seen.add(iso)
        tag = f"{iso}"

        if not iso.startswith(month_id):
            errors.append(f"{tag}: key outside declared month {month_id}")
            continue

        d = date(*map(int, iso.split("-")))
        category = CATEGORY[(d.weekday() + 1) % 7]
        is_wellness = category == "Wellness & Research"

        mode = scalar(b, "mode")
        title = scalar(b, "title") or ""
        clues = strings(b, "symptoms")
        blanks = strings(b, "blanks")
        bank = strings(b, "wordBank")
        accepts = strings(b, "accepts")

        nm = re.search(r'narrative:\s*\n?\s*"(.*?)",\n', b, re.S)
        markers = nm.group(1).count("[BLANK]") if nm else None

        # ── required fields ──────────────────────────────────────────────
        for name, val in [("mode", mode), ("title", title or None),
                          ("symptoms", clues), ("blanks", blanks),
                          ("wordBank", bank), ("accepts", accepts)]:
            if val is None:
                errors.append(f"{tag}: missing `{name}`")
        if "curriculumYear" not in b:
            errors.append(f"{tag}: missing `curriculumYear`")
        if markers is None:
            errors.append(f"{tag}: could not parse `narrative`")
        if None in (clues, blanks, bank) or markers is None:
            continue

        # ── §0 mode matches derived category ─────────────────────────────
        expected = "wellness" if is_wellness else "diagnose"
        if mode != expected:
            errors.append(
                f"{tag} ({d:%a}, {category}): mode is '{mode}', expected '{expected}'")

        # ── §3.1 clues ───────────────────────────────────────────────────
        if len(clues) != CLUES_PER_DAY:
            errors.append(f"{tag}: {len(clues)} clues, need {CLUES_PER_DAY}")
        if len(set(clues)) != len(clues):
            errors.append(f"{tag}: duplicate clues")
        for c in clues:
            if len(c) < MIN_CLUE_CHARS:
                warnings.append(f"{tag}: very short clue — {c!r}")

        # ── §4.1 narrative blanks ────────────────────────────────────────
        if markers != len(blanks):
            errors.append(
                f"{tag}: {markers} [BLANK] markers vs {len(blanks)} answers")
        if len(blanks) != BLANKS_PER_DAY:
            warnings.append(f"{tag}: {len(blanks)} blanks (house style is {BLANKS_PER_DAY})")

        # ── §5 word bank ─────────────────────────────────────────────────
        missing = [x for x in blanks if x not in bank]
        if missing:
            errors.append(f"{tag}: answers absent from wordBank: {missing}")
        dupes = sorted({x for x in bank if bank.count(x) > 1})
        if dupes:
            errors.append(f"{tag}: duplicate wordBank chips: {dupes}")
        extras = len(set(bank)) - len(set(blanks))
        if extras < MIN_DISTRACTORS:
            errors.append(
                f"{tag}: {extras} distractors, need at least {MIN_DISTRACTORS}")

        # ── §7 wellness days have nothing to guess ───────────────────────
        if is_wellness and accepts:
            warnings.append(f"{tag}: wellness day has non-empty `accepts`")

        # ── §2.1 forbidden as diagnose answers ───────────────────────────
        if not is_wellness:
            hay = (title + " " + " ".join(accepts or [])).lower()
            for term in FORBIDDEN:
                if term in hay:
                    errors.append(
                        f"{tag}: '{term}' is on the §2.1 exclusion list "
                        f"and cannot be a diagnose answer")

            # ── §1.1 answer must be a diagnosis ──────────────────────────
            base = re.sub(r"\s*\(.*?\)", "", title).strip().lower()
            if base in SYMPTOM_ANSWERS:
                errors.append(
                    f"{tag}: '{title}' is a symptom, not a diagnosis (§1.1)")

            # ── §3.2 clues must not leak the answer ──────────────────────
            root = re.split(r"[\s(]", base)[0]
            if len(root) >= 5:
                stem = root[:5]
                for i, c in enumerate(clues):
                    if stem in c.lower():
                        errors.append(
                            f"{tag}: clue {i+1} leaks the answer root "
                            f"'{stem}' — {c!r}")

    # ── calendar completeness ────────────────────────────────────────────
    n_days = (date(year + (mon == 12), mon % 12 + 1, 1) - date(year, mon, 1)).days
    gaps = [f"{month_id}-{n:02d}" for n in range(1, n_days + 1)
            if f"{month_id}-{n:02d}" not in seen]
    if gaps:
        errors.append(f"{path}: missing days: {gaps}")

    # ── unresolved verification flags ────────────────────────────────────
    pending = len(re.findall(r"//\s*VERIFY:", src))
    if pending:
        warnings.append(
            f"{path}: {pending} unresolved // VERIFY flag(s) — "
            f"resolve before public launch")

    return errors, warnings


def main(paths):
    total_e = total_w = 0
    for p in paths:
        errors, warnings = check(p)
        total_e += len(errors)
        total_w += len(warnings)
        status = "FAIL" if errors else "PASS"
        print(f"\n{'=' * 62}\n{p}  [{status}]\n{'=' * 62}")
        for e in errors:
            print(f"  ✗ {e}")
        for w in warnings:
            print(f"  ! {w}")
        if not errors and not warnings:
            print("  ✓ all automated rules pass")

    print(f"\n{total_e} error(s), {total_w} warning(s)")
    return 1 if total_e else 0


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1:]))
