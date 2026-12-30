// src/data/dayIndex.ts
//
// GENERATED FILE — DO NOT EDIT BY HAND.
// Regenerate with:  python3 scripts/build_day_index.py
//
// A tiny table of every authored day, used by resolveDay.ts to pick a
// stand-in case without downloading every month chunk. Holds only what's
// needed to choose; the case itself is lazy-loaded from content.ts.

import type { Category, DayMode } from "./types";

export type IndexedDay = {
  iso: string;
  cat: Category;
  mode: DayMode;
  title: string;
};

export const DAY_INDEX: IndexedDay[] = [
  { iso: "2026-08-01", cat: "Wellness & Research", mode: "wellness", title: "The 20-20-20 Rule" },
  { iso: "2026-08-02", cat: "Wellness & Research", mode: "wellness", title: "LASIK" },
  { iso: "2026-08-03", cat: "Degenerative/Chronic", mode: "diagnose", title: "Cataracts" },
  { iso: "2026-08-04", cat: "Infectious", mode: "diagnose", title: "Otitis Media (Middle Ear Infection)" },
  { iso: "2026-08-05", cat: "Genetic/Congenital", mode: "diagnose", title: "Color Vision Deficiency (Color Blindness)" },
  { iso: "2026-08-06", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Allergic Conjunctivitis (Eye Allergies)" },
  { iso: "2026-08-07", cat: "Acute/Traumatic", mode: "diagnose", title: "Retinal Detachment (Detached Retina)" },
  { iso: "2026-08-08", cat: "Wellness & Research", mode: "wellness", title: "Preventing Noise-Induced Hearing Loss" },
  { iso: "2026-08-09", cat: "Wellness & Research", mode: "wellness", title: "Cochlear Implants" },
  { iso: "2026-08-10", cat: "Degenerative/Chronic", mode: "diagnose", title: "Glaucoma" },
  { iso: "2026-08-11", cat: "Infectious", mode: "diagnose", title: "Conjunctivitis (Pink Eye)" },
  { iso: "2026-08-12", cat: "Genetic/Congenital", mode: "diagnose", title: "Amblyopia (Lazy Eye)" },
  { iso: "2026-08-13", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Dry Eye Disease" },
  { iso: "2026-08-14", cat: "Acute/Traumatic", mode: "diagnose", title: "Periorbital Hematoma (Black Eye)" },
  { iso: "2026-08-15", cat: "Wellness & Research", mode: "wellness", title: "Vision Screening & the Eye Chart" },
  { iso: "2026-08-16", cat: "Wellness & Research", mode: "wellness", title: "Hearing Aids" },
  { iso: "2026-08-17", cat: "Degenerative/Chronic", mode: "diagnose", title: "Age-Related Macular Degeneration (AMD)" },
  { iso: "2026-08-18", cat: "Infectious", mode: "diagnose", title: "Hordeolum (Stye)" },
  { iso: "2026-08-19", cat: "Genetic/Congenital", mode: "diagnose", title: "Strabismus (Crossed Eyes)" },
  { iso: "2026-08-20", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Thyroid Eye Disease (Graves' Eye Disease)" },
  { iso: "2026-08-21", cat: "Acute/Traumatic", mode: "diagnose", title: "Tympanic Membrane Perforation (Ruptured Eardrum)" },
  { iso: "2026-08-22", cat: "Wellness & Research", mode: "wellness", title: "UV Protection & Sunglasses" },
  { iso: "2026-08-23", cat: "Wellness & Research", mode: "wellness", title: "Gene Therapy for Inherited Blindness" },
  { iso: "2026-08-24", cat: "Degenerative/Chronic", mode: "diagnose", title: "Diabetic Retinopathy" },
  { iso: "2026-08-25", cat: "Infectious", mode: "diagnose", title: "Otitis Externa (Swimmer's Ear)" },
  { iso: "2026-08-26", cat: "Genetic/Congenital", mode: "diagnose", title: "Nasolacrimal Duct Obstruction (Blocked Tear Duct)" },
  { iso: "2026-08-27", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Chalazion (Eyelid Cyst)" },
  { iso: "2026-08-28", cat: "Acute/Traumatic", mode: "diagnose", title: "Corneal Abrasion (Scratched Eye)" },
  { iso: "2026-08-29", cat: "Wellness & Research", mode: "wellness", title: "Earwax Care" },
  { iso: "2026-08-30", cat: "Wellness & Research", mode: "wellness", title: "Blue Light: What the Evidence Says" },
  { iso: "2026-08-31", cat: "Degenerative/Chronic", mode: "diagnose", title: "Presbyopia (Age-Related Farsightedness)" },
  { iso: "2026-09-01", cat: "Infectious", mode: "diagnose", title: "Urinary Tract Infection (UTI)" },
  { iso: "2026-09-02", cat: "Genetic/Congenital", mode: "diagnose", title: "Polycystic Kidney Disease (PKD)" },
  { iso: "2026-09-03", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Lupus Nephritis" },
  { iso: "2026-09-04", cat: "Acute/Traumatic", mode: "diagnose", title: "Kidney Stones" },
  { iso: "2026-09-05", cat: "Wellness & Research", mode: "wellness", title: "Hydration & Your Kidneys" },
  { iso: "2026-09-06", cat: "Wellness & Research", mode: "wellness", title: "Dialysis" },
  { iso: "2026-09-07", cat: "Degenerative/Chronic", mode: "diagnose", title: "Chronic Kidney Disease (CKD)" },
  { iso: "2026-09-08", cat: "Infectious", mode: "diagnose", title: "Pyelonephritis (Kidney Infection)" },
  { iso: "2026-09-09", cat: "Genetic/Congenital", mode: "diagnose", title: "Nocturnal Enuresis (Bedwetting)" },
  { iso: "2026-09-10", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "IgA Nephropathy (Berger's Disease)" },
  { iso: "2026-09-11", cat: "Acute/Traumatic", mode: "diagnose", title: "Acute Kidney Injury (AKI)" },
  { iso: "2026-09-12", cat: "Wellness & Research", mode: "wellness", title: "Preventing Kidney Stones" },
  { iso: "2026-09-13", cat: "Wellness & Research", mode: "wellness", title: "Kidney Transplantation" },
  { iso: "2026-09-14", cat: "Degenerative/Chronic", mode: "diagnose", title: "Benign Prostatic Hyperplasia (Enlarged Prostate)" },
  { iso: "2026-09-15", cat: "Infectious", mode: "diagnose", title: "Prostatitis" },
  { iso: "2026-09-16", cat: "Genetic/Congenital", mode: "diagnose", title: "Undescended Testicle (Cryptorchidism)" },
  { iso: "2026-09-17", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Interstitial Cystitis (Bladder Pain Syndrome)" },
  { iso: "2026-09-18", cat: "Acute/Traumatic", mode: "diagnose", title: "Acute Urinary Retention" },
  { iso: "2026-09-19", cat: "Wellness & Research", mode: "wellness", title: "PSA Screening — A Decision, Not a Default" },
  { iso: "2026-09-20", cat: "Wellness & Research", mode: "wellness", title: "Pig Kidneys and the Organ Shortage" },
  { iso: "2026-09-21", cat: "Degenerative/Chronic", mode: "diagnose", title: "Urinary Incontinence" },
  { iso: "2026-09-22", cat: "Infectious", mode: "diagnose", title: "Chlamydia" },
  { iso: "2026-09-23", cat: "Genetic/Congenital", mode: "diagnose", title: "Horseshoe Kidney" },
  { iso: "2026-09-24", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Nephrotic Syndrome" },
  { iso: "2026-09-25", cat: "Acute/Traumatic", mode: "diagnose", title: "Testicular Torsion" },
  { iso: "2026-09-26", cat: "Wellness & Research", mode: "wellness", title: "The Pelvic Floor" },
  { iso: "2026-09-27", cat: "Wellness & Research", mode: "wellness", title: "The Wearable Artificial Kidney" },
  { iso: "2026-09-28", cat: "Degenerative/Chronic", mode: "diagnose", title: "Prostate Cancer" },
  { iso: "2026-09-29", cat: "Infectious", mode: "diagnose", title: "Epididymitis" },
  { iso: "2026-09-30", cat: "Genetic/Congenital", mode: "diagnose", title: "Wilms' Tumour (Nephroblastoma)" },
  { iso: "2027-01-01", cat: "Acute/Traumatic", mode: "diagnose", title: "Stroke" },
  { iso: "2027-01-02", cat: "Wellness & Research", mode: "wellness", title: "Spotting a Stroke" },
  { iso: "2027-01-03", cat: "Wellness & Research", mode: "wellness", title: "Deep Brain Stimulation" },
  { iso: "2027-01-04", cat: "Degenerative/Chronic", mode: "diagnose", title: "Alzheimer's Disease" },
  { iso: "2027-01-05", cat: "Infectious", mode: "diagnose", title: "Meningitis" },
  { iso: "2027-01-06", cat: "Genetic/Congenital", mode: "diagnose", title: "Huntington's Disease" },
  { iso: "2027-01-07", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Multiple Sclerosis" },
  { iso: "2027-01-08", cat: "Acute/Traumatic", mode: "diagnose", title: "Concussion" },
  { iso: "2027-01-09", cat: "Wellness & Research", mode: "wellness", title: "Sleep and the Brain" },
  { iso: "2027-01-10", cat: "Wellness & Research", mode: "wellness", title: "The Blood-Brain Barrier" },
  { iso: "2027-01-11", cat: "Degenerative/Chronic", mode: "diagnose", title: "Parkinson's Disease" },
  { iso: "2027-01-12", cat: "Infectious", mode: "diagnose", title: "Encephalitis" },
  { iso: "2027-01-13", cat: "Genetic/Congenital", mode: "diagnose", title: "Cerebral Palsy" },
  { iso: "2027-01-14", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Bell's Palsy" },
  { iso: "2027-01-15", cat: "Acute/Traumatic", mode: "diagnose", title: "Transient Ischaemic Attack (Mini-Stroke)" },
  { iso: "2027-01-16", cat: "Wellness & Research", mode: "wellness", title: "Head Injuries and Getting Back to Sport" },
  { iso: "2027-01-17", cat: "Wellness & Research", mode: "wellness", title: "Brain-Computer Interfaces" },
  { iso: "2027-01-18", cat: "Degenerative/Chronic", mode: "diagnose", title: "Migraine" },
  { iso: "2027-01-19", cat: "Infectious", mode: "diagnose", title: "Tetanus" },
  { iso: "2027-01-20", cat: "Genetic/Congenital", mode: "diagnose", title: "Spina Bifida" },
  { iso: "2027-01-21", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Myasthenia Gravis" },
  { iso: "2027-01-22", cat: "Acute/Traumatic", mode: "diagnose", title: "Spinal Cord Injury" },
  { iso: "2027-01-23", cat: "Wellness & Research", mode: "wellness", title: "Winter, Light and Mood" },
  { iso: "2027-01-24", cat: "Wellness & Research", mode: "wellness", title: "How the Brain Cleans Itself" },
  { iso: "2027-01-25", cat: "Degenerative/Chronic", mode: "diagnose", title: "Epilepsy" },
  { iso: "2027-01-26", cat: "Infectious", mode: "diagnose", title: "Rabies" },
  { iso: "2027-01-27", cat: "Genetic/Congenital", mode: "diagnose", title: "Hydrocephalus" },
  { iso: "2027-01-28", cat: "Autoimmune/Inflammatory", mode: "diagnose", title: "Guillain-Barré Syndrome" },
  { iso: "2027-01-29", cat: "Acute/Traumatic", mode: "diagnose", title: "Subdural Haematoma" },
  { iso: "2027-01-30", cat: "Wellness & Research", mode: "wellness", title: "Looking After an Ageing Brain" },
  { iso: "2027-01-31", cat: "Wellness & Research", mode: "wellness", title: "Mapping the Brain" },
];

/** Authored days matching a category, oldest first. */
export const daysInCategory = (cat: Category): IndexedDay[] =>
  DAY_INDEX.filter((d) => d.cat === cat);

/** Is this exact calendar date authored? */
export const isAuthored = (iso: string): boolean =>
  DAY_INDEX.some((d) => d.iso === iso);

export const TOTAL_AUTHORED_DAYS = 92;
