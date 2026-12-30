// ANATOMY LABELING — January 2027 · 🧠 The Brain & Mind
//
// SAVE THIS AS:  src/data/anatomyLabeling/2027-01.ts
//
// ─────────────────────────────────────────────────────────────────────────────
// ⚠️ COORDINATES ARE NOT SET YET — THIS IS DELIBERATE
//
// Every `x`/`y` below is null. They cannot be filled in until the figure is
// downloaded and its dimensions are known, and guessing them would produce
// hotspots that sit in the wrong place — which is worse than none at all.
//
// Fill them in once, with the image open, by hovering and reading off pixel
// positions. It takes about ten minutes per diagram. Everything else in this
// file — the structures, the hints, the `confusedWith` pairings — is the part
// that took thought, and none of it changes when the artwork does.
//
// See ANATOMY-SOURCES.md for the restyling workflow.
// ─────────────────────────────────────────────────────────────────────────────
//
// ── SOURCE FIGURES (verified 2026-12-28) ────────────────────────────────────
//
// Both from OpenStax Anatomy & Physiology, licence CC BY — free to use
// commercially, including behind a paid tier, with attribution.
//
//   fig. 13.7 — Lobes of the Cerebral Cortex
//   anatomytool.org/content/openstax-anatphys-fig137-lobes-cerebral-cortexn-english-labels
//
//   fig. 13.6 — The Cerebrum
//   anatomytool.org/node/58563
//
// Also CC BY and usable if those don't restyle well:
//   Blausen 0111 — Brain lobes (lateral view), CC BY
//   Blausen 0102 — Regions of the cerebral cortex, CC BY
//   Sobotta 1909 fig. 628 — public domain, if a vintage look is ever wanted
//
// ⚠️ THE TRAP, AGAIN. AnatomyTOOL search results mix licences freely. The
// "U.Br.Columbia" brain drawings sit directly alongside the OpenStax ones and
// are CC BY-NC-SA — NonCommercial, which disqualifies them for a paid tier,
// and ShareAlike, which would force our own content under the same licence.
// Check the licence line on every single figure. Do not assume it from the
// neighbours in the list.
//
// Attribution string to display (AnatomyTOOL's own wording):
//   "OpenStax AnatPhys fig.13.7 - Lobes of Cerebral Cortex" by OpenStax,
//   licence: CC BY. Source: book 'Anatomy and Physiology',
//   https://openstax.org/details/books/anatomy-and-physiology
//   — add "Modified: recoloured and relabelled." once restyled.
// ─────────────────────────────────────────────────────────────────────────────

export type Hotspot = {
  id: string;
  label: string;          // the draggable answer
  x: number | null;       // set once the figure is in place
  y: number | null;
  hint: string;
  confusedWith?: string;  // the part players most often mistake it for
  relatedDay?: string;    // a January case this structure explains
};

export type AnatomyDiagram = {
  title: string;
  svg: string;
  viewBox: [number, number, number, number] | null;
  attribution: string;
  hotspots: Hotspot[];
};

// ═══════════════════════════════════════════════════════════════════════════
// DIAGRAM 1 — Lateral view: lobes and landmarks
// ═══════════════════════════════════════════════════════════════════════════

export const lateralDiagram: AnatomyDiagram = {
  title: "The Brain — from the side",
  svg: "/anatomy/brain-lateral.svg", // place the restyled figure here
  viewBox: null,
  attribution:
    "Modified from \"OpenStax AnatPhys fig.13.7 - Lobes of Cerebral Cortex\" by OpenStax, CC BY. Recoloured and relabelled.",
  hotspots: [
    {
      id: "frontal", label: "Frontal lobe", x: null, y: null,
      hint: "Planning, judgment, personality and the command to move. The part an iron bar went through in 1848 and changed how Phineas Gage behaved.",
      confusedWith: "Parietal lobe",
    },
    {
      id: "parietal", label: "Parietal lobe", x: null, y: null,
      hint: "Touch, temperature, and knowing where your body is in space without looking.",
      confusedWith: "Frontal lobe",
    },
    {
      id: "temporal", label: "Temporal lobe", x: null, y: null,
      hint: "Hearing and language comprehension. The hippocampus sits underneath it — which is why memory fails early in Alzheimer's.",
      relatedDay: "2027-01-04",
    },
    {
      id: "occipital", label: "Occipital lobe", x: null, y: null,
      hint: "Vision, and nothing else. Terry Pratchett's rare form of Alzheimer's began here, so he lost the ability to make sense of what he saw before he lost memory.",
      relatedDay: "2027-01-04",
    },
    {
      id: "cerebellum", label: "Cerebellum", x: null, y: null,
      hint: "The small folded structure underneath at the back. Coordination, balance and timing — it doesn't start movements, it makes them smooth.",
      confusedWith: "Occipital lobe",
    },
    {
      id: "brainstem", label: "Brainstem", x: null, y: null,
      hint: "Breathing, heart rate and consciousness itself. Small, buried, and the reason a stroke here is so much more dangerous than one higher up.",
      relatedDay: "2027-01-01",
    },
    {
      id: "motor-cortex", label: "Primary motor cortex", x: null, y: null,
      hint: "The strip just in front of the central groove. Penfield mapped it in awake patients and found a body laid out along it, with enormous hands and lips.",
      confusedWith: "Primary somatosensory cortex",
    },
    {
      id: "sensory-cortex", label: "Primary somatosensory cortex", x: null, y: null,
      hint: "The strip just behind the central groove — the mirror of the motor strip, but for sensation rather than movement.",
      confusedWith: "Primary motor cortex",
    },
    {
      id: "central-sulcus", label: "Central sulcus", x: null, y: null,
      hint: "The deep groove separating movement in front from sensation behind. One of the few landmarks you can find on any brain.",
    },
    {
      id: "broca", label: "Broca's area", x: null, y: null,
      hint: "Speech production, usually on the left. Broca found it in 1861 in a patient who understood everything and could say one syllable. Damage here is why a stroke slurs or stops speech.",
      relatedDay: "2027-01-01",
    },
  ],
};

// ═══════════════════════════════════════════════════════════════════════════
// DIAGRAM 2 — Midline view: deep structures
// ═══════════════════════════════════════════════════════════════════════════

export const midlineDiagram: AnatomyDiagram = {
  title: "The Brain — cut down the middle",
  svg: "/anatomy/brain-midline.svg",
  viewBox: null,
  attribution:
    "Modified from \"OpenStax AnatPhys fig.13.6 - The Cerebrum\" by OpenStax, CC BY. Recoloured and relabelled.",
  hotspots: [
    {
      id: "corpus-callosum", label: "Corpus callosum", x: null, y: null,
      hint: "The thick bridge of fibres joining the two hemispheres. Cutting it was once a treatment for severe epilepsy, and the patients who had it taught us how much each half can do alone.",
      relatedDay: "2027-01-25",
    },
    {
      id: "thalamus", label: "Thalamus", x: null, y: null,
      hint: "Almost everything coming into the brain passes through here first and is routed onward. A relay station, sitting right in the middle.",
      confusedWith: "Hypothalamus",
    },
    {
      id: "hypothalamus", label: "Hypothalamus", x: null, y: null,
      hint: "Tiny, just below the thalamus, and in charge of temperature, hunger, thirst and the body clock that winter light disrupts.",
      confusedWith: "Thalamus",
      relatedDay: "2027-01-23",
    },
    {
      id: "pituitary", label: "Pituitary gland", x: null, y: null,
      hint: "Hanging below the hypothalamus on a stalk. It takes orders from above and sends hormones to the rest of the body.",
      confusedWith: "Hypothalamus",
    },
    {
      id: "midbrain", label: "Midbrain", x: null, y: null,
      hint: "The top section of the brainstem. The cells that die in Parkinson's disease sit here, in a dark-pigmented band.",
      relatedDay: "2027-01-11",
    },
    {
      id: "pons", label: "Pons", x: null, y: null,
      hint: "The bulge in the middle of the brainstem. A stroke here can leave someone fully conscious and unable to move anything but their eyes.",
      confusedWith: "Medulla oblongata",
      relatedDay: "2027-01-01",
    },
    {
      id: "medulla", label: "Medulla oblongata", x: null, y: null,
      hint: "The lowest part, continuous with the spinal cord. It runs breathing and heart rate without ever asking permission.",
      confusedWith: "Pons",
    },
    {
      id: "ventricle", label: "Lateral ventricle", x: null, y: null,
      hint: "One of the fluid-filled chambers inside the brain. When the fluid can't drain, these enlarge and the pressure rises — which in a baby pushes the whole skull outward.",
      relatedDay: "2027-01-27",
    },
    {
      id: "cerebellum-mid", label: "Cerebellum", x: null, y: null,
      hint: "Seen from the middle, its folds are finer and more regular than the cortex above — densely packed enough to hold most of the brain's neurons in a fraction of its volume.",
    },
    {
      id: "spinal-cord", label: "Spinal cord", x: null, y: null,
      hint: "Where the brainstem becomes the cable to the body. Everything below the point it is damaged is cut off, which is why injuries here are described by level.",
      relatedDay: "2027-01-22",
    },
  ],
};

export const january2027Anatomy = [lateralDiagram, midlineDiagram];
export default january2027Anatomy;
