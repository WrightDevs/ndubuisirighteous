"use client";

import { useRef } from "react";
import { PillButton } from "@/components/PillButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile, heroStats, postcards } from "@/lib/content";

function PostcardArt({ kind }: { kind: "rings" | "waves" | "grid" }) {
  if (kind === "rings") {
    return (
      <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden="true">
        <rect width="200" height="130" fill="var(--accent-tint)" />
        {[54, 40, 26, 12].map((r, i) => (
          <circle
            key={r}
            cx="100"
            cy="65"
            r={r}
            fill="none"
            stroke={i % 2 ? "var(--accent)" : "var(--accent-deep)"}
            strokeWidth={i === 3 ? 10 : 2.5}
            opacity={1 - i * 0.16}
          />
        ))}
      </svg>
    );
  }
  if (kind === "waves") {
    return (
      <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden="true">
        <rect width="200" height="130" fill="var(--pine-tint)" />
        {[26, 52, 78, 104].map((y, i) => (
          <path
            key={y}
            d={`M-10 ${y}q25-${14 + i * 3} 50 0t50 0t50 0t50 0`}
            fill="none"
            stroke={i % 2 ? "var(--pine)" : "var(--pine)"}
            strokeWidth="3"
            strokeLinecap="round"
            opacity={0.55 + i * 0.12}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden="true">
      <rect width="200" height="130" fill="var(--surface-2)" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v${i}`} x1={20 + i * 20} y1="0" x2={20 + i * 20} y2="130" stroke="var(--ink)" strokeWidth="1" opacity="0.25" />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={14 + i * 22} x2="200" y2={14 + i * 22} stroke="var(--ink)" strokeWidth="1" opacity="0.25" />
      ))}
      <circle cx="120" cy="58" r="26" fill="var(--accent)" />
      <path d="M120 32v52M94 58h52" stroke="#fbfaf8" strokeWidth="3" />
    </svg>
  );
}

export function Hero() {
  const stackRef = useRef<HTMLDivElement>(null);

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const el = stackRef.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    el.style.setProperty("--px", (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
  }

  function onPointerLeave() {
    const el = stackRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  }

  return (
    <header className="relative overflow-hidden">
      {/* top nav */}
      <nav className="relative z-20 mx-auto flex max-w-[1180px] items-center justify-between px-5 py-6 sm:px-8">
        <a
          href="#top"
          className="font-hand text-[30px] leading-none font-bold text-ink no-underline"
          aria-label={`${profile.name} — home`}
        >
          {profile.firstName.toLowerCase()}
          <span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-6 text-[14.5px] font-medium sm:gap-8">
          <a href="#work" className="hidden text-muted no-underline transition-colors hover:text-ink sm:inline">
            Skills
          </a>
          <a href="#projects" className="hidden text-muted no-underline transition-colors hover:text-ink sm:inline">
            Projects
          </a>
          <a href="#currently" className="hidden text-muted no-underline transition-colors hover:text-ink lg:inline">
            Currently
          </a>
          <a href="#contact" className="hidden text-muted no-underline transition-colors hover:text-ink lg:inline">
            Contact
          </a>
          <ThemeToggle />
          <PillButton href={`mailto:${profile.email}`} size="md" arrow>
            Say hello
          </PillButton>
        </div>
      </nav>

      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-28">
        {/* Left: headline */}
        <div className="rise-in">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-[12.5px] font-semibold text-pine">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full bg-pine opacity-60"
                style={{ animation: "dot-pulse 2s ease-in-out infinite" }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-pine" />
            </span>
            {profile.availability}
          </span>

          <h1 className="m-0 font-display text-[clamp(42px,5.4vw,74px)] leading-[1] font-normal tracking-[-0.02em] text-ink [text-wrap:balance]">
            I&apos;m {profile.firstName}. I craft beautiful,{" "}
            <em className="font-hand not-italic text-[1.22em] leading-[0.6] text-accent">
              {profile.handAccent}
            </em>{" "}
            web experiences.
          </h1>

          <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.65] text-muted sm:text-[17px]">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PillButton href="#contact" size="lg" arrow>
              Get in touch
            </PillButton>
            <PillButton href="#work" size="lg" variant="secondary">
              View projects
            </PillButton>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-x-6 gap-y-7 border-t border-line pt-7">
            {heroStats.map((s) => (
              <div key={s.label}>
                <dd className="m-0 font-display text-[30px] leading-none text-ink">{s.value}</dd>
                <dt className="mt-1.5 text-[12px] font-medium tracking-[0.02em] text-faint uppercase">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: postcard stack */}
        <div
          ref={stackRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="relative mx-auto h-[380px] w-full max-w-[440px] sm:h-[440px]"
          style={{ ["--px" as string]: 0, ["--py" as string]: 0 }}
          aria-label="Selected project cards"
        >
          {postcards.map((card, i) => (
            <figure
              key={card.title}
              className="postcard-bob group absolute left-1/2 top-1/2 m-0 w-[240px] rounded-[20px] border border-line bg-card p-3 shadow-[0_24px_50px_-24px_rgba(25,22,19,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-30 hover:scale-[1.04] sm:w-[270px]"
              style={{
                zIndex: 10 + i,
                transform: `translate(-50%, -50%) translate(calc(var(--px) * ${card.depth}px), calc(var(--py) * ${card.depth * 0.6}px)) rotate(${card.rotate}deg) translate(${(i - 1) * 46}px, ${(i - 1) * -30}px)`,
                animationDelay: `${i * -1.8}s`,
              }}
            >
              <div className="h-[150px] overflow-hidden rounded-[12px]">
                <PostcardArt kind={card.art} />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-1.5 pt-3 pb-1">
                <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
                  {card.title}
                </span>
                <span className="rounded-full bg-accent-tint px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap text-accent-deep">
                  {card.tag}
                </span>
              </figcaption>
            </figure>
          ))}
          <p
            className="absolute -bottom-2 right-2 font-hand text-[22px] font-semibold text-muted"
            style={{ transform: "rotate(-4deg)" }}
          >
            a few recent things ↓
          </p>
        </div>
      </div>
    </header>
  );
}