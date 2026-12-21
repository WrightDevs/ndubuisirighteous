---
name: pill-arrow-button
description: >-
  Build a React pill button with class-variance-authority (cva) and an optional
  merged round arrow head joined by a concave neck, sweeping hover sheen, and
  loading spinner. Use when building CTAs, pill buttons, or arrow buttons in
  React + Tailwind CSS.
---

# Pill Arrow Button

A React pill button built with `class-variance-authority` (`cva`), Tailwind CSS, and `@solar-icons/react`. When `arrow` is enabled (on non-`ghost` variants), a circular head of diameter `--h` overlaps the right end of the pill and connects via a concave-sided neck so the entire button reads as one continuous silhouette.

## Dependencies

- `@solar-icons/react` (`ArrowRightUpIcon`, `RefreshIcon`)
- `class-variance-authority`
- `clsx`
- `tailwind-merge`

## Design & Geometry Rules

- **Height token (`--h`)**: Sizes define `--h` (`sm`: `2.25rem`, `md`: `2.5rem`, `lg`: `3rem`). All arrow head and neck dimensions scale from `--h`.
- **Neck & Head**: The circular head sits `0.75 * --h` past the pill's end (`me-[calc(var(--h)*0.75)]` reserves layout space). The neck between them is masked with two radial gradients (`NECK_MASK`) to carve concave sides without borders.
- **Unified Hover Sheen**: On `arrow` buttons, the pill's own `before:` sheen is hidden and replaced by an overlay (`ArrowHead`) spanning `100% + 0.75 * --h` masked to the union of pill, neck, and head (`SHAPE_MASK`). Hovering sweeps the sheen across the whole shape and rotates the arrow icon 45 degrees.
- **Variants**: `primary` (`#161412` bg, `#faf9f6` text), `secondary` (`#ecebe8` bg, `#161412` text, stronger `--sheen-a:0.7`), `accent` (`#c63f17` bg, white text), `ghost` (transparent, no arrow head).
- **Motion & States**: Subtle `-translate-y-px` on hover, `scale-[0.97]` on active, `opacity-45` when disabled, and centered spinning `RefreshIcon` with `aria-busy` when `loading` is true.

## Reference Implementation

Read the source files before implementing and adapt only what the target project needs (framework imports, design tokens, icon library, file structure):

- [button.tsx](./references/button.tsx) — Full `Button`, `buttonVariants`, `NECK_MASK`, `SHAPE_MASK`, and `ArrowHead` implementation.
- [usage.tsx](./references/usage.tsx) — Example usage and `cn` utility.
