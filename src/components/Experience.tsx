import { Art } from "./Art";
import { experience } from "@/data/experience";
import { SectionHeading } from "./SectionHeading";

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function Experience() {
  return (
    <section id="experience" className="relative bg-ivory py-28 text-aubergine sm:py-36">
      {/* paper texture lines */}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(42,24,64,.04)_1px,transparent_1px)] bg-[size:100%_2.25rem]"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            tone="light"
            index="III."
            label="Experience"
            title={<>A record kept <em className="text-royal">in good order.</em></>}
            intro="From litigation support in chambers to running legal operations for a group of companies."
          />
        </div>

        <ol className="relative">
          <span className="absolute top-2 bottom-2 left-6 w-px bg-gradient-to-b from-royal/40 via-gold/60 to-transparent" aria-hidden />
          {experience.map((role, i) => (
            <li key={`${role.organisation}-${role.start}`} data-reveal className="relative pb-16 pl-24 last:pb-0">
              <span className="absolute -top-2 -left-2 rounded-full bg-[#1f1530] shadow-[0_0_0_6px_var(--color-ivory),0_14px_30px_-10px_rgba(42,24,64,.6)]">
                <Art src={role.art} size={64} className="size-16" />
              </span>

              <p className="pt-3 text-xs font-bold uppercase tracking-[0.3em] text-royal/80">
                <span className="mr-3 font-display text-sm tracking-normal text-gold normal-case italic">{numerals[i] ?? i + 1}.</span>
                {role.start} — {role.end}
                {role.end === "Present" && (
                  <span className="ml-3 rounded-full bg-royal px-2 py-0.5 text-[0.6rem] tracking-[0.2em] text-ivory">Current</span>
                )}
              </p>
              <h3 className="mt-3 font-display text-4xl leading-tight font-semibold">{role.title}</h3>
              <p className="mt-2 text-aubergine/70">
                <span className="font-semibold text-aubergine">{role.organisation}</span> · {role.sector} · {role.mode},{" "}
                {role.location}
              </p>

              <p className="mt-5 inline-block rounded-xl border border-gold/50 bg-gold/10 px-4 py-2 font-display text-lg text-aubergine italic">
                {role.highlight}
              </p>

              <ul className="mt-6 space-y-3">
                {role.duties.map((d) => (
                  <li key={d} className="flex gap-4 leading-relaxed text-aubergine/80">
                    <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
