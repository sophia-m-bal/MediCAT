// ANATOMY LABELING — August 2026 · 👁️ The Eyes & Ears
//
// @unreviewed — clinician sign-off required before launch (see CONTENT.md).
// Artwork lives at:  public/anatomy/eye-cross-section.svg
//                    public/anatomy/ear-cross-section.svg
//
// ───────────────────────────────────────────────────────────────────────────
// HOW THIS WORKS
//
// Both SVGs use an 820×600 viewBox. Every `x`/`y` below is in THAT coordinate
// space, not screen pixels — scale them with the SVG and the hotspots follow.
// The shipped SVGs already draw numbered pins and leader lines; for the game,
// hide the `.lbl` text via CSS and let the player drag the names on instead:
//
//     .anatomy-game svg .lbl,
//     .anatomy-game svg .lead { display: none; }
//
// The SVGs theme through CSS custom properties, so they follow the month:
//     --anat-line   outlines and text      (default #0F172A)
//     --anat-fill   tissue                 (default #E7EDEA)
//     --anat-clear  fluid / transparent    (default #DCE9F2)
//     --anat-accent ossicles, macula       (default #34D399)
//     --anat-nerve  nerves                 (default #FBBF24)
//
// ⚠️ ARTWORK: the original computed-geometry SVGs were discarded (confirmed
// poor). Real artwork comes from OpenStax Anatomy & Physiology 1e (CC BY) —
// eye = fig. 14.15, ear = fig. 14.5 — recoloured and relabelled per
// ANATOMY-SOURCES.md. When you drop the restyled SVGs into public/anatomy/,
// update each diagram's `svg` path + `viewBox` and REMAP the x/y coordinates
// below to the new art (the labels, hints and confusedWith pairings all stay).
// Attribution is mandatory (CC BY): each diagram's `attributionId` points at an
// entry in src/data/attributions.ts, which the game renders under the image.
// ───────────────────────────────────────────────────────────────────────────

export type Hotspot = {
  id: string;
  label: string;          // the draggable answer
  x: number;              // viewBox coords, 820×600
  y: number;
  hint: string;           // shown on request or after a miss
  confusedWith?: string;  // the part players most often mistake it for
};

export type AnatomyDiagram = {
  title: string;
  svg: string;
  viewBox: [number, number, number, number];
  hotspots: Hotspot[];
  attributionId?: string; // -> src/data/attributions.ts (CC BY credit)
};

export const eyeDiagram: AnatomyDiagram = {
  title: "The Eye — horizontal section",
  svg: "/anatomy/eye-cross-section.svg",
  viewBox: [0, 0, 820, 600],
  attributionId: "eye-structure",
  hotspots: [
    { id: "cornea", label: "Cornea", x: 206, y: 300,
      hint: "The clear dome at the very front. No blood supply — it takes oxygen from the air.",
      confusedWith: "Lens" },
    { id: "iris", label: "Iris", x: 300, y: 196,
      hint: "The coloured ring. It's a muscle, and it sets how much light gets in." },
    { id: "pupil", label: "Pupil", x: 300, y: 300,
      hint: "Not a structure at all — it's the hole in the middle of the iris.",
      confusedWith: "Iris" },
    { id: "lens", label: "Lens", x: 352, y: 300,
      hint: "Sits behind the iris and changes shape to focus. Clouding here is a cataract.",
      confusedWith: "Cornea" },
    { id: "ciliary", label: "Ciliary body", x: 292, y: 166,
      hint: "The ring of muscle that squeezes the lens into shape, and makes the fluid inside the eye." },
    { id: "vitreous", label: "Vitreous", x: 460, y: 300,
      hint: "The clear gel filling most of the globe. Floaters drift in here." },
    { id: "retina", label: "Retina", x: 600, y: 236,
      hint: "The light-sensing layer lining the back. Developmentally it's part of the brain." },
    { id: "macula", label: "Macula", x: 590, y: 258,
      hint: "The small central patch that does sharp detail. This is what fails in AMD.",
      confusedWith: "Retina" },
    { id: "optic-nerve", label: "Optic nerve", x: 700, y: 288,
      hint: "The cable to the brain. Where it leaves, there are no photoreceptors — your blind spot." },
    { id: "sclera", label: "Sclera", x: 480, y: 110,
      hint: "The tough white outer wall." },
  ],
};

export const earDiagram: AnatomyDiagram = {
  title: "The Ear — coronal section",
  svg: "/anatomy/ear-cross-section.svg",
  viewBox: [0, 0, 820, 600],
  attributionId: "ear-structure",
  hotspots: [
    { id: "pinna", label: "Pinna (auricle)", x: 116, y: 200,
      hint: "The visible part. Its folds help you tell whether a sound came from above or below." },
    { id: "canal", label: "Ear canal", x: 232, y: 300,
      hint: "Self-cleaning: the skin migrates outward carrying wax with it. Swimmer's ear happens here.",
      confusedWith: "Eustachian tube" },
    { id: "eardrum", label: "Eardrum", x: 327, y: 300,
      hint: "The taut membrane that vibrates. A middle ear infection builds up behind it." },
    { id: "malleus", label: "Malleus", x: 344, y: 278,
      hint: "First of the three bones, attached to the eardrum. Named for a hammer.",
      confusedWith: "Incus" },
    { id: "incus", label: "Incus", x: 374, y: 266,
      hint: "The middle bone, named for an anvil.",
      confusedWith: "Malleus" },
    { id: "stapes", label: "Stapes", x: 404, y: 286,
      hint: "The smallest bone in the body — about the size of a grain of rice.",
      confusedWith: "Incus" },
    { id: "semicircular", label: "Semicircular canals", x: 536, y: 212,
      hint: "Three fluid loops at right angles to each other. Balance, not hearing.",
      confusedWith: "Cochlea" },
    { id: "cochlea", label: "Cochlea", x: 540, y: 356,
      hint: "The spiral. Different frequencies register at different points along its length.",
      confusedWith: "Semicircular canals" },
    { id: "auditory-nerve", label: "Auditory nerve", x: 678, y: 400,
      hint: "Carries signals to the brain. A cochlear implant stimulates this directly." },
    { id: "eustachian", label: "Eustachian tube", x: 466, y: 436,
      hint: "Drains the middle ear into the back of the nose. Shorter and flatter in children.",
      confusedWith: "Ear canal" },
  ],
};

export const august2026Anatomy: AnatomyDiagram[] = [eyeDiagram, earDiagram];
export default august2026Anatomy;
