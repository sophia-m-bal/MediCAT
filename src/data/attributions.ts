// src/data/attributions.ts
// Image attribution registry. CC BY requires attribution wherever an image
// appears (or on a credits page linked from it), so anything that displays a
// sourced figure looks it up here by `id` and renders the credit. Adding a
// figure here — not hardcoding a string in a component — is what lets a credits
// page build itself. See ANATOMY-SOURCES.md for the full sourcing notes.

export interface Attribution {
  id: string;
  figure: string;   // e.g. "14.15"
  title: string;    // e.g. "Structure of the Eye"
  author: string;   // e.g. "OpenStax"
  source: string;   // human-readable source, e.g. "Anatomy and Physiology (1e)"
  license: string;  // e.g. "CC BY 4.0"
  url: string;
  modified?: string; // what we changed, if anything (CC BY requires noting it)
}

// All OpenStax Anatomy & Physiology 1e (CC BY). The 2e is CC BY-NC-SA — do not
// use it for a paid tier. See ANATOMY-SOURCES.md for why.
export const attributions: Attribution[] = [
  { id: 'eye-structure', figure: '14.15', title: 'Structure of the Eye',
    author: 'OpenStax', source: 'Anatomy and Physiology (1e)', license: 'CC BY 4.0',
    url: 'https://openstax.org/details/books/anatomy-and-physiology',
    modified: 'Recoloured and relabelled' },
  { id: 'ear-structure', figure: '14.5', title: 'The Structures of the Ear',
    author: 'OpenStax', source: 'Anatomy and Physiology (1e)', license: 'CC BY 4.0',
    url: 'https://openstax.org/details/books/anatomy-and-physiology',
    modified: 'Recoloured and relabelled' },

  // Sourced for upcoming games (Histology Hero, Transmission Trace) and later
  // days; add `modified` and wire them in as each is restyled and used.
  { id: 'cochlea-cross-section', figure: '14.7', title: 'Cochlea (cross-section)',
    author: 'OpenStax', source: 'Anatomy and Physiology (1e)', license: 'CC BY 4.0',
    url: 'https://openstax.org/details/books/anatomy-and-physiology' },
  { id: 'sound-waves-ear', figure: '14.6', title: 'Sound Waves and the Ear',
    author: 'OpenStax', source: 'Anatomy and Physiology (1e)', license: 'CC BY 4.0',
    url: 'https://openstax.org/details/books/anatomy-and-physiology' },
  { id: 'optic-nerve-tract', figure: '12.5', title: 'Optic Nerve vs Optic Tract',
    author: 'OpenStax', source: 'Anatomy and Physiology (1e)', license: 'CC BY 4.0',
    url: 'https://openstax.org/details/books/anatomy-and-physiology' },
  { id: 'extraocular-muscles', figure: '14.14', title: 'Extraocular Muscles',
    author: 'OpenStax', source: 'Anatomy and Physiology (1e)', license: 'CC BY 4.0',
    url: 'https://openstax.org/details/books/anatomy-and-physiology' },
  { id: 'eye-in-orbit', figure: '14.13', title: 'Eye in the Orbit',
    author: 'OpenStax', source: 'Anatomy and Physiology (1e)', license: 'CC BY 4.0',
    url: 'https://openstax.org/details/books/anatomy-and-physiology' },
];

/** Look up a single attribution by id. */
export const attributionById = (id: string): Attribution | undefined =>
  attributions.find((a) => a.id === id);

/** A one-line credit, e.g. for rendering under an image. */
export const creditLine = (a: Attribution): string =>
  `${a.modified ? 'Modified from ' : ''}"${a.title}" (fig. ${a.figure}) by ${a.author} — ${a.license}`;
