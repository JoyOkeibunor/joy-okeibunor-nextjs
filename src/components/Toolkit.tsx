import { skills, strengths, tools } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";

export function Toolkit() {
  return (
    <section aria-label="Skills and tools" className="relative border-t border-gold/10 bg-ink-2 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="VI." label="Toolkit" title={<>Skills, tools <em className="text-gold-gradient">& strengths</em></>} />
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          <div data-reveal className="rounded-3xl border border-ivory/[0.07] bg-plum/40 p-8 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Core skills</h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {skills.map((s) => (
                <li key={s} className="rounded-full border border-ivory/10 bg-white/[0.03] px-4 py-2.5 text-sm text-ivory/85 transition hover:border-gold/60 hover:text-gold-soft">
                  {s}
                </li>
              ))}
            </ul>
            <h3 className="mt-12 text-xs font-semibold uppercase tracking-[0.3em] text-gold">Tools I work in</h3>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              {tools.map((t) => (
                <li key={t} className="flex items-center gap-3 text-ivory/90">
                  <span className="size-1.5 rotate-45 bg-gold" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ "--d": "150ms" } as React.CSSProperties} className="rounded-3xl border border-gold/25 bg-gradient-to-b from-gold/[0.05] to-transparent p-8">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Strengths</h3>
            <ul className="mt-6 divide-y divide-gold/10">
              {strengths.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 py-4 font-display text-2xl leading-snug text-ivory">
                  <span className="text-sm text-gold italic">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
