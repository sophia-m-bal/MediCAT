// ANATOMY LABELING — August 2026 · 👁️ The Eyes & Ears
//
// @unreviewed — hotspot positions were placed by eye against the stylized
// render at public/organs/eyes-ears.png and are approximate; nudge x/y (each a
// 0..1 fraction of the image, from top-left) until each dot sits on its part.
// Part names/blurbs are anatomy facts and need the same clinician sign-off as
// the rest of the content (see CONTENT.md).
//
// Keep parts spatially separated so each has a distinct tap target.

export interface AnatomyPart {
  id: string;
  label: string;
  x: number; // 0..1 across the image
  y: number; // 0..1 down the image
  blurb: string;
}

export interface AnatomyDiagram {
  image: string;
  alt: string;
  parts: AnatomyPart[];
}

export const august2026Anatomy: AnatomyDiagram = {
  image: '/organs/eyes-ears.png',
  alt: 'Cross-section of an eye and an ear',
  parts: [
    // ── The eye (left; the front of the eye faces left) ──
    { id: 'cornea', label: 'Cornea', x: 0.115, y: 0.50,
      blurb: "The clear dome at the very front that does most of the eye's focusing." },
    { id: 'lens', label: 'Lens', x: 0.205, y: 0.505,
      blurb: 'Fine-tunes focus by changing shape; it stiffens with age (presbyopia).' },
    { id: 'retina', label: 'Retina', x: 0.35, y: 0.475,
      blurb: 'The light-sensitive lining at the back that turns light into nerve signals.' },
    { id: 'optic-nerve', label: 'Optic nerve', x: 0.43, y: 0.57,
      blurb: "The cable carrying the retina's signals to the brain." },
    // ── The ear (right) ──
    { id: 'pinna', label: 'Outer ear (pinna)', x: 0.60, y: 0.40,
      blurb: 'The visible flap that funnels sound into the ear canal.' },
    { id: 'ear-canal', label: 'Ear canal', x: 0.705, y: 0.53,
      blurb: 'The tube that carries sound inward to the eardrum.' },
    { id: 'cochlea', label: 'Cochlea', x: 0.85, y: 0.52,
      blurb: 'The snail-shaped organ that converts vibration into hearing signals.' },
  ],
};

export default august2026Anatomy;
