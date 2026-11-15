"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b border-gold/10 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative grid h-10 w-8 place-items-center rounded-t-full border border-gold/60 font-display text-sm italic text-gold-soft transition group-hover:bg-gold/10">
            {profile.initials}
          </span>
          <span className="font-display text-xl tracking-wide">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm text-mist transition hover:text-ivory after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.contact.email}`}
          className="hidden rounded-full border border-gold/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft transition hover:bg-gold hover:text-ink md:inline-block"
        >
          Let&apos;s talk
        </a>

        <button
          type="button"
          className="relative grid size-10 place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute h-px w-6 bg-ivory transition ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-px w-6 bg-ivory transition ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </nav>

      <div
        className={`overflow-hidden transition-[max-height] duration-500 md:hidden ${open ? "max-h-[100svh]" : "max-h-0"}`}
      >
        <ul className="flex h-[calc(100svh-4.5rem)] flex-col justify-center gap-6 px-8">
          {site.nav.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 font-display text-5xl text-ivory"
              >
                <span className="text-sm italic text-gold">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
