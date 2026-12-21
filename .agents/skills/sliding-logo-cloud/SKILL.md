---
name: sliding-logo-cloud
description: >-
  Build a clean, light three-row infinite sliding logo cloud marquee with
  alternating directions, edge fade mask-image gradients, pause-on-hover/press,
  and a reduced-motion wrapped fallback. Use when building customer logo
  clouds, partner marquees, or social-proof sections.
---

# Sliding Logo Cloud

A light, centered logo cloud section using `Inter Tight` for UI copy and seven distinct Google Fonts (`Sora`, `Space Grotesk`, `DM Serif Display`, `Syne`, `Fraunces`, `Outfit`, `JetBrains Mono`) for fictional SVG + wordmark logos.

## Design & Layout

- **Tokens**: Background `#fcfbfa`, heading `#16161a`, muted text `#6f6f76`, logo default `#9a9aa0`, logo hover `#16161a`, gap `56px`.
- **Header**: Centered bold heading (`clamp(26px, 4.4vw, 40px)`, `letter-spacing: -0.035em`) with a short muted subtitle underneath.
- **Marquee Rows**: Three rows, 8 fictional wordmarks per row. Repeat each `.set` twice inside `.track` and animate `translateX(-50%)` for a seamless infinite loop.
  - Row speeds: `44s`, `52s`, `48s`.
  - Middle row (`.row.rev .track`) reverses direction (`animation-direction: reverse`).
- **Edge Fade**: Apply horizontal `mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)` to `.rows`.
- **Interaction & Motion**:
  - Hovering a `.logo` transitions color to `#16161a` and lifts `-1px`.
  - Hovering or pressing `.rows` pauses all tracks (`animation-play-state: paused`).
  - Under `prefers-reduced-motion: reduce`, stop sliding and render each row as a centered wrapped list.
  - Smaller type and gaps on phones; no focus outlines.

## Reference Implementation

> [!NOTE]
> The pasted source HTML in the original prompt was truncated mid-CSS (`.f-frau...`). See [logo-cloud-partial.html](./references/logo-cloud-partial.html) for the preserved portion.
