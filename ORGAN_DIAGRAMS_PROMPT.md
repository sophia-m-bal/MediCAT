# Organ Diagram — Image Generator Prompt

Goal: 12 cute, squishy organ-system illustrations that look like a matched set,
are anatomically recognizable, and drop cleanly into the dashboard's diagram box.

## How to get a consistent set (do this)

1. **Keep the STYLE block identical for all 12** — only change the `SUBJECT` line.
2. **Generate #1 first** (e.g. the heart). Once you like it, use it as a **style
   reference image** (or reuse the **same seed**) for the other 11 so the look
   matches. Most tools (Midjourney `--sref`, DALL·E "in the same style",
   Firefly reference image) support this.
3. **Square 1:1**, transparent background, centered with padding.
4. **No text in the image** — AI-rendered labels come out garbled; the app adds
   its own labels if needed.

## The STYLE block (paste for every image, unchanged)

```
A cute, squishy 3D illustration of {SUBJECT}, in a soft claymation / plush-jelly
style: rounded chubby forms with a smooth satin surface and a gentle glossy
highlight, soft studio lighting from the top-left, subtle soft contact shadow.
Friendly "kawaii medical" aesthetic — simplified and tidy but still
anatomically recognizable. Soft pastel color palette. A single centered subject,
three-quarter front view, floating. Clean fully TRANSPARENT background (PNG),
with generous even padding so the whole subject sits inside the frame with margin
on all sides. Square 1:1 composition, ~1024x1024, high detail, crisp edges.
No text, no labels, no letters, no numbers, no watermark, no border, no grid.
```

**Negative prompt / avoid:** `text, labels, letters, numbers, watermark, signature,
photorealistic, realistic gore, blood splatter, scary, dark background, harsh
shadows, multiple scattered objects, cropped, cut off at edges, busy background`

## The 12 SUBJECT lines + save-as filename

| # | `{SUBJECT}` to paste | Save as |
|---|---|---|
| 1 | a human **brain** (cerebrum, gentle folds/gyri visible) | `brain.png` |
| 2 | a human **heart** with the main vessels (aorta and arteries) | `heart.png` |
| 3 | a **digestive system**: a rounded stomach connected to neat coiled intestines | `gut.png` |
| 4 | a pair of **lungs** with a little branching bronchial tree | `lungs.png` |
| 5 | a small **cross-section block of skin** showing the layers (epidermis, dermis, fatty hypodermis) with one hair follicle | `skin.png` |
| 6 | a friendly cluster of **blood cells** — a few round red blood cells, one white blood cell, and tiny platelets | `blood.png` |
| 7 | a **bone-and-muscle pair**: an upper-arm bone wrapped by a rounded flexing muscle | `muscles-bones.png` |
| 8 | an **eyeball and an ear** together as a pair | `eyes-ears.png` |
| 9 | a pair of bean-shaped **kidneys** with short ureters | `kidneys.png` |
| 10 | a cheerful **immune cell**: a rounded white blood cell with a couple of Y-shaped antibodies beside it | `immune.png` |
| 11 | a **thyroid gland** (butterfly-shaped) with a few sparkles to suggest hormones | `endocrine.png` |
| 12 | a **liver** (large smooth lobed organ) with a small gallbladder tucked beneath | `liver.png` |

## Consistency checklist (before saving each)

- [ ] Same style, lighting direction, and pastel palette as the rest.
- [ ] Single subject, centered, fully inside the frame (nothing cut off).
- [ ] Transparent background (PNG).
- [ ] No text anywhere in the image.
- [ ] Square (1:1).

## Where they go

Save each PNG with the exact filename above into
`medicat-app/public/organs/`. The dashboard picks them up automatically —
no code changes needed.
