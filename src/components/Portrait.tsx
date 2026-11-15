import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { heroBadges } from "@/data/stats";
import { profile } from "@/data/profile";
import { Seal } from "./Seal";

function photoExists(src: string) {
  return Boolean(src) && existsSync(path.join(process.cwd(), "public", src));
}

export function Portrait() {
  const { photo } = profile;
  const hasPhoto = photoExists(photo.src);

  return (
    <div className="relative mx-auto w-full max-w-[25rem] animate-rise [--d:300ms] lg:max-w-[27rem]">
      {/* halo */}
      <div className="absolute -inset-16 -z-10 rounded-full bg-royal/30 blur-3xl" aria-hidden />

      <div className="relative aspect-[4/5]">
        {/* offset frame */}
        <div className="absolute -inset-3 rounded-t-full border border-gold/25 sm:-inset-5" aria-hidden />
        <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-full border border-amethyst/15 sm:-inset-5" aria-hidden />

        {/* arch */}
        <div className="absolute inset-0 overflow-hidden rounded-t-full bg-gradient-to-b from-plum-2 via-plum to-ink-2 ring-1 ring-gold/50">
          {hasPhoto ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              sizes="(min-width: 1024px) 27rem, 90vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center" role="img" aria-label={photo.alt}>
              <div className="absolute inset-x-10 top-10 bottom-0 rounded-t-full border border-gold/15" />
              <div className="absolute inset-x-20 top-20 bottom-0 rounded-t-full border border-gold/10" />
              <span className="font-display text-[9rem] leading-none italic text-gold-gradient">
                {profile.initials}
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
        </div>

        {/* seal */}
        <Seal
          text="LEGAL OPERATIONS ✦ COMPLIANCE ✦ RESEARCH ✦ "
          center={profile.initials}
          className="absolute -bottom-8 -left-6 size-28 sm:-left-12 sm:size-36"
        />

        {/* figures */}
        <ul className="absolute top-1/4 -right-3 hidden flex-col gap-3 sm:flex lg:-right-6">
          {heroBadges.map((b, i) => (
            <li
              key={b.label}
              className="animate-float rounded-2xl border border-gold/20 bg-ink/75 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-md"
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <div className="font-display text-3xl leading-none text-gold-gradient">{b.value}</div>
              <div className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-mist">{b.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
