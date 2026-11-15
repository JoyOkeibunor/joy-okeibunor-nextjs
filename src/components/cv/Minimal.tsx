import { contactItems, type Cv } from "@/lib/cv";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-[150px_1fr] gap-8 border-t border-[#ebe8ef] py-6">
      <h2 className="text-[10px] font-medium tracking-[0.25em] text-[#9b95a3] uppercase">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export function Minimal({ cv }: { cv: Cv }) {
  const { profile } = cv;
  return (
    <article data-cv="minimal" className="cv-sheet bg-white px-16 py-14 font-tight text-[12px] leading-[1.65] text-[#141018]">
      <header className="pb-8">
        <h1 className="text-[56px] leading-[0.95] font-extralight tracking-[-0.035em]">
          {profile.firstName}
          <br />
          <span className="font-semibold">{profile.lastName}</span>
        </h1>
        <div className="mt-8 flex items-end justify-between gap-8">
          <p className="flex items-center gap-3 text-[13px]">
            <span className="h-px w-10 bg-[#7a52c7]" />
            {cv.headline}
          </p>
          <ul className="text-right text-[10.5px] leading-[1.8] text-[#6b6573]">
            {contactItems(cv).map((c) => (
              <li key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : c.label}</li>
            ))}
          </ul>
        </div>
      </header>

      <Row label="Profile">
        <p className="text-[13.5px] leading-[1.7] font-light">{cv.summary}</p>
        <p className="mt-3 text-[#7a52c7]">{cv.objective}</p>
      </Row>

      <Row label="Experience">
        <div className="space-y-6">
          {cv.experience.map((r) => (
            <div key={r.organisation + r.start}>
              <div className="flex items-baseline justify-between break-after-avoid">
                <h3 className="text-[14px] font-semibold tracking-[-0.01em]">{r.title}</h3>
                <span className="text-[10.5px] text-[#9b95a3] tabular-nums">
                  {r.start} — {r.end}
                </span>
              </div>
              <p className="break-after-avoid text-[#6b6573]">
                {r.organisation}, {r.location} · {r.mode}
              </p>
              <ul className="mt-2 space-y-0.5">
                {r.duties.map((d) => (
                  <li key={d} className="relative break-inside-avoid pl-4 before:absolute before:left-0 before:text-[#c4bfcb] before:content-['–']">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Row>

      <Row label="Education">
        {cv.education.map((d) => (
          <div key={d.institution} className="cv-keep">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[14px] font-semibold">
                {d.award} ({d.short})
              </h3>
              <span className="text-[10.5px] text-[#9b95a3]">
                {d.start} — {d.end}
              </span>
            </div>
            <p className="text-[#6b6573]">
              {d.institution}, {d.location}
            </p>
            <p className="mt-2">Coursework: {d.coursework.join(", ")}</p>
          </div>
        ))}
      </Row>

      <Row label="Toolkit">
        <dl className="space-y-3">
          {[
            { title: "Skills", items: cv.skills },
            { title: "Tools", items: cv.tools },
            { title: "Strengths", items: cv.strengths },
          ].map((row) => (
            <div key={row.title} className="grid break-inside-avoid grid-cols-[72px_1fr] gap-4">
              <dt className="font-semibold">{row.title}</dt>
              <dd className="text-[#3c3644]">{row.items.join("  ·  ")}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </article>
  );
}
