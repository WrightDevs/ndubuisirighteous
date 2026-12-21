import { clients } from "@/lib/content";

const FONTS = [
  "font-display text-[19px]",
  "font-sans font-bold tracking-[-0.02em] text-[18px]",
  "font-sans font-semibold tracking-[-0.01em] text-[17px]",
];

function Row({ items, dur, rev }: { items: typeof clients[number]; dur: string; rev?: boolean }) {
  return (
    <div className={`marquee-row overflow-hidden ${rev ? "rev" : ""}`}>
      <div className="marquee-track" style={{ ["--dur" as string]: dur }}>
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 || undefined}
            className={`marquee-set flex flex-none items-center gap-10 pr-10 sm:gap-14 sm:pr-14 ${
              dup === 1 ? "marquee-dup" : ""
            }`}
          >
            {items.map((item, i) => (
              <span
                key={`${dup}-${item.name}`}
                className={`inline-flex flex-none cursor-default items-center gap-2.5 whitespace-nowrap text-faint transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none hover:-translate-y-px hover:text-ink ${FONTS[i % FONTS.length]}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 flex-none"
                  aria-hidden="true"
                >
                  <path d={item.glyph} />
                </svg>
                {item.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-label="Tools and technologies" className="border-y border-line bg-card py-12 sm:py-14">
      <div className="mx-auto max-w-[1180px]">
        <p className="mb-8 px-5 text-center text-[12.5px] font-semibold tracking-[0.1em] text-faint uppercase sm:px-8">
          Tools &amp; technologies I work with
        </p>
        <div className="marquee-rows flex flex-col gap-5">
          <Row items={clients[0]} dur="46s" />
          <Row items={clients[1]} dur="54s" rev />
        </div>
      </div>
    </section>
  );
}