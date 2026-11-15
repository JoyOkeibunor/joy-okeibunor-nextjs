import { contactItems, type Cv } from "@/lib/cv";

const LINE = 24; // px, pleading-paper rhythm
const letters = "abcdefghijklmnopqrstuvwxyz";
const roman = ["I", "II", "III", "IV", "V", "VI"];

function Article({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[24px]">
      <h2 className="text-center text-[12.5px] font-semibold tracking-[0.22em] uppercase">
        Article {roman[n - 1]} — {title}
      </h2>
      <div className="mt-[12px]">{children}</div>
    </section>
  );
}

function Seal({ initials }: { initials: string }) {
  const teeth = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    return `${50 + Math.cos(a) * 47},${50 + Math.sin(a) * 47}`;
  });
  return (
    <svg viewBox="0 0 100 100" className="size-[92px] drop-shadow-[0_3px_4px_rgba(90,10,20,.35)]" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#b83a48" />
          <stop offset="1" stopColor="#6e1520" />
        </radialGradient>
        <path id="sealring" d="M50,50 m-30,0 a30,30 0 1,1 60,0 a30,30 0 1,1 -60,0" />
      </defs>
      <polygon points={teeth.join(" ")} fill="url(#wax)" />
      <circle cx="50" cy="50" r="38" fill="url(#wax)" stroke="#e7a3a9" strokeOpacity=".35" />
      <circle cx="50" cy="50" r="22" fill="none" stroke="#f4c9cd" strokeOpacity=".5" />
      <text fontSize="6.3" fill="#f7d7da" letterSpacing="1.4" fontFamily="var(--nf-garamond)">
        <textPath href="#sealring">FIDELITY · DILIGENCE · DISCRETION ·</textPath>
      </text>
      <text x="50" y="57" textAnchor="middle" fontSize="20" fontStyle="italic" fill="#fbe3e5" fontFamily="var(--nf-garamond)">
        {initials}
      </text>
    </svg>
  );
}

export function Legal({ cv }: { cv: Cv }) {
  const { profile } = cv;
  return (
    <article data-cv="legal"
      className="cv-sheet relative overflow-hidden bg-[#fbf8f1] font-garamond text-[13px] text-[#1d1a24]"
      style={{ lineHeight: `${LINE}px` }}
    >
      {/* pleading paper: numbered margin and rules */}
      <div className="pointer-events-none absolute inset-y-0 left-[70px] w-[5px] border-x border-[#8a1f2c]/55" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-[48px] w-px bg-[#8a1f2c]/35" aria-hidden />
      <ol className="pointer-events-none absolute top-[48px] left-0 w-[58px] text-right text-[10px] text-[#9c8f86]" aria-hidden>
        {Array.from({ length: 100 }, (_, i) => (
          <li key={i} style={{ height: LINE }}>
            {i + 1}
          </li>
        ))}
      </ol>

      <div className="cv-flow relative py-[48px] pr-[78px] pl-[108px]">
        <header className="text-center">
          <p className="text-[10.5px] tracking-[0.3em] uppercase">In the matter of the professional record of</p>
          <h1 className="mt-[12px] text-[34px] leading-[39px] font-medium tracking-[0.18em] uppercase">{profile.name}</h1>
          <p className="text-[13.5px] italic">{cv.headline}</p>
          <div className="mx-auto mt-[12px] h-[4px] w-full border-y border-[#1d1a24]" />
          <p className="mt-[8px] text-[11px]">
            {contactItems(cv).map((c, i) => (
              <span key={c.label}>
                {i > 0 && <span className="mx-2 text-[#8a1f2c]">§</span>}
                {c.href ? <a href={c.href}>{c.label}</a> : c.label}
              </span>
            ))}
          </p>
        </header>

        <section className="mt-[24px] text-justify">
          <p>
            <span className="font-semibold tracking-[0.15em]">WHEREAS</span> the Candidate is a{" "}
            {cv.summary.charAt(0).toLowerCase() + cv.summary.slice(1)}
          </p>
          <p className="mt-[12px]">
            <span className="font-semibold tracking-[0.15em]">AND WHEREAS</span> the Candidate is{" "}
            {cv.objective.charAt(0).toLowerCase() + cv.objective.slice(1)}
          </p>
          <p className="mt-[12px]">
            <span className="font-semibold tracking-[0.15em]">NOW, THEREFORE,</span> the following record is presented:
          </p>
        </section>

        <Article n={1} title="Professional Experience">
          {cv.experience.map((r, i) => (
            <div key={r.organisation + r.start} className="cv-keep mt-[12px]">
              <p>
                <span className="font-semibold">1.{i + 1}&nbsp;&nbsp;{r.title}</span>, {r.organisation} ({r.sector}),{" "}
                {r.mode}, {r.location}. <span className="italic">{r.start} – {r.end}.</span>
              </p>
              <ol className="pl-8">
                {r.duties.map((d, j) => (
                  <li key={d} className="flex gap-3 text-justify">
                    <span className="shrink-0">({letters[j]})</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </Article>

        <Article n={2} title="Education">
          {cv.education.map((d, i) => (
            <div key={d.institution} className="cv-keep">
              <p>
                <span className="font-semibold">
                  2.{i + 1}&nbsp;&nbsp;{d.award} ({d.short})
                </span>
                , {d.institution}, {d.location}. <span className="italic">{d.start} – {d.end}.</span>
              </p>
              <p className="pl-8">Relevant coursework: {d.coursework.join("; ")}.</p>
            </div>
          ))}
        </Article>

        <Article n={3} title="Competencies">
          <p className="text-justify">
            <span className="font-semibold">3.1&nbsp;&nbsp;Skills.</span> {cv.skills.join("; ")}.
          </p>
          <p className="text-justify">
            <span className="font-semibold">3.2&nbsp;&nbsp;Tools.</span> {cv.tools.join("; ")}.
          </p>
          <p className="text-justify">
            <span className="font-semibold">3.3&nbsp;&nbsp;Strengths.</span> {cv.strengths.join("; ")}.
          </p>
        </Article>

        <section className="cv-keep mt-[24px]">
          <h2 className="text-center text-[12.5px] font-semibold tracking-[0.22em] uppercase">
            Schedule A — Record of Performance
          </h2>
          <table className="mt-[12px] w-full border-y border-[#1d1a24] text-left">
            <tbody>
              {cv.stats.map((s) => (
                <tr key={s.label} className="border-b border-[#1d1a24]/15 last:border-0">
                  <td className="w-[90px] font-semibold">{s.display ?? `${s.prefix ?? ""}${s.value}${s.suffix ?? ""}`}</td>
                  <td>{s.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="cv-keep mt-[36px] flex items-end justify-between">
          <div>
            <p className="italic">
              In witness whereof, the Candidate has set her hand to this record in {cv.signedAt}.
            </p>
            <p className="mt-[12px] font-garamond text-[30px] leading-[39px] text-[#2a1840] italic">{profile.name}</p>
            <div className="w-[240px] border-t border-[#1d1a24]" />
            <p className="text-[10.5px] tracking-[0.2em] uppercase">Signed · {profile.name}, Candidate</p>
          </div>
          <Seal initials={profile.initials} />
        </section>
      </div>
    </article>
  );
}
