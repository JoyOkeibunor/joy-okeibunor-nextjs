import { education } from "@/data/education";
import { SectionHeading } from "./SectionHeading";
import { Seal } from "./Seal";

export function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading align="center" index="V." label="Education" title={<>Trained in <em className="text-gold-gradient">the law.</em></>} />

        {education.map((d) => (
          <article
            key={d.institution + d.award}
            data-reveal
            className="relative mx-auto mt-16 max-w-4xl rounded-[2rem] border border-gold/40 bg-gradient-to-br from-plum-2/80 via-plum to-ink-2 p-3 shadow-2xl shadow-black/50"
          >
            <div className="relative overflow-hidden rounded-[1.6rem] border border-gold/20 px-6 py-14 text-center sm:px-16">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(205,171,104,.12),transparent_60%)]" aria-hidden />
              <p className="relative text-xs font-semibold uppercase tracking-[0.4em] text-gold">
                {d.start} — {d.end}
              </p>
              <h3 className="relative mt-6 font-display text-5xl font-medium sm:text-6xl">
                {d.award} <span className="italic text-gold-gradient">({d.short})</span>
              </h3>
              <p className="relative mt-4 font-display text-2xl text-lilac italic">{d.institution}</p>
              <p className="relative mt-1 text-sm text-mist">{d.location}</p>

              <div className="hairline relative mx-auto my-10 max-w-sm" />

              <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-mist">Relevant coursework</p>
              <ul className="relative mt-5 flex flex-wrap justify-center gap-3">
                {d.coursework.map((c) => (
                  <li key={c} className="rounded-full border border-gold/25 bg-ink/40 px-4 py-2 text-sm text-gold-soft">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <Seal text="LL.B ✦ UNIVERSITY OF BENIN ✦ LL.B ✦ " center="§" className="absolute -top-10 -right-4 hidden size-28 sm:grid" />
          </article>
        ))}
      </div>
    </section>
  );
}
