"use client";

import { useState } from "react";
import { currently } from "@/lib/content";

function PillIcon({ anim }: { anim: "bars" | "ring" | "dots" | "wave" }) {
  if (anim === "ring") {
    return (
      <span
        className="block h-6 w-6 rounded-full border-[2.5px] border-oninverse/25 border-t-sun"
        style={{ animation: "ring-spin 0.9s linear infinite" }}
      />
    );
  }
  if (anim === "dots") {
    return (
      <span className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block h-1.5 w-1.5 rounded-full bg-sun"
            style={{ animation: `dot-pulse 1.2s ease-in-out ${i * 0.18}s infinite` }}
          />
        ))}
      </span>
    );
  }
  // bars & wave share the equalizer look, wave just staggers differently
  const delays = anim === "wave" ? [0, 0.22, 0.1, 0.32, 0.16] : [0, 0.12, 0.24, 0.12, 0];
  return (
    <span className="flex h-6 items-end gap-[3px]">
      {delays.map((d, i) => (
        <span
          key={i}
          className="block w-[3.5px] origin-bottom rounded-full bg-sun"
          style={{
            height: `${10 + (i % 3) * 6}px`,
            animation: `bar-rise 1s ease-in-out ${d}s infinite`,
          }}
        />
      ))}
    </span>
  );
}

function Check() {
  return (
    <span className="check-pop grid h-7 w-7 place-items-center rounded-full bg-[#30d158]">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
        <path d="M3 8.5L6.5 12L13 4.5" fill="none" stroke="#0d2818" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function CurrentlyBoard() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  function toggle(id: string) {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="currently" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-[860px] px-4 sm:px-6">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[12.5px] font-semibold tracking-[0.1em] text-pine uppercase">
              Currently
            </p>
            <h2 className="m-0 font-display text-[clamp(30px,4.2vw,46px)] leading-[1.04] font-normal tracking-[-0.02em] text-ink">
              What's on my desk this month.
            </h2>
          </div>
          <p className="font-hand text-[21px] font-semibold text-muted" style={{ transform: "rotate(-2deg)" }}>
            go on, tick one off →
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2" aria-live="polite">
          {currently.map((item) => {
            const isDone = !!done[item.id];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => toggle(item.id)}
                  className={`flex h-[68px] w-full cursor-pointer items-center gap-4 rounded-full border-0 px-5 text-left transition-[background-color,transform] duration-200 active:scale-[0.98] ${
                    isDone ? "bg-pine-tint" : "bg-inverse hover:opacity-90"
                  }`}
                >
                  <span className="grid h-11 w-11 flex-none place-items-center">
                    {isDone ? <Check /> : <PillIcon anim={item.anim} />}
                  </span>
                  <span
                    className={`min-w-0 flex-1 truncate text-[15px] font-semibold ${
                      isDone ? "text-pine" : "text-oninverse"
                    }`}
                  >
                    {isDone ? item.done : item.label}
                  </span>
                  {!isDone && (
                    <span className="flex flex-none items-center gap-1" aria-hidden="true">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="block h-1 w-1 rounded-full bg-oninverse/50"
                          style={{ animation: `dot-pulse 1.4s ease-in-out ${i * 0.2}s infinite` }}
                        />
                      ))}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}