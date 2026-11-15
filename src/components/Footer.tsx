import { profile } from "@/data/profile";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 text-sm text-mist sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-7 place-items-center rounded-t-full border border-gold/50 font-display text-xs text-gold-soft italic">
            {profile.initials}
          </span>
          <span>
            © {site.copyrightYear} {profile.name}. All rights reserved.
          </span>
        </div>
        <p>
          Built by{" "}
          <a
            href={site.credit.href}
            target="_blank"
            rel="noopener"
            className="font-semibold text-gold-soft underline decoration-gold/30 underline-offset-4 transition hover:decoration-gold"
          >
            {site.credit.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
