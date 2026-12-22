import { profile } from "@/lib/content";

/**
 * Abstract social marks — each platform redrawn as a small geometric
 * composition in the site palette (no literal brand logos).
 * Hover: the disc fills with the mark's color, tilts, and lifts.
 */

type Tone = "ink" | "accent" | "pine" | "sun";

const TONES: Record<Tone, { color: string; on: string }> = {
  ink: { color: "var(--ink)", on: "var(--paper)" },
  accent: { color: "var(--accent)", on: "#fff7f2" },
  pine: { color: "var(--pine)", on: "var(--paper)" },
  sun: { color: "var(--sun)", on: "#241a08" },
};

/** 24x24 abstract glyphs — stroke uses currentColor */
const GLYPHS: Record<string, React.ReactNode> = {
  // orbit: a core with a dashed satellite ring
  github: (
    <>
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="12" cy="12" r="8.6" strokeDasharray="3.5 4.5" />
      <path d="M12 1.6v2.6M22.4 12h-2.6M12 22.4v-2.6M1.6 12h2.6" />
    </>
  ),
  // ascending steps
  linkedin: (
    <>
      <path d="M4 19.5h16" />
      <path d="M6.5 19.5v-5M11 19.5V9.5M15.5 19.5v-8M20 19.5v-12" />
    </>
  ),
  // an X with a breathing gap at the center
  x: (
    <>
      <path d="M4.5 4.5l6 6M13.5 13.5l6 6" />
      <path d="M19.5 4.5l-6 6M10.5 13.5l-6 6" />
    </>
  ),
  // lens: rounded frame, aperture circle, focus dot
  instagram: (
    <>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5.4" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="16.9" cy="7.1" r="1.15" fill="currentColor" stroke="none" />
    </>
  ),
  // paper plane with its fold line
  telegram: (
    <>
      <path d="M3.4 11.6L20.6 4.2l-6.4 15.6-3-6.2-7.8-2z" />
      <path d="M11.2 13.6l9.4-9.4" />
    </>
  ),
  // two eyes over a smile — a friendly mask, not a logo
  discord: (
    <>
      <circle cx="8.8" cy="10" r="1.7" />
      <circle cx="15.2" cy="10" r="1.7" />
      <path d="M7 14.6c2.8 2.4 7.2 2.4 10 0" />
      <path d="M12 3.2v2.4M4.6 6.4l1.8 1.8M19.4 6.4l-1.8 1.8" />
    </>
  ),
  // speech ring with a rising signal curve
  whatsapp: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.4 9.2c.4 3.8 2.6 6 6.4 6.4l1.4-1.6" />
    </>
  ),
  // screen with a play wedge
  youtube: (
    <>
      <rect x="2.8" y="5.6" width="18.4" height="12.8" rx="4.2" />
      <path d="M10.4 9.6l4.8 2.4-4.8 2.4z" />
    </>
  ),
  // envelope: frame + flap chevron
  email: (
    <>
      <rect x="3.2" y="5.4" width="17.6" height="13.2" rx="3.2" />
      <path d="M4.6 7.6l7.4 5.8 7.4-5.8" />
    </>
  ),
};

export function SocialIcons({ size = "lg" }: { size?: "sm" | "lg" }) {
  const dim = size === "lg" ? "h-12 w-12" : "h-9 w-9";
  const glyph = size === "lg" ? "h-[21px] w-[21px]" : "h-4 w-4";

  return (
    <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-3 p-0">
      {profile.socials.map((s, i) => {
        const tone = TONES[(s.tone as Tone) in TONES ? (s.tone as Tone) : "ink"];
        const external = s.href.startsWith("http");
        return (
          <li key={s.id}>
            <a
              href={s.href}
              aria-label={s.label}
              title={s.label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`group/soc relative grid ${dim} place-items-center rounded-full border border-line bg-card no-underline transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-[-4deg] hover:border-transparent hover:shadow-[0_14px_28px_-14px_rgba(25,22,19,0.4)]`}
              style={{ color: tone.color, ["--soc-on" as string]: tone.on, ["--i" as string]: i }}
            >
              {/* hover fill disc */}
              <span
                aria-hidden
                className="absolute inset-0 scale-50 rounded-full opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/soc:scale-100 group-hover/soc:opacity-100"
                style={{ background: tone.color }}
              />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`relative ${glyph} transition-colors duration-300 group-hover/soc:text-[var(--soc-on)]`}
              >
                {GLYPHS[s.id] ?? GLYPHS.email}
              </svg>
            </a>
          </li>
        );
      })}
    </ul>
  );
}