// src/data/months/2026-07.ts
// @unreviewed — PRACTICE DATA, made up to test the game loop. Every symptom,
// narrative, and answer here needs an expert to verify or replace it. See
// CONTENT.md for the review workflow.
// ---------------------------------------------------------------------------
// JULY 2026 · 💪 Muscles & Bones
//
// To guarantee a case exists on whatever July day "today" is, this practice
// month fills EVERY day: each weekday's derived category maps to one case, so
// the week rotates Mon→Fri and both weekend days run a wellness report.
// Real content will replace this with hand-authored, unique days.
// ---------------------------------------------------------------------------

import type { MonthData, DayEntry, CaseFile, Category } from "../types";
import { datesInMonth, categoryForDate, isWellnessDate } from "../schedule";

type Case = CaseFile & { title: string };

// One diagnose case per weekday category.
const DIAGNOSE: Record<Category, Case> = {
  "Genetic/Congenital": {
    title: "Clubfoot",
    symptoms: [
      "Noticed at birth: one foot turns sharply inward and down.",
      "The sole points toward the other leg, resisting gentle correction.",
      "No pain in the newborn, but the shape won't straighten on its own.",
      "It traces back to how the tendons and bones formed before birth.",
      "Gentle casting in the first weeks slowly coaxes the foot into line.",
    ],
    narrative:
      "Description: A [BLANK] condition in which a baby's foot is twisted out of shape or position at birth.\n\nCauses: It arises during [BLANK] development and sometimes runs in families.\n\nNew Research: The gentle [BLANK] casting method now corrects most cases without major surgery.",
    blanks: ["congenital", "fetal", "Ponseti"],
    wordBank: ["congenital", "fetal", "Ponseti", "acquired", "adult", "traction"],
  },
  "Autoimmune/Inflammatory": {
    title: "Rheumatoid Arthritis",
    symptoms: [
      "Mornings begin with an hour of stiffness in the small joints.",
      "Knuckles on both hands swell in a mirror-image pattern.",
      "Fatigue and low-grade fevers shadow the joint flares.",
      "The immune system turns against the joint lining itself.",
      "Bloodwork reveals the telltale rheumatoid factor.",
    ],
    narrative:
      "Description: A chronic [BLANK] disease in which the body attacks the lining of its own joints.\n\nCauses: An overactive [BLANK] system drives the inflammation, shaped by genes and environment.\n\nNew Research: Targeted [BLANK] drugs can now slow joint damage far earlier than older treatments.",
    blanks: ["autoimmune", "immune", "biologic"],
    wordBank: ["autoimmune", "immune", "biologic", "infectious", "nervous", "herbal"],
  },
  "Acute/Traumatic": {
    title: "Sprained Ankle",
    symptoms: [
      "A misstep off a curb, then a rush of swelling around the joint.",
      "Bearing weight brings a sharp, guarding pain on the outer side.",
      "Bruising blooms below the bony bump within a day.",
      "The bands of tissue — not the bone — took the stretch too far.",
      "Rest, ice, compression, and elevation are the first orders.",
    ],
    narrative:
      "Description: An injury where the [BLANK] connecting the bones are overstretched or torn, most often on the outer ankle.\n\nCauses: Usually a sudden [BLANK] or roll of the foot during sport or a misstep.\n\nNew Research: Early controlled movement and [BLANK] therapy now speed recovery over long immobilization.",
    blanks: ["ligaments", "twist", "physical"],
    wordBank: ["ligaments", "twist", "physical", "tendons", "fracture", "bed rest"],
  },
  "Degenerative/Chronic": {
    title: "Osteoarthritis",
    symptoms: [
      "A deep ache in the knee that worsens as the day's use adds up.",
      "A grinding, creaking sensation when the joint bends.",
      "Stiffness eases with movement but returns after rest.",
      "Years of wear have thinned the cushioning between the bones.",
      "X-rays show narrowed joint spaces and bony spurs.",
    ],
    narrative:
      "Description: A [BLANK] joint disease in which the protective cartilage gradually wears away.\n\nCauses: Age, overuse, and past [BLANK] slowly erode the cushioning between bones.\n\nNew Research: [BLANK] injections and tailored exercise are being studied to ease pain and delay surgery.",
    blanks: ["degenerative", "injury", "Hyaluronic"],
    wordBank: ["degenerative", "injury", "Hyaluronic", "infectious", "rest", "Antibiotic"],
  },
  "Infectious": {
    title: "Osteomyelitis",
    symptoms: [
      "A deep bone pain with fever and chills after a wound.",
      "The skin over the area turns red, warm, and swollen.",
      "Bloodwork shows soaring markers of infection.",
      "Bacteria have seeded the bone itself.",
      "Imaging reveals bone destruction beneath the inflammation.",
    ],
    narrative:
      "Description: An [BLANK] of the bone, usually caused by bacteria reaching it through the blood or a wound.\n\nCauses: Organisms like [BLANK] invade after injury, surgery, or a bloodstream spread.\n\nNew Research: Longer, targeted [BLANK] courses combined with better imaging improve cure rates.",
    blanks: ["infection", "Staphylococcus", "antibiotic"],
    wordBank: ["infection", "Staphylococcus", "antibiotic", "fracture", "pollen", "steroid"],
  },
  // Weekends never index into this via a diagnose day, but the type needs it.
  "Wellness & Research": {
    title: "Bone Health",
    symptoms: [], narrative: "", blanks: [], wordBank: [],
  },
};

// Two wellness reports, alternated across weekend days.
const WELLNESS: Case[] = [
  {
    title: "Bone Health: Calcium & Vitamin D",
    symptoms: [
      "Bones are living tissue, constantly being rebuilt.",
      "Calcium builds them; vitamin D helps the body absorb it.",
      "Weight-bearing movement signals bones to stay strong.",
    ],
    narrative:
      "Description: Strong bones depend on enough [BLANK], the mineral that gives them their hardness.\n\nWhy weakness happens: Too little [BLANK] means calcium is poorly absorbed from food.\n\nHealthy habit: Regular [BLANK] exercise tells bones to stay dense.",
    blanks: ["calcium", "vitamin D", "weight-bearing"],
    wordBank: ["calcium", "vitamin D", "weight-bearing", "sodium", "vitamin C", "screen time"],
  },
  {
    title: "Stretching & Injury Prevention",
    symptoms: [
      "Warm muscles stretch farther and tear less.",
      "A few minutes of warm-up primes the joints.",
      "Rest days let tissue rebuild stronger.",
    ],
    narrative:
      "Description: Stretching improves the [BLANK] of muscles, letting joints move through their full range.\n\nWhy it helps: A brief [BLANK] raises blood flow and loosens stiff tissue before activity.\n\nHealthy habit: Building in [BLANK] days prevents overuse injuries.",
    blanks: ["flexibility", "warm-up", "rest"],
    wordBank: ["flexibility", "warm-up", "rest", "density", "cool-down", "training"],
  },
];

// Build every day of July 2026 from its date-derived category.
const days: Record<string, DayEntry> = {};
let wIdx = 0;
for (const iso of datesInMonth("2026-07")) {
  if (isWellnessDate(iso)) {
    days[iso] = { ...WELLNESS[wIdx++ % WELLNESS.length], mode: "wellness" as const };
  } else {
    days[iso] = { ...DIAGNOSE[categoryForDate(iso)], mode: "diagnose" as const };
  }
}

export const july2026: MonthData = {
  id: "2026-07",
  theme: {
    name: "Muscles & Bones",
    emoji: "💪",
    reason: "Peak Activity — orthopedics, fractures, and muscle physiology in the height of summer sport.",
  },
  days,
};

export default july2026;
