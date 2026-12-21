---
name: loading-pills
description: >-
  Build eight interactive dark loading pill buttons with custom SVG/CSS
  animations (pixel wave, upload orbit, paper plane, voice bars, hourglass,
  sync arrows, drafting page, download progress ring) and click-to-complete
  green checkmark states. Use when creating status pills, progress indicators,
  or animated loading buttons.
---

# Loading Pills

A set of eight near-black (`#1b1b1d`), fully rounded (`92px` tall) interactive loading pill buttons arranged in two `340px` columns on a `#f2f2f4` background, using the Aspekta variable font.

## Icon Specifications (44px)

1. **Loading**: 5x5 grid of amber squares (`#ffa630` / `#ffd27a`) with corners removed, lit by a diagonal wave (`--d` delay).
2. **Uploading**: Thin ring with a spinning white arc and an up arrow sliding upward inside a circular `clipPath`.
3. **Sending**: White paper plane that bobs slightly with three speed lines (`streak`) sliding out behind it.
4. **Transcribing**: Five rounded vertical bars rising and falling like a voice level.
5. **Exporting**: Hourglass with amber sand draining from top to bottom, followed by a 180-degree flip.
6. **Syncing**: Two curved arrows rotating 180 degrees with an ease-in-out curve.
7. **Drafting**: Page outline where four text lines scale in one by one, then fade.
8. **Downloading**: Progress ring with tabular-numeral percentage (`font-variant-numeric: tabular-nums`) counted up in JS with small random stalls.

## Behavior & Accessibility

- **Toggle state**: Tapping a pill blurs/shrinks the loader out, pops in a green checkmark circle (`#30d158`) with a drawn-in tick, swaps the label to the finished word (`Loaded`, `Uploaded`, `Sent`, `Transcribed`, `Exported`, `Synced`, `Draft ready`, `Downloaded`), and fades out the three animated dots. Tapping again restarts the loader (resetting the download ring to `0`).
- **Accessibility**: Maintain `aria-pressed` on each button and announce state changes in a polite `aria-live="polite"` region.
- **Feedback & Motion**: Press scales to `0.97`. No focus outlines (`outline: none`); keyboard `:focus-visible` lightens the pill (`#2a2a2d`). Under `prefers-reduced-motion: reduce`, stop all animations and display a static frame for each icon.
- **Responsive**: Collapse to one column (`max-width: 760px`) with `78px` tall pills and `22px` labels.

## Reference Implementation

Read the full standalone HTML/CSS/JS source before adapting to the target project's framework, tokens, and file structure:

- [loading-pills.html](./references/loading-pills.html)
