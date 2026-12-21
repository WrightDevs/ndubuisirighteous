import { profile, copyrightYear } from "@/lib/content";
import { SocialIcons } from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex justify-center">
          <SocialIcons size="sm" />
        </div>
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[13px] text-faint sm:flex-row sm:items-center">
          <p className="m-0">
            © {copyrightYear} {profile.name} · {profile.location}
          </p>
          <p className="m-0 font-hand text-[17px] font-semibold text-muted">
            built with too much coffee &amp; next.js
          </p>
        </div>
      </div>
    </footer>
  );
}