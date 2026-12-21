---
name: lakeside-cabins-hero
description: >-
  Build an editorial lakeside cabin hero section ("Wildwood") with Instrument
  Serif and Aspekta typography, procedural painted SVG foliage (feTurbulence +
  feDisplacementMap), interactive falling leaves and flying birds, pointer
  parallax, and an expandable date-picker card. Use when building editorial,
  nature-inspired, or hospitality hero sections.
---

# Lakeside Cabins Hero

A full-viewport editorial hero section on warm paper (`#ece9e2`) with black ink (`#141412`), `Instrument Serif` display/stat typography, `Aspekta` UI text, a pale blue-green lake strip (`#c6dbd4`) with drifting white ripples, and procedurally painted interactive SVG plants.

## Visual & Structural Layout

- **Top bar**: Brand name (`Wildwood`) in `Instrument Serif` on the left (no icon); navigation links (`Cabins`, `The lake`, `Getting here`) on the right. On phones (`<= 640px`), show only the last nav link.
- **Centered Hero**:
  - Eyebrow with a `6px` green dot (`#5c7a3a`).
  - Uppercase `Instrument Serif` headline (`clamp(44px, 6vw, 82px)`, `line-height: .9`) with italic lowercase `<em>` accent.
  - Two inline `Instrument Serif` stats with muted uppercase labels (`From $90 a night`, `Drive 2 hrs from the city`); stacked on phones.
  - Black pill CTA (`Check dates`) with rotating chevron and `#2f4a2a` held state.
- **Painted SVG Foliage & Lake**:
  - Lake strip (`--lakeH`) at the bottom with three thin white `.ripple` lines drifting horizontally.
  - Procedural SVG bushes (moss, sage, rust) from seeded random ellipses/circles and pine trees from jagged polygons, shaded top-left to bottom-right.
  - Two SVG filters (`#paint` for bushes, `#paintFine` for pines) using `feTurbulence`, `feDisplacementMap`, and multiply-blended mottle/streak textures.
  - Two ambient birds drifting across the sky.

## Interactive Behavior & Rules

- **Plant buttons**: Each plant is a `<button>` that shakes on click. Bushes drop 7 fluttering leaves that fade out; pines launch a flapping bird along a quadratic Bezier curve.
- **Parallax**: On mouse `pointermove`, update `--px` on `.hero` to shift plants horizontally by `--d` depth multipliers.
- **Date picker panel**: Clicking `Check dates` toggles a rounded card (`#faf9f5`, `1px solid #d9d5cc`) with four Fridays (one disabled/full). Selecting a date updates the note and changes the CTA to `Hold <date>`, then `Held for you`. `Escape` or outside `pointerdown` closes the card.
- **Rules**: No gradients or glows, no focus outlines, intro grow/fade-up animations on load, and stop all motion under `prefers-reduced-motion: reduce`.

## Reference Implementation

Read the full standalone HTML/CSS/JS source before adapting to the target project's framework, tokens, and file structure:

- [wildwood-hero.html](./references/wildwood-hero.html)
