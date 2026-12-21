import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { RefreshIcon } from "@solar-icons/react/linear/refresh";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** A soft band of light that sweeps across on hover. */
const sheen =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.26)_50%,transparent_65%)] before:bg-[length:250%_100%] before:bg-[position:130%_0] before:bg-no-repeat before:transition-[background-position] before:duration-[800ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:bg-[position:-30%_0]";
const sheenDark = "before:bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.7)_50%,transparent_65%)]";

export const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium select-none transition-[background-color,color,transform,translate,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px active:translate-y-0 active:scale-[0.97] disabled:opacity-45 disabled:hover:translate-y-0 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Filled buttons keep their colour on hover: light sweeps across and they lift a touch.
        primary: cn(sheen, "bg-[#161412] text-[#faf9f6]"),
        secondary: cn(sheen, sheenDark, "bg-[#ecebe8] text-[#161412]"),
        accent: cn(sheen, "bg-[#c63f17] text-white"),
        ghost: "text-[#161412] hover:bg-[#161412]/5",
      },
      // --h is the height, which the arrow's geometry is drawn from.
      size: {
        sm: "h-9 px-4 [--h:2.25rem]",
        md: "h-10 px-5 [--h:2.5rem]",
        lg: "h-12 px-7 text-base [--h:3rem]",
      },
      arrow: { true: "" },
    },
    // Room on the right for the arrow head, which sticks out 3/4 of the height.
    compoundVariants: [
      { arrow: true, className: "me-[calc(var(--h)*0.75)]" },
      // The pill's own sheen stops at its edge; the arrow's overlay sweeps the whole shape instead.
      { arrow: true, className: "before:hidden" },
      { arrow: true, variant: "secondary", className: "[--sheen-a:0.7]" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
    /** Call-to-action style: a round arrow head joined to the pill by a soft neck. */
    arrow?: boolean;
  };

/*
 * The arrow head: a circle the pill's height, overlapping the pill's end, joined
 * to it by a neck with concave sides, so pill and circle read as one shape.
 * Everything is a multiple of --h. With r = h/2, the circle's centre sits 0.75h
 * past the pill's end centre, and the neck's sides are arcs of radius 0.2h
 * tangent to both, which leaves a waist about 78% of the height. The neck is the
 * box between the tangent points with those two arcs masked out.
 */
const NECK_MASK = {
  maskImage: [
    "radial-gradient(93.33% 47.37% at 50% -40%, #0000 calc(100% - 0.6px), #000 100%)",
    "radial-gradient(93.33% 47.37% at 50% 140%, #0000 calc(100% - 0.6px), #000 100%)",
    "linear-gradient(#000, #000)",
  ].join(", "),
  maskSize: "100% 50%, 100% 50%, 100% 20%",
  maskPosition: "top, bottom, center",
  maskRepeat: "no-repeat",
} as const;

/*
 * The sheen for the whole shape: one band of light swept across an overlay that
 * spans pill and head, masked to their union (pill caps and middle, head, neck),
 * so it runs past the text and over the arrow instead of stopping at the pill.
 * Positions are from the right, since the pill's width isn't known here.
 */
const NECK_SVG = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2143 8444' preserveAspectRatio='none'><path fill-rule='evenodd' d='M0 0H2143V8444H0Z M-928.5 -1689a2000 2000 0 1 0 4000 0a2000 2000 0 1 0 -4000 0Z M-928.5 10133a2000 2000 0 1 0 4000 0a2000 2000 0 1 0 -4000 0Z'/></svg>",
)}")`;
const DISC = "radial-gradient(closest-side, #000 calc(100% - 0.5px), #0000 100%)";
const SHAPE_MASK = {
  maskImage: [DISC, "linear-gradient(#000, #000)", DISC, DISC, NECK_SVG].join(", "),
  maskSize: [
    "var(--h) var(--h)",
    "calc(100% - var(--h) * 1.75) 100%",
    "var(--h) var(--h)",
    "var(--h) var(--h)",
    "calc(var(--h) * 0.2143) calc(var(--h) * 0.8444)",
  ].join(", "),
  maskPosition: [
    "left 0 top 0",
    "left calc(var(--h) * 0.5) top 0",
    "right calc(var(--h) * 0.75) top 0",
    "right 0 top 0",
    "right calc(var(--h) * 0.7679) top calc(var(--h) * 0.0778)",
  ].join(", "),
  maskRepeat: "no-repeat",
} as const;

/** Shares the pill's colour (bg inherits), so hover and variants stay in step. */
function ArrowHead({ sheen }: { sheen: boolean }) {
  return (
    <>
      <span
        aria-hidden
        style={NECK_MASK}
        className="absolute top-[calc(var(--h)*0.0778)] left-[calc(100%_-_var(--h)*0.2321)] h-[calc(var(--h)*0.8444)] w-[calc(var(--h)*0.2143)] bg-inherit"
      />
      <span aria-hidden className="absolute inset-y-0 left-[calc(100%_-_var(--h)*0.25)] flex aspect-square items-center justify-center rounded-full bg-inherit">
        <ArrowRightUpIcon size={18} strokeWidth={1.8} className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:rotate-45" />
      </span>
      {sheen ? (
        <span
          aria-hidden
          style={SHAPE_MASK}
          className="pointer-events-none absolute inset-y-0 left-0 w-[calc(100%_+_var(--h)*0.75)] bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/var(--sheen-a,0.26))_50%,transparent_65%)] bg-[length:250%_100%] bg-[position:130%_0] bg-no-repeat transition-[background-position] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/button:bg-[position:-30%_0]"
        />
      ) : null}
    </>
  );
}

export function Button({ className, variant, size, loading = false, arrow = false, disabled, type, children, ...props }: ButtonProps) {
  const withArrow = arrow && variant !== "ghost";
  return (
    <button
      type={type ?? "button"}
      className={cn(buttonVariants({ variant, size, arrow: withArrow }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <>
          <span className="invisible inline-flex items-center gap-2">{children}</span>
          <span className="absolute inset-0 flex items-center justify-center">
            <RefreshIcon size={16} strokeWidth={1.8} className="animate-spin" />
          </span>
        </>
      ) : (
        children
      )}
      {withArrow ? <ArrowHead sheen /> : null}
    </button>
  );
}
