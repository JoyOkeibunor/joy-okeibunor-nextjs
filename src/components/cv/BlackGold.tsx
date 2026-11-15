import { contactItems, type Cv } from "@/lib/cv";

const GOLD = "#d9b86c";

/** Art Deco fan for the four corners. */
function Fan({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 80 80" className={`absolute size-[74px] ${className}`} aria-hidden>
      <g fill="none" stroke={GOLD} strokeWidth=".8">
        <path d="M0 0h80M0 0v80" strokeWidth="1.4" />
        <path d="M0 18A18 18 0 0 0 18 0M0 30A30 30 0 0 0 30 0M0 42A42 42 0 0 0 42 0" />
        <path d="M0 0l28 52M0 0l40 40M0 0l52 28" strokeOpacity=".6" />
        <path d="M6 70h20M70 6v20" />
      </g>
      <path d="M0 0l9 0 0 9z" fill={GOLD} />
    </svg>
  );
}

function Sunburst() {
  return (
    <svg viewBox="0 0 200 60" className="mx-auto h-[46px] w-[170px]" aria-hidden>
      <g stroke={GOLD} strokeWidth=".8">
        {Array.from({ length: 17 }, (_, i) => {
          const a = Math.PI + (i / 16) * Math.PI;
          return <line key={i} x1="100" y1="58" x2={100 + Math.cos(a) * 56} y2={58 + Math.sin(a) * 56} strokeOpacity={i % 2 ? 0.45 : 0.9} />;
        })}
        <line x1="0" y1="58" x2="200" y2="58" />
      </g>
      <circle cx="100" cy="58" r="11" fill="#0b0a09" stroke={GOLD} />
      <path d="M100 51l4 7-4 7-4-7z" fill={GOLD} />
    </svg>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-4 font-cinzel text-[12px] tracking-[0.35em] text-[#d9b86c]">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d9b86c]" />
      <span className="text-[8px]">◆</span>
      {children}
      <span className="text-[8px]">◆</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d9b86c]" />
    </h2>
  );
}

export function BlackGold({ cv }: { cv: Cv }) {
  const { profile } = cv;
  return (
    <article data-cv="black-and-gold" className="cv-sheet cv-dark relative bg-[#0b0a09] px-[62px] py-[58px] text-[11.5px] leading-[1.65] text-[#e9e1cc]/85">
      {/* frame */}
      <div className="pointer-events-none absolute inset-[18px] border border-[#d9b86c]/70" aria-hidden />
      <div className="pointer-events-none absolute inset-[24px] border border-[#d9b86c]/25" aria-hidden />
      <Fan className="top-[18px] left-[18px]" />
      <Fan className="top-[18px] right-[18px] -scale-x-100" />
      <Fan className="bottom-[18px] left-[18px] -scale-y-100" />
      <Fan className="right-[18px] bottom-[18px] -scale-100" />

      <div className="relative">
        <header className="text-center">
          <Sunburst />
          <h1 className="foil mt-4 font-cinzel text-[44px] leading-none font-medium tracking-[0.14em] uppercase">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-[17px] text-[#f3e5bf] italic">{cv.headline}</p>
          <p className="mt-4 flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-[10.5px] tracking-[0.04em] text-[#e9e1cc]/75">
            {contactItems(cv).map((c, i) => (
              <span key={c.label} className="whitespace-nowrap">
                {i > 0 && <span className="mr-2.5 text-[8px] text-[#d9b86c]">◆</span>}
                {c.href ? <a href={c.href}>{c.label}</a> : c.label}
              </span>
            ))}
          </p>
        </header>

        <section className="mt-9">
          <Heading>Profile</Heading>
          <p className="mx-auto max-w-[580px] text-center font-display text-[14.5px] leading-[1.6] text-[#f3e5bf]/90">
            {cv.summary}
          </p>
        </section>

        <dl className="mt-8 grid grid-cols-4 gap-3">
          {cv.stats.slice(0, 4).map((s) => (
            <div
              key={s.label}
              className="relative border border-[#d9b86c]/40 px-3 pt-5 pb-3 text-center [clip-path:polygon(14px_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%,0_14px)]"
            >
              <dt className="foil font-cinzel text-[25px] leading-none">
                {s.display ?? `${s.prefix ?? ""}${s.value}${s.suffix ?? ""}`}
              </dt>
              <dd className="mt-2 text-[9px] leading-snug tracking-[0.06em] text-[#e9e1cc]/60 uppercase">{s.label}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-10">
          <Heading>Experience</Heading>
          <div className="space-y-6">
            {cv.experience.map((r) => (
              <div key={r.organisation + r.start} className="cv-keep">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-cinzel text-[14px] tracking-[0.06em] text-[#f3e5bf]">{r.title}</h3>
                  <span className="shrink-0 text-[9.5px] tracking-[0.2em] text-[#d9b86c] uppercase">
                    {r.start} — {r.end}
                  </span>
                </div>
                <p className="font-display text-[13.5px] text-[#d9b86c] italic">
                  {r.organisation} · {r.sector} · {r.mode}, {r.location}
                </p>
                <ul className="mt-2 space-y-1">
                  {r.duties.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-[6px] size-[5px] shrink-0 rotate-45 bg-[#d9b86c]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="cv-keep mt-10 grid grid-cols-2 gap-10">
          <section>
            <Heading>Education</Heading>
            {cv.education.map((d) => (
              <div key={d.institution} className="text-center">
                <p className="font-cinzel text-[14px] text-[#f3e5bf]">
                  {d.award} ({d.short})
                </p>
                <p className="font-display text-[13.5px] text-[#d9b86c] italic">{d.institution}</p>
                <p className="text-[9.5px] tracking-[0.2em] uppercase">
                  {d.start} — {d.end} · {d.location}
                </p>
                <p className="mt-2 text-[10.5px] text-[#e9e1cc]/70">{d.coursework.join(" · ")}</p>
              </div>
            ))}
          </section>
          <section>
            <Heading>Strengths</Heading>
            <ul className="space-y-1 text-center font-display text-[13.5px] text-[#f3e5bf] italic">
              {cv.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="cv-keep mt-10">
          <Heading>Skills & Tools</Heading>
          <p className="text-center leading-[2]">
            {cv.skills.map((s, i) => (
              <span key={s}>
                {i > 0 && <span className="mx-2 text-[8px] text-[#d9b86c]">◆</span>}
                {s}
              </span>
            ))}
          </p>
          <p className="mt-3 text-center text-[10px] tracking-[0.18em] text-[#d9b86c] uppercase">{cv.tools.join("  ·  ")}</p>
        </section>

        <div className="mt-9 rotate-180 print:hidden">
          <Sunburst />
        </div>
      </div>
    </article>
  );
}
