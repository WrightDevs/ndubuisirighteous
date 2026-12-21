---
name: ways-to-earn-bento
description: >-
  Build a clean, borderless four-card bento section (5/7 then 7/5 grid) with
  interactive Join pills, a photo card, a live Tip $5 chat counter, and an
  expandable fanned file stack. Use when building creator monetization, feature
  bento grids, or interactive product showcase sections.
---

# Ways to Earn Bento

A modern, quiet bento section with no borders, shadows, or divider lines. Uses `#ffffff` page background, `#f4f4f2` card fills, `#ff5b22` orange accent (`#ffe6dc` soft tint), and `Aspekta` at weight `550` for titles.

## Grid & Card Specifications

Centered headline (`clamp(32px, 4.4vw, 48px)`, `letter-spacing: -0.035em`) with a muted second line (`#77756f`). Four `24px`-rounded cards in a `5fr 7fr` grid (collapsing to `1fr` at `max-width: 820px`):

1. **Members**: Two white rows (`16px` radius) with initials avatar, name/category, and black `Join` pill. Second row is offset right (`margin-left: 32px`). Clicking `Join` toggles `aria-pressed` and switches to soft orange `Joined`.
2. **Community**: Full-bleed photo with a bottom dark gradient overlay (`linear-gradient(180deg, transparent 50%, rgba(0,0,0,.6))`) and white title/subtitle anchored at the bottom.
3. **Tips**: Chat feed with top fade mask (`mask-image`) and an orange `Tip $5` pill button with a coin SVG icon. Each click appends an orange tip bubble (`+$5 tip · $<total> today`) and keeps only the last 4 messages.
4. **Sell files**: Interactive card (`role="button"`, `tabindex="0"`, `aria-expanded`) with three white file sheets fanned and clipped at the bottom edge, including a dark price pill on the center sheet. Hover, tap, `Enter`, or `Space` spreads the fan.

## Rules

- No focus outlines (`outline: none`).
- Stop all transitions and animations when `prefers-reduced-motion: reduce` is active.

## Reference Implementation

Read the full standalone HTML/CSS/JS source before adapting to the target project's framework, tokens, and file structure:

- [ways-to-earn.html](./references/ways-to-earn.html)
