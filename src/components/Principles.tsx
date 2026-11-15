import { Art } from "./Art";
import { principles } from "@/data/principles";
import { SectionHeading } from "./SectionHeading";

export function Principles() {
  return (
    <section aria-labelledby="principles" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" aria-hidden />
      <div className="absolute -right-40 bottom-0 -z-10 size-[34rem] rounded-full bg-royal/25 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading align="center" index="IV." label="How I work" title={<>Three things I <em className="text-gold-gradient">never compromise.</em></>} />
        <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-0">
          {principles.map((p, i) => (
            <div
              key={p.word}
              data-reveal
              style={{ "--d": `${i * 150}ms` } as React.CSSProperties}
              className={`text-center md:px-10 ${i > 0 ? "md:border-l md:border-gold/15" : ""}`}
            >
              <Art src={p.art} size={104} className="mx-auto mb-6 size-[104px]" />
              <p className="font-display text-6xl font-medium text-ivory lg:text-7xl">
                {p.word}
                <span className="text-gold">.</span>
              </p>
              <p className="mx-auto mt-6 max-w-xs leading-relaxed text-mist">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
