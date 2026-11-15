import Image from "next/image";
import { heroBadges } from "@/data/stats";
import { profile } from "@/data/profile";
import { publicFileExists } from "@/lib/photo";

export function Portrait() {
  const { photo } = profile;
  const hasPhoto = publicFileExists(photo.src);

  return (
    <div className="relative mx-auto w-full max-w-[23rem] animate-rise [--d:300ms] lg:max-w-[26rem]">
      <div className="relative aspect-[4/5]">
        {/* single hairline frame */}
        <div className="absolute -inset-3 rounded-t-full border border-gold/30 sm:-inset-4" aria-hidden />

        <div className="absolute inset-0 overflow-hidden rounded-t-full bg-gradient-to-b from-plum-2 via-plum to-ink-2 shadow-[0_40px_120px_-30px_rgba(91,56,150,.7)] ring-1 ring-gold/50">
          {hasPhoto ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              sizes="(min-width: 1024px) 26rem, 90vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center" role="img" aria-label={photo.alt}>
              <span className="font-display text-[8rem] leading-none text-gold-gradient italic">{profile.initials}</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
        </div>

        {/* stats */}
        <ul className="absolute top-[18%] -right-3 hidden flex-col gap-3 sm:flex lg:-right-10">
          {heroBadges.map((b, i) => (
            <li
              key={b.label}
              className="glass animate-float rounded-2xl px-4 py-3"
              style={{ animationDelay: `${i * 0.9}s` }}
            >
              <div className="font-display text-3xl leading-none text-gold-gradient">{b.value}</div>
              <div className="mt-1 text-[0.62rem] font-semibold tracking-[0.2em] text-mist uppercase">{b.label}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* stats on phones */}
      <ul className="glass mt-8 grid grid-cols-3 divide-x divide-white/10 rounded-2xl py-3 text-center sm:hidden">
        {heroBadges.map((b) => (
          <li key={b.label} className="px-2">
            <div className="font-display text-2xl leading-none text-gold-gradient">{b.value}</div>
            <div className="mt-1 text-[0.58rem] font-semibold tracking-[0.14em] text-mist uppercase">{b.label}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
