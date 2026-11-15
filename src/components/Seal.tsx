import { useId } from "react";

type Props = { text: string; center: string; className?: string };

/** A slowly turning wax-seal style roundel. */
export function Seal({ text, center, className = "" }: Props) {
  const id = `seal-${useId().replace(/:/g, "")}`;
  return (
    <div className={`grid place-items-center rounded-full bg-ink/90 backdrop-blur ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow" aria-hidden>
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="#cdab68" strokeOpacity=".55" />
        <circle cx="100" cy="100" r="54" fill="none" stroke="#cdab68" strokeOpacity=".35" />
        <text fill="#e7d6aa" fontSize="13.5" fontFamily="var(--font-manrope)">
          <textPath href={`#${id}`} textLength="462" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="font-display text-3xl italic text-gold-gradient">{center}</span>
    </div>
  );
}
