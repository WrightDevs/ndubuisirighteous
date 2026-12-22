import type { ReactNode } from "react";

/**
 * Pill CTA with an optional merged round arrow head joined by a concave neck,
 * so the whole button reads as one silhouette. Adapted freely — no cva,
 * no icon package, just Tailwind + inline SVG.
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

type Variant = "primary" | "accent" | "secondary";

const VARIANT_BG: Record<Variant, string> = {
  primary: "bg-inverse text-oninverse",
  accent: "bg-accent text-white",
  secondary: "bg-surface-2 text-ink",
};

type Props = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
};

export function PillButton({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  onClick,
}: Props) {
  const h = size === "lg" ? "3.25rem" : "2.75rem";
  const px = size === "lg" ? "px-8 text-base" : "px-6 text-[15px]";

  const classes = [
    "group/pill relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold select-none",
    "transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:-translate-y-px active:translate-y-0 active:scale-[0.97] cursor-pointer",
    arrow ? "me-[calc(var(--h)*0.75)]" : "",
    VARIANT_BG[variant],
    px,
    className,
  ].join(" ");

  const inner = (
    <>
      <span className="relative z-[1] flex h-full items-center">{children}</span>
      {arrow ? (
        <>
          <span
            aria-hidden
            style={NECK_MASK}
            className="absolute top-[calc(var(--h)*0.0778)] left-[calc(100%_-_var(--h)*0.2321)] h-[calc(var(--h)*0.8444)] w-[calc(var(--h)*0.2143)] bg-inherit"
          />
          <span
            aria-hidden
            className="absolute inset-y-0 left-[calc(100%_-_var(--h)*0.25)] flex aspect-square items-center justify-center rounded-full bg-inherit"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[17px] w-[17px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:rotate-45"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </span>
          <span
            aria-hidden
            style={SHAPE_MASK}
            className="pointer-events-none absolute inset-y-0 left-0 w-[calc(100%_+_var(--h)*0.75)] bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.28)_50%,transparent_65%)] bg-[length:250%_100%] bg-[position:130%_0] bg-no-repeat transition-[background-position] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:bg-[position:-30%_0]"
          />
        </>
      ) : (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.25)_50%,transparent_65%)] bg-[length:250%_100%] bg-[position:130%_0] bg-no-repeat transition-[background-position] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pill:bg-[position:-30%_0]"
        />
      )}
    </>
  );

  const style = { ["--h" as string]: h, height: h };

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        style={style}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" style={style} className={classes} onClick={onClick}>
      {inner}
    </button>
  );
}