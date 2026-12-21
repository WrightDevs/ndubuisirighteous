import { profile, copyrightYear } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-3 px-5 text-[13px] text-faint sm:flex-row sm:items-center sm:px-8">
        <p className="m-0">
          © {copyrightYear} {profile.name} · {profile.location}
        </p>
        <p className="m-0 font-hand text-[17px] font-semibold text-muted">
          built with too much coffee &amp; next.js
        </p>
      </div>
    </footer>
  );
}