"use client";

import { useState } from "react";
import { capabilities, caseSheets, metrics, processSteps } from "@/lib/content";

function CaseFan() {
  const [open, setOpen] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={open ? "Hide case study details" : "Show case study details"}
      onClick={() => setOpen((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((v) => !v);
        }
      }}
      className="relative mt-auto h-[170px] cursor-pointer"
    >
      {caseSheets.map((sheet, i) => {
        const spread =
          i === 0
            ? open
              ? "-translate-x-[108px] -translate-y-3 -rotate-[12deg] sm:-translate-x-[128px]"
              : "-translate-x-[58px] -rotate-6 group-hover/card:-translate-x-[108px] group-hover/card:-rotate-[12deg]"
            : i === 1
              ? open
                ? "-translate-x-1/2 -translate-y-8"
                : "-translate-x-1/2 -translate-y-2 group-hover/card:-translate-y-8"
              : open
                ? "translate-x-[8px] -translate-y-3 rotate-[12deg] sm:translate-x-[28px]"
                : "translate-x-[58px] rotate-6 group-hover/card:translate-x-[8px] group-hover/card:rotate-[12deg]";
        return (
          <div
            key={sheet.title}
            className={`absolute -bottom-[64px] left-1/2 h-[168px] w-[124px] rounded-[14px] border border-line bg-white p-2.5 shadow-[0_16px_36px_-20px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${spread} ${
              i === 1 ? "z-[2]" : ""
            }`}
          >
            <div
              className="mb-2.5 h-[76px] rounded-[9px]"
              style={{
                background:
                  i === 0
                    ? "var(--pine-tint) radial-gradient(circle at 30% 115%, var(--pine) 0 34px, transparent 35px)"
                    : i === 1
                      ? "var(--accent-tint) radial-gradient(circle at 50% 115%, var(--accent) 0 38px, transparent 39px)"
                      : "#191613 repeating-linear-gradient(90deg, #2c2620 0 8px, transparent 8px 16px)",
              }}
            />
            {i === 1 && (
              <span className="absolute top-3.5 right-3.5 rounded-full bg-ink px-2 py-1 text-[11px] font-semibold text-page tabular-nums">
                {sheet.note.split("·")[1]?.trim() ?? sheet.note}
              </span>
            )}
            <b className="block text-[12.5px] font-semibold tracking-[-0.01em] text-ink">{sheet.title}</b>
            <span className="text-[11px] text-muted">{sheet.note}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Bento() {
  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6">
        <div className="mb-10 sm:mb-14">
          <p className="mb-2 text-[12.5px] font-semibold tracking-[0.1em] text-accent uppercase">
            What I bring
          </p>
          <h2 className="m-0 max-w-[20ch] font-display text-[clamp(32px,4.6vw,52px)] leading-[1.02] font-normal tracking-[-0.02em] text-ink">
            One dev, the whole loop.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[5fr_7fr]">
          {/* Skills */}
          <article className="flex min-h-[320px] flex-col rounded-[24px] bg-surface-2 p-6 sm:p-7">
            <h3 className="m-0 mb-1 text-[19px] font-semibold tracking-[-0.02em] text-ink">
              Skills &amp; technologies
            </h3>
            <p className="m-0 text-[14.5px] text-muted">The tools I reach for, every day.</p>
            <div className="mt-auto pt-7">
              {(
                [
                  ["Frontend", capabilities.frontend],
                  ["Backend & data", capabilities.backend],
                  ["Bots & automation", capabilities.bots],
                  ["Tools & others", capabilities.tools],
                ] as const
              ).map(([label, items]) => (
                <div key={label} className="mb-5 last:mb-0">
                  <p className="m-0 mb-2.5 text-[11.5px] font-semibold tracking-[0.08em] text-faint uppercase">
                    {label}
                  </p>
                  <ul className="m-0 flex flex-wrap gap-2 p-0 list-none">
                    {items.map((c) => (
                      <li
                        key={c}
                        className="cursor-default rounded-full border border-line bg-card px-3.5 py-2 text-[13px] font-medium text-ink transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/60"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          {/* Featured project fan */}
          <article className="group/card relative flex min-h-[340px] flex-col overflow-hidden rounded-[24px] bg-inverse p-6 text-oninverse sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="m-0 mb-1 text-[19px] font-semibold tracking-[-0.02em]">
                  Featured — Sabi
                </h3>
                <p className="m-0 max-w-[38ch] text-[14.5px] text-oninverse/75">
                  AI-powered, voice-first bookkeeping for Nigerian traders — speak a sale, watch it become a ledger entry. Tap the cards to fan out the flow.
                </p>
              </div>
              <span className="rounded-full bg-accent px-3 py-1.5 text-[11.5px] font-semibold whitespace-nowrap text-white">
                AI · Voice
              </span>
            </div>
            <CaseFan />
          </article>

          {/* Metrics */}
          <article className="flex min-h-[240px] flex-col justify-between rounded-[24px] bg-surface-2 p-6 sm:p-7">
            <h3 className="m-0 text-[19px] font-semibold tracking-[-0.02em] text-ink">By the numbers</h3>
            <dl className="m-0 grid grid-cols-3 gap-4">
              {metrics.map((m) => (
                <div key={m.label}>
                  <dd className="m-0 font-display text-[clamp(28px,3.4vw,40px)] leading-none text-ink">
                    {m.value}
                    <span className="text-accent">{m.suffix}</span>
                  </dd>
                  <dt className="mt-2 text-[12px] leading-snug font-medium text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          </article>

          {/* Process */}
          <article className="flex min-h-[240px] flex-col rounded-[24px] bg-surface-2 p-6 sm:p-7">
            <h3 className="m-0 mb-4 text-[19px] font-semibold tracking-[-0.02em] text-ink">How I work</h3>
            <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3">
              {processSteps.map((p) => (
                <li key={p.step}>
                  <span className="font-display text-[24px] leading-none text-accent">{p.step}</span>
                  <b className="mt-2 block text-[14px] font-semibold text-ink">{p.title}</b>
                  <span className="mt-1 block text-[12.5px] leading-snug text-muted">{p.desc}</span>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}