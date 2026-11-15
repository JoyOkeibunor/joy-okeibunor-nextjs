import { Art } from "./Art";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
};

export function SectionHeading({ index, label, title, intro, tone = "dark", align = "left" }: Props) {
  const light = tone === "light";
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-xl"} data-reveal>
      <div
        className={`flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] ${
          light ? "text-royal" : "text-gold"
        } ${center ? "justify-center" : ""}`}
      >
        <span className="font-display text-base italic tracking-normal normal-case">{index}</span>
        <span className={`h-px w-10 ${light ? "bg-royal/40" : "bg-gold/50"}`} />
        <span>{label}</span>
      </div>
      <h2
        className={`mt-6 font-display text-5xl leading-[1.02] font-medium sm:text-6xl ${
          light ? "text-aubergine" : "text-ivory"
        }`}
      >
        {title}
      </h2>
      {center && <Art src="/art/ornament.svg" width={260} height={24} className="mx-auto mt-6 h-auto w-[200px]" />}
      {intro && (
        <p className={`mt-6 text-lg leading-relaxed ${light ? "text-aubergine/70" : "text-mist"}`}>{intro}</p>
      )}
    </div>
  );
}
