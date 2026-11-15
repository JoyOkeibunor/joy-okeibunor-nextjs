import { profile } from "@/data/profile";
import { Art } from "./Art";
import { Portrait } from "./Portrait";
import { RoleRotator } from "./RoleRotator";

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 lg:pt-24">
      {/* arty background */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Art
          src="/art/hero-art.svg"
          width={1600}
          height={1000}
          priority
          className="animate-breathe absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <p className="animate-rise font-display text-2xl text-gold-soft italic sm:text-3xl">{profile.greeting}</p>
          <h1 className="mt-2 font-display text-[clamp(3.6rem,10vw,8.5rem)] leading-[0.95] font-medium tracking-tight">
            <span className="block animate-rise [--d:120ms]">{profile.firstName}</span>
            <span className="block animate-rise pb-2 [--d:220ms]">{profile.lastName}</span>
          </h1>
          <p className="mt-8 max-w-xl animate-rise font-display text-[1.9rem] leading-tight text-ivory/90 [--d:360ms] sm:text-[2.4rem]">
            <span className="text-mist">{profile.rolePrefix}</span> <RoleRotator roles={profile.roles} />
          </p>
        </div>

        <Portrait />
      </div>
    </section>
  );
}
