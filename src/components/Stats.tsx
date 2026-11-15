import { stats } from "@/data/stats";
import { CountUp } from "./CountUp";

export function Stats() {
  return (
    <section aria-label="Track record" className="relative border-y border-gold/10 bg-gradient-to-b from-ink-2 to-ink">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            data-reveal
            style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
            className={`flex flex-col border-gold/10 px-4 py-12 sm:px-8 ${i > 0 ? "lg:border-l" : ""} ${
              i % 2 === 1 ? "border-l lg:border-l" : ""
            } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`}
          >
            <dt className="order-2 mt-3 text-sm leading-snug text-mist">{s.label}</dt>
            <dd className="order-1 font-display text-6xl leading-none font-medium text-gold-gradient sm:text-7xl">
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} display={s.display} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
