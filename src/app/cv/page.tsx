import type { Metadata } from "next";
import Link from "next/link";
import { Fit } from "@/components/cv/Fit";
import { CvSheet } from "@/components/cv";
import { cvLayouts } from "@/data/cv";
import { profile } from "@/data/profile";
import { getCv } from "@/lib/cv";

export const metadata: Metadata = {
  title: `CV — ${profile.name}`,
  description: `${profile.name}'s CV in five designs: Executive, Minimal, Modern, Legal and Black & Gold.`,
};

export default function CvGallery() {
  const cv = getCv();
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-60 left-1/2 size-[56rem] -translate-x-1/2 rounded-full bg-royal/[0.08] blur-[140px]" />
      </div>

      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-8 place-items-center rounded-t-full border border-gold/60 font-display text-sm text-gold-soft italic">
            {profile.initials}
          </span>
          <span className="font-display text-xl">{profile.name}</span>
        </Link>
        <Link href="/" className="text-sm text-mist transition hover:text-gold-soft">
          ← Back to portfolio
        </Link>
      </header>

      <section className="mx-auto max-w-4xl px-5 pt-16 pb-20 text-center sm:px-8">
        <p className="animate-rise text-xs font-semibold tracking-[0.4em] text-gold uppercase">Curriculum Vitae</p>
        <h1 className="mt-6 animate-rise font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-medium [--d:120ms]">
          One record. <em className="text-gold-gradient">Five ways</em> to read it.
        </h1>
        <p className="mx-auto mt-8 max-w-2xl animate-rise text-lg text-mist [--d:240ms]">
          The same experience, set five ways, from the boardroom to the courtroom. Open one to read it in full and save it as an A4 PDF.
        </p>
        <a
          href={profile.contact.cv.href}
          download
          className="mt-6 inline-block animate-rise text-sm text-gold-soft underline decoration-gold/30 underline-offset-4 transition [--d:320ms] hover:decoration-gold"
        >
          Or download the original PDF
        </a>
      </section>

      <ul className="mx-auto grid max-w-7xl gap-x-8 gap-y-16 px-5 pb-32 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {cvLayouts.map((l, i) => (
          <li
            key={l.slug}
            data-reveal
            style={{ "--d": `${(i % 3) * 120}ms` } as React.CSSProperties}
            className="group relative min-w-0"
          >
            <Link href={`/cv/${l.slug}`} className="absolute inset-0 z-10" aria-label={`Open the ${l.name} CV`} />
            <div>
              <div className="relative rounded-2xl border border-ivory/10 bg-ink-2 p-3 shadow-2xl shadow-black/50 transition duration-500 group-hover:-translate-y-2 group-hover:border-gold/50 group-hover:shadow-black/60">
                <div className="pointer-events-none overflow-hidden rounded-lg select-none" inert>
                  <Fit clip>
                    <CvSheet slug={l.slug} cv={cv} />
                  </Fit>
                </div>
                <span className="absolute top-6 right-6 rounded-full bg-ink/80 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-gold-soft uppercase opacity-0 backdrop-blur transition group-hover:opacity-100">
                  Open →
                </span>
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.65rem] font-semibold tracking-[0.3em] text-gold uppercase">
                    0{i + 1} · {l.mood}
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-ivory transition group-hover:text-gold-soft">{l.name}</h2>
                </div>
                <span className="mt-1 flex -space-x-1.5">
                  {l.swatch.map((c) => (
                    <span key={c} className="size-5 rounded-full ring-2 ring-ink" style={{ background: c }} />
                  ))}
                </span>
              </div>
              <p className="mt-3 leading-relaxed text-mist">{l.blurb}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
