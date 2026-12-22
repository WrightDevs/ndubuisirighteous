"use client";

import { useEffect, useState } from "react";

/**
 * Abstract light/dark toggle — a crescent that becomes a sun.
 * The .dark class is applied pre-paint by the inline script in the
 * root layout; this control flips it and remembers the choice.
 */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* private mode — session-only is fine */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={mounted ? dark : undefined}
      className="group/tt relative grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line bg-card text-ink transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:rotate-[15deg] hover:border-accent/50 active:scale-95"
    >
      {/* sun — rays fade in when dark */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
        className="absolute h-[19px] w-[19px]"
      >
        <g
          className="transition-opacity duration-300"
          style={{ opacity: mounted && dark ? 1 : 0 }}
        >
          <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
        </g>
        <circle cx="12" cy="12" r="4.1" />
      </svg>
      {/* crescent — visible when light */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="absolute h-[19px] w-[19px] transition-opacity duration-300"
        style={{ opacity: mounted && dark ? 0 : 1 }}
      >
        <path d="M19.5 14.2A8.3 8.3 0 0 1 9.8 4.5a8.3 8.3 0 1 0 9.7 9.7z" />
      </svg>
      {/* spacer to give the button intrinsic size */}
      <span className="invisible h-[19px] w-[19px]" aria-hidden="true" />
    </button>
  );
}