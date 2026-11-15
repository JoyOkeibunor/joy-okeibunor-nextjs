import { ribbon } from "@/data/expertise";

export function Ribbon() {
  const row = [...ribbon, ...ribbon];
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-plum/60 py-6" aria-hidden>
      <div className="flex w-max animate-marquee">
        {row.map((word, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display text-3xl text-gold-soft/90 italic">
            {word}
            <span className="mx-10 text-base not-italic text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
