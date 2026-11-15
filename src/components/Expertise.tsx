import { expertise } from "@/data/expertise";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function Expertise() {
  return (
    <section id="expertise" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute top-1/3 -left-60 -z-10 size-[36rem] rounded-full bg-royal/20 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="II."
          label="Expertise"
          title={<>Where I <em className="text-gold-gradient">add value</em></>}
          intro="The work that keeps an organisation protected, compliant and on schedule — handled end to end."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((area, i) => (
            <article
              key={area.title}
              data-reveal
              style={{ "--d": `${(i % 3) * 110}ms` } as React.CSSProperties}
              className="group relative overflow-hidden rounded-3xl border border-ivory/[0.07] bg-gradient-to-br from-plum/70 to-ink-2 p-8 transition duration-500 hover:-translate-y-1 hover:border-gold/40"
            >
              <div className="absolute -top-24 -right-24 size-48 rounded-full bg-gold/0 blur-3xl transition duration-700 group-hover:bg-gold/15" aria-hidden />
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl border border-gold/30 bg-ink/50 text-gold transition group-hover:bg-gold group-hover:text-ink">
                  <Icon name={area.icon} className="size-7" />
                </span>
                <span className="font-display text-lg text-mist/50 italic">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-[1.7rem] leading-tight text-ivory">{area.title}</h3>
              <p className="mt-4 leading-relaxed text-mist">{area.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
