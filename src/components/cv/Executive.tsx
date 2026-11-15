import { contactItems, type Cv } from "@/lib/cv";
import { Icon } from "../Icon";
import { CvPhoto } from "./CvPhoto";

function SideTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-[#2a1840] uppercase">
      <span className="h-px w-4 bg-[#b8924e]" />
      {children}
    </h3>
  );
}

function MainTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-4 font-playfair text-[22px] text-[#2a1840]">
      {children}
      <span className="h-px flex-1 bg-gradient-to-r from-[#b8924e] to-transparent" />
    </h2>
  );
}

export function Executive({ cv }: { cv: Cv }) {
  const { profile } = cv;
  return (
    <article data-cv="executive" className="cv-sheet bg-white font-sans text-[12px] leading-[1.6] text-[#2b2433]">
      {/* letterhead */}
      <header className="relative overflow-hidden bg-[#2a1840] px-14 pt-12 pb-10 text-[#f6f1e7]">
        <div className="absolute -top-24 -right-16 size-72 rounded-full bg-[#5b3896]/50 blur-3xl" />
        <div className="absolute right-0 bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#b8924e] via-[#f0dca8] to-[#b8924e]" />
        <div className="relative flex items-center gap-8">
          <CvPhoto
            cv={cv}
            className="size-[104px] rounded-full ring-2 ring-[#cdab68] ring-offset-4 ring-offset-[#2a1840]"
            monogramClass="bg-[#3a2458] font-playfair text-4xl italic text-[#e7d6aa]"
          />
          <div className="flex-1">
            <p className="text-[10px] font-semibold tracking-[0.4em] text-[#cdab68] uppercase">Curriculum Vitae</p>
            <h1 className="mt-2 font-playfair text-[42px] leading-none">{profile.name}</h1>
            <p className="mt-3 font-playfair text-[15px] text-[#e7d6aa] italic">{cv.headline}</p>
          </div>
          <ul className="space-y-1.5 text-right text-[10.5px] text-[#f6f1e7]/85">
            {contactItems(cv).map((c) => (
              <li key={c.label} className="flex items-center justify-end gap-2">
                {c.href ? <a href={c.href}>{c.label}</a> : c.label}
                <Icon name={c.icon} className="size-3.5 text-[#cdab68]" />
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="grid grid-cols-[236px_1fr]">
        {/* sidebar */}
        <aside className="cv-flow space-y-8 bg-[#f6f1e7] px-8 py-10">
          <section>
            <SideTitle>At a glance</SideTitle>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
              {cv.stats.slice(0, 4).map((s) => (
                <div key={s.label}>
                  <dt className="font-playfair text-[26px] leading-none text-[#2a1840]">
                    {s.display ?? `${s.prefix ?? ""}${s.value}${s.suffix ?? ""}`}
                  </dt>
                  <dd className="mt-1 text-[9.5px] leading-snug text-[#5d5268]">{s.label}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <SideTitle>Education</SideTitle>
            {cv.education.map((d) => (
              <div key={d.institution}>
                <p className="font-playfair text-[14px] text-[#2a1840]">
                  {d.award} ({d.short})
                </p>
                <p className="text-[11px]">{d.institution}</p>
                <p className="text-[10px] text-[#8a7f96]">
                  {d.start} – {d.end} · {d.location}
                </p>
                <p className="mt-2 text-[10px] leading-relaxed text-[#5d5268]">{d.coursework.join(" · ")}</p>
              </div>
            ))}
          </section>
          <section>
            <SideTitle>Core skills</SideTitle>
            <ul className="space-y-1.5 text-[11px]">
              {cv.skills.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="mt-[7px] size-1 shrink-0 bg-[#b8924e]" />
                  {s}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <SideTitle>Tools</SideTitle>
            <p className="text-[11px] leading-relaxed">{cv.tools.join(", ")}</p>
          </section>
          <section>
            <SideTitle>Strengths</SideTitle>
            <ul className="space-y-1 font-playfair text-[12px] text-[#2a1840] italic">
              {cv.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
        </aside>

        {/* main */}
        <main className="cv-flow space-y-9 px-11 py-10">
          <section>
            <MainTitle>Profile</MainTitle>
            <p className="text-[12.5px] leading-[1.75]">{cv.summary}</p>
            <p className="mt-3 border-l-2 border-[#b8924e] pl-4 font-playfair text-[12.5px] text-[#2a1840] italic">
              {cv.objective}
            </p>
          </section>
          <section>
            <MainTitle>Experience</MainTitle>
            <div className="space-y-7">
              {cv.experience.map((r) => (
                <div key={r.organisation + r.start} className="cv-keep">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-playfair text-[16px] font-semibold text-[#2a1840]">{r.title}</h3>
                    <span className="shrink-0 text-[10px] font-semibold tracking-[0.15em] text-[#8a7f96] uppercase">
                      {r.start} – {r.end}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[10.5px] font-semibold tracking-[0.18em] text-[#a3803f] uppercase">
                    {r.organisation} · {r.sector} · {r.mode}, {r.location}
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {r.duties.map((d) => (
                      <li key={d} className="flex gap-3">
                        <span className="mt-[7px] size-1.5 shrink-0 rotate-45 border border-[#b8924e]" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <p className="pt-2 text-center font-playfair text-[11px] text-[#8a7f96] italic">References available on request</p>
        </main>
      </div>
    </article>
  );
}
