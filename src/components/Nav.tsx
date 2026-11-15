"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

/** Always-floating glass header. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-6 sm:top-5">
      <nav
        className={`glass mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full pr-2.5 pl-4 transition-[background-color,box-shadow] duration-500 sm:pl-5 ${
          scrolled || open ? "glass-strong" : ""
        }`}
      >
        <Link href="/#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-8 place-items-center rounded-t-full border border-gold/60 font-display text-sm text-gold-soft italic transition group-hover:bg-gold/10">
            {profile.initials}
          </span>
          <span className="font-display text-xl tracking-wide">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {site.nav.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href.startsWith("#") ? `/${l.href}` : l.href}
                className="rounded-full px-4 py-2 text-sm text-mist transition hover:bg-white/[0.06] hover:text-ivory"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.contact.email}`}
          className="hidden rounded-full bg-gradient-to-r from-gold to-gold-soft px-5 py-2.5 text-xs font-bold tracking-[0.18em] text-ink uppercase shadow-lg shadow-gold/10 transition hover:shadow-gold/30 md:inline-block"
        >
          Let&apos;s talk
        </a>

        <button
          type="button"
          className="relative grid size-11 place-items-center rounded-full md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute h-px w-5 bg-ivory transition ${open ? "rotate-45" : "-translate-y-1"}`} />
          <span className={`absolute h-px w-5 bg-ivory transition ${open ? "-rotate-45" : "translate-y-1"}`} />
        </button>
      </nav>

      <div
        className={`glass glass-strong mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl transition-all duration-500 md:hidden ${
          open ? "max-h-[80svh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 p-4">
          {site.nav.map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href.startsWith("#") ? `/${l.href}` : l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 rounded-2xl px-4 py-3 font-display text-3xl text-ivory transition hover:bg-white/[0.05]"
              >
                <span className="text-sm text-gold italic">0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
