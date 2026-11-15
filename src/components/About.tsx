import { Art } from "./Art";
import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div>
          <SectionHeading index="I." label="About" title={<>The quiet strength <em className="text-gold-gradient">behind the paperwork.</em></>} />
          <div data-reveal className="relative mt-12 hidden max-w-sm lg:block">
            <Art src="/art/scales.svg" width={320} height={300} className="animate-float h-auto w-full [animation-duration:9s]" />
          </div>
        </div>
        <div className="space-y-10">
          <blockquote data-reveal className="relative border-l border-gold/50 pl-8 font-display text-3xl leading-snug text-ivory/90 italic sm:text-4xl">
            <span className="absolute -top-8 -left-3 font-display text-8xl leading-none text-gold/30 not-italic">“</span>
            {profile.pullQuote}
          </blockquote>
          <div className="space-y-6 text-lg leading-relaxed text-mist">
            {profile.summary.map((p, i) => (
              <p key={i} data-reveal style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
