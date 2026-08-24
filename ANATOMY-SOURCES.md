# Anatomy Artwork — Sourcing & Attribution

Verified 12 Aug 2026. Everything below is **CC BY** — free to use commercially,
including in a paid subscription product, provided you display attribution.

---

## ⚠️ Read this before downloading anything

**On AnatomyTOOL, the "no labels" versions often carry a DIFFERENT, more
restrictive licence than the "English labels" versions of the same figure.**

The unlabelled copies are frequently derivative works — someone else stripped
the labels and re-uploaded under their own terms. Confirmed example: *fig. 7.4
Anterior View Skull — no labels* is **CC BY-NC-ND**, because it came via
*Advanced Anatomy 2nd Ed.* rather than from OpenStax directly. NonCommercial
alone would disqualify it for MediCAT; NoDerivatives would also forbid the
recolouring you want to do.

**Always take the "English labels" version and remove the labels yourself.**
That version is OpenStax's own upload and is CC BY.

**Also: use the 1st edition, not 2e.** OpenStax *Anatomy & Physiology* 1e is
CC BY. *Anatomy & Physiology 2e* is **CC BY-NC-SA** — NonCommercial kills it for
a paid tier, and ShareAlike would force your own content under the same licence.
Same diagrams, incompatible terms. Every figure below is from 1e.

---

## Core figures — the two you need first

### Eye

**OpenStax AnatPhys fig. 14.15 — Structure of the Eye**
`https://anatomytool.org/content/openstax-anatphys-fig1415-structure-eye-english-labels`

Licence: **CC BY**. Peer-reviewed by AnatomyTOOL at Leiden UMC — 8/10 for
anatomical correctness, 8/10 educational quality, 8/10 aesthetic quality. Shows
the three tunics, anterior and posterior chambers, cornea, iris, lens, ciliary
body, retina and fovea. This covers every hotspot in `anatomyLabeling-2026-08.ts`
except the macula, which sits at the fovea.

### Ear

**OpenStax AnatPhys fig. 14.5 — The Structures of the Ear**
`https://anatomytool.org/content/openstax-anatphys-fig145-structures-ear-english-labels`

Licence: **CC BY**. External ear (auricle, canal, tympanic membrane), middle ear
(ossicles, Eustachian tube), inner ear (cochlea, vestibule). Matches all ten ear
hotspots.

---

## Figures that unblock the other games

| Figure | Use | URL slug on anatomytool.org |
|---|---|---|
| **14.7 — Cochlea (cross-section)** | **Histology Hero.** Organ of Corti, hair cells, basilar membrane, the three scalae. This is the tissue-level image you were missing. | `openstax-anatphys-fig147-cochlea-english-labels` |
| **14.6 — Sound Waves and the Ear** | **Transmission Trace.** Already drawn as a pathway: drum → malleus → incus → stapes → oval window → cochlear fluid. | `openstax-anatphys-fig146-sound-waves-and-ear-english-labels` |
| **12.5 — Optic Nerve vs Optic Tract** | **Transmission Trace**, light pathway. Retina → optic nerve → chiasm → tract. | `openstax-anatphys-fig125-optic-nerve-vs-optic-tract-english-labels` |
| **14.10 — Frequency Coding in the Cochlea** | Aug 8, noise-induced hearing loss — shows why high frequencies go first. | `openstax-anatphys-fig1410-frequency-coding-cochlea-english-labels` |
| **14.14 — Extraocular Muscles** | Aug 19, strabismus. The six muscles that steer the eye. | `openstax-anatphys-fig1414-extraocular-muscles-english-labels` |
| **14.13 — Eye in the Orbit** | Aug 20, thyroid eye disease — the socket the eye is pushed out of. | `openstax-anatphys-fig1413-eye-orbit-english-labels` |
| **14.11 — Maculae and Equilibrium** | Aug 11 vestibular content (Year 2 labyrinthitis). | `openstax-anatphys-fig1411-maculae-and-equilibrium-english-labels` |

All CC BY, all OpenStax 1e.

**Also worth knowing:** Blausen Medical's *Anatomy of the internal ear* (Blausen
0329) is indexed alongside these and is CC BY 3.0 — professional medical
illustration, also commercially usable. A good fallback if an OpenStax figure
doesn't restyle well.

---

## Attribution strings — paste these into your credits page

CC BY requires attribution wherever the image appears, or on a credits page
linked from it. These are the exact strings AnatomyTOOL supplies:

> "OpenStax AnatPhys fig.14.15 - Structure of the Eye" by OpenStax, license:
> CC BY. Source: book 'Anatomy and Physiology',
> https://openstax.org/details/books/anatomy-and-physiology

> "OpenStax AnatPhys fig.14.5 - The Structures of the Ear" by OpenStax, license:
> CC BY. Source: book 'Anatomy and Physiology',
> https://openstax.org/details/books/anatomy-and-physiology

Replace the figure number and title for each additional image. If you modify a
figure — and you will, since you're recolouring and stripping labels — say so:

> Modified from "OpenStax AnatPhys fig.14.15 - Structure of the Eye" by
> OpenStax, CC BY. Recoloured and relabelled.

Keep these in a data file rather than hardcoding them, so the credits page
builds itself as you add figures — see `src/data/attributions.ts`.

---

## The restyling workflow

Per diagram, roughly an hour. None of it requires drawing.

1. **Download the SVG** if offered; otherwise the largest PNG. SVG stays sharp
   and is editable as text.
2. **Recolour.** Open in Figma (free) or Inkscape, select by colour, swap to your
   palette — navy `#0F172A`, mint `#34D399`, gold `#FBBF24`, orange `#EA580C`.
   For a simple SVG you can often just find-and-replace the hex values in a text
   editor.
3. **Delete their labels and leader lines.** Your game places labels from the
   hotspot data instead.
4. **Note the new dimensions**, then remap the `x`/`y` values in
   `src/data/anatomyLabeling/2026-08.ts`. That file's hotspot list, hints and
   `confusedWith` pairings all survive unchanged — only the coordinates move,
   and the `svg` path and `viewBox` point at your restyled file.
5. **Add the attribution entry** in `src/data/attributions.ts`.

Doing all twelve months' diagrams in one pass with the same palette is what
makes them look like a set rather than a collection.

---

## Discard

`public/anatomy/eye-cross-section.svg` and `ear-cross-section.svg` — generated
from computed geometry without a renderer available, never visually checked, and
confirmed poor. (These were never committed to this repo, so there is nothing to
delete here.) Only `src/data/anatomyLabeling/2026-08.ts` survives from that
attempt, and only the coordinates in it need changing.
