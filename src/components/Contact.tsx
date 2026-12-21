import { PillButton } from "@/components/PillButton";
import { ContactForm } from "@/components/ContactForm";
import { profile, contact } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-[860px] px-4 sm:px-6">
        <div className="text-center">
          <p className="mb-3 font-hand text-[26px] font-semibold text-accent" style={{ transform: "rotate(-2deg)" }}>
            no forms-to-nowhere — real replies,
          </p>
          <h2 className="m-0 font-display text-[clamp(36px,5.4vw,64px)] leading-[1.0] font-normal tracking-[-0.02em] text-ink [text-wrap:balance]">
            {contact.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.65] text-muted">
            {contact.sub}
          </p>
        </div>

        {/* direct contact rows */}
        <div className="mx-auto mt-10 grid max-w-[640px] grid-cols-1 gap-3.5 sm:grid-cols-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-[18px] border border-line bg-page p-5 text-center no-underline transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/50"
          >
            <span className="block text-[11.5px] font-semibold tracking-[0.08em] text-faint uppercase">
              Email
            </span>
            <span className="mt-1.5 block text-[14px] font-semibold break-all text-ink">
              {profile.email}
            </span>
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="rounded-[18px] border border-line bg-page p-5 text-center no-underline transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/50"
          >
            <span className="block text-[11.5px] font-semibold tracking-[0.08em] text-faint uppercase">
              Phone
            </span>
            <span className="mt-1.5 block text-[14px] font-semibold text-ink">{profile.phone}</span>
          </a>
          <div className="rounded-[18px] border border-line bg-page p-5 text-center">
            <span className="block text-[11.5px] font-semibold tracking-[0.08em] text-faint uppercase">
              Location
            </span>
            <span className="mt-1.5 block text-[14px] font-semibold text-ink">{profile.location}</span>
          </div>
        </div>

        <ContactForm />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <PillButton href="#projects" size="lg" variant="secondary">
            Browse projects first
          </PillButton>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[14px] font-medium">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              {...(s.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="text-muted no-underline transition-colors hover:text-accent"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}