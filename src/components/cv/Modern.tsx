import { contactItems, type Cv } from "@/lib/cv";
import { Icon } from "../Icon";
import { CvPhoto } from "./CvPhoto";

function RailTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 text-[10px] font-bold tracking-[0.25em] text-white/60 uppercase">{children}</h3>;
}

function Title({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-5 flex items-baseline gap-3 text-[19px] font-bold tracking-[-0.02em] text-[#1d1430]">
      <span className="text-[11px] font-medium text-[#8b6bd0]">{n}</span>
      {children}
    </h2>
  );
}

export function Modern({ cv }: { cv: Cv }) {
  const { profile } = cv;
  return (
    <article data-cv="modern" className="cv-sheet grid grid-cols-[262px_1fr] bg-[#faf8fd] font-grotesk text-[11.5px] leading-[1.6] text-[#3d3550]">
      {/* rail */}
      <aside className="cv-flow relative overflow-hidden bg-gradient-to-b from-[#2b1653] via-[#4a2a86] to-[#7b58c4] print:bg-none print:bg-[#3a2170] px-8 py-12 text-white">
        <div className="absolute -top-20 -left-20 size-64 rounded-full border-[28px] border-white/[0.06]" />
        <div className="absolute -right-24 bottom-40 size-56 rounded-full bg-[#b79cf0]/25 blur-2xl" />
        <div className="relative">
          <CvPhoto
            cv={cv}
            className="size-[118px] rounded-[28px] ring-4 ring-white/15"
            monogramClass="bg-white/10 text-[44px] font-bold tracking-[-0.04em] text-white"
          />
          <h1 className="mt-7 text-[34px] leading-[0.95] font-bold tracking-[-0.04em]">
            {profile.firstName}
            <br />
            {profile.lastName}
          </h1>
          <p className="mt-3 text-[12px] text-[#e1d5fb]">{cv.headline}</p>

          <ul className="mt-8 space-y-2.5 text-[10.5px]">
            {contactItems(cv).map((c) => (
              <li key={c.label} className="flex items-center gap-3 break-all">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/10">
                  <Icon name={c.icon} className="size-3.5" />
                </span>
                {c.href ? <a href={c.href}>{c.label}</a> : c.label}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <RailTitle>Skills</RailTitle>
            <ul className="flex flex-wrap gap-1.5">
              {cv.skills.map((s) => (
                <li key={s} className="rounded-full bg-white/12 px-2.5 py-1 text-[9.5px] leading-tight">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <RailTitle>Tools</RailTitle>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] text-white/90">
              {cv.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <RailTitle>Strengths</RailTitle>
            <ul className="space-y-1.5 text-[10.5px]">
              {cv.strengths.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="text-[#cdb8ff]">→</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* content */}
      <main className="cv-flow px-10 py-12">
        <p className="text-[18px] leading-[1.45] font-medium tracking-[-0.015em] text-[#1d1430]">
          {cv.statement.lead}{" "}
          <span className="bg-gradient-to-r from-[#5b3896] to-[#9a7bd2] bg-clip-text text-transparent">
            {cv.statement.highlight}
          </span>
        </p>
        <p className="mt-4">{cv.summary}</p>

        <dl className="mt-7 grid grid-cols-4 gap-2.5">
          {cv.stats.slice(0, 4).map((s) => (
            <div key={s.label} className="rounded-2xl border border-[#e7e0f5] bg-white p-3.5">
              <dt className="bg-gradient-to-br from-[#4a2a86] to-[#9a7bd2] bg-clip-text text-[26px] leading-none font-bold tracking-[-0.04em] text-transparent">
                {s.display ?? `${s.prefix ?? ""}${s.value}${s.suffix ?? ""}`}
              </dt>
              <dd className="mt-1.5 text-[9px] leading-snug text-[#7a7090]">{s.label}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-10">
          <Title n="01">Experience</Title>
          <ol className="relative space-y-6 border-l-2 border-[#e2d8f6] pl-6">
            {cv.experience.map((r) => (
              <li key={r.organisation + r.start} className="cv-keep relative">
                <span className="absolute top-1 -left-[33px] size-4 rounded-full border-4 border-[#faf8fd] bg-gradient-to-br from-[#4a2a86] to-[#9a7bd2]" />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[14px] font-bold tracking-[-0.01em] text-[#1d1430]">{r.title}</h3>
                    <p className="text-[11px] font-medium text-[#6a45b0]">
                      {r.organisation} · {r.sector}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="rounded-full bg-[#ece5fa] px-2.5 py-1 text-[9.5px] font-semibold text-[#4a2a86]">
                      {r.start} – {r.end}
                    </span>
                    <p className="mt-1.5 text-[9.5px] text-[#9a90ad]">
                      {r.mode} · {r.location}
                    </p>
                  </div>
                </div>
                <ul className="mt-2 space-y-1">
                  {r.duties.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span className="mt-[7px] size-1 shrink-0 rounded-full bg-[#9a7bd2]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="cv-keep mt-10">
          <Title n="02">Education</Title>
          {cv.education.map((d) => (
            <div key={d.institution} className="rounded-2xl border border-[#e7e0f5] bg-white p-5">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[14px] font-bold text-[#1d1430]">
                  {d.award} ({d.short})
                </h3>
                <span className="text-[10px] font-semibold text-[#4a2a86]">
                  {d.start} – {d.end}
                </span>
              </div>
              <p className="text-[#6a45b0]">
                {d.institution}, {d.location}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {d.coursework.map((c) => (
                  <li key={c} className="rounded-md bg-[#f2edfb] px-2 py-0.5 text-[9.5px] text-[#4a2a86]">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </main>
    </article>
  );
}
