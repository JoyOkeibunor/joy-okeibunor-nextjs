import Link from "next/link";
import { profile } from "@/data/profile";
import { Icon } from "./Icon";
import { Portrait } from "./Portrait";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-28 lg:min-h-[100svh] lg:pt-40">
      {/* atmosphere */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-40 -right-40 size-[44rem] animate-drift rounded-full bg-royal/35 blur-[120px]" />
        <div className="absolute -bottom-60 -left-40 size-[38rem] animate-drift rounded-full bg-aubergine blur-[110px] [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(205,171,104,.05)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%]" />
        <span className="absolute top-24 left-1/2 -translate-x-1/2 font-display text-[38rem] leading-none text-ivory/[0.025] select-none">
          §
        </span>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          {profile.availability.open && (
            <p className="inline-flex animate-rise items-center gap-3 rounded-full border border-gold/25 bg-plum/50 px-4 py-2 text-xs text-gold-soft backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-gold" />
              </span>
              {profile.availability.label}
            </p>
          )}

          <p className="mt-10 animate-rise text-xs font-semibold uppercase tracking-[0.4em] text-gold [--d:100ms]">
            {profile.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[clamp(4rem,11vw,9rem)] leading-[0.95] font-medium tracking-tight">
            <span className="block animate-rise [--d:180ms]">{profile.firstName}</span>
            <span className="block animate-rise pb-2 italic text-gold-gradient [--d:280ms]">{profile.lastName}</span>
          </h1>

          <div className="hairline mt-8 max-w-md animate-rise [--d:380ms]" />

          <p className="mt-8 max-w-xl animate-rise font-display text-3xl leading-snug text-ivory [--d:440ms] sm:text-[2.1rem]">
            {profile.tagline}
          </p>
          <p className="mt-5 max-w-xl animate-rise text-lg leading-relaxed text-mist [--d:520ms]">{profile.intro}</p>

          <div className="mt-10 flex animate-rise flex-wrap gap-4 [--d:600ms]">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold to-gold-soft px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-ink shadow-lg shadow-gold/10 transition hover:shadow-gold/30"
            >
              Work with me
              <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
            </a>
            <Link
              href={profile.contact.cvPage.href}
              className="inline-flex items-center gap-3 rounded-full border border-ivory/20 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-ivory transition hover:border-gold hover:text-gold-soft"
            >
              <Icon name="contract" className="size-4" />
              {profile.contact.cvPage.label}
            </Link>
          </div>
        </div>

        <Portrait />
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-mist/70 lg:flex"
      >
        Scroll
        <span className="h-12 w-px overflow-hidden bg-ivory/10">
          <span className="block h-1/2 w-full animate-[float_2s_ease-in-out_infinite] bg-gold" />
        </span>
      </a>
    </section>
  );
}
