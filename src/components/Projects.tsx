import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line bg-card py-16 sm:py-24">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6">
        <div className="mb-10 sm:mb-12">
          <p className="mb-2 text-[12.5px] font-semibold tracking-[0.1em] text-accent uppercase">
            Portfolio
          </p>
          <h2 className="m-0 font-display text-[clamp(32px,4.6vw,52px)] leading-[1.02] font-normal tracking-[-0.02em] text-ink">
            Featured projects
          </h2>
          <p className="mt-3 max-w-[46em] text-[15px] leading-[1.6] text-muted">
            Some of my recent work — from landing pages to decentralized platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className={`group flex flex-col rounded-[22px] border border-line bg-page p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_44px_-24px_rgba(25,22,19,0.25)] ${
                p.featured ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="m-0 text-[17.5px] font-semibold tracking-[-0.015em] text-ink">
                  {p.title}
                </h3>
                {p.featured && (
                  <span className="rounded-full bg-accent-tint px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap text-accent-deep">
                    Featured
                  </span>
                )}
              </div>
              <p className="m-0 mt-2.5 flex-1 text-[14px] leading-[1.6] text-muted">{p.desc}</p>
              {p.tags.length > 0 && (
                <ul className="m-0 mt-5 flex flex-wrap gap-1.5 p-0 list-none">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-[#f0ede7] px-2.5 py-1 text-[11px] font-semibold text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-[13.5px] font-semibold">
                {p.demo ? (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink no-underline transition-colors hover:text-accent"
                  >
                    Live demo <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="text-[12.5px] font-medium text-faint">
                    Available on request
                  </span>
                )}
                {p.repo && (
                  <a
                    href={p.repo}
                    className="text-muted no-underline transition-colors hover:text-accent"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}