import { Art } from "./Art";
import { profile } from "@/data/profile";
import { CopyEmail } from "./CopyEmail";
import { Icon } from "./Icon";

export function Contact() {
  const { contact } = profile;
  const items = [
    { icon: "phone" as const, label: "Phone", value: contact.phone, href: contact.phoneHref },
    { icon: "linkedin" as const, label: "LinkedIn", value: "Connect on LinkedIn", href: contact.linkedin.href },
    { icon: "pin" as const, label: "Based in", value: contact.location },
    { icon: "contract" as const, label: "Résumé", value: "Five designs, one CV", href: contact.cvPage.href },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden py-32 sm:py-44">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute top-1/2 left-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-royal/[0.1] blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Art src="/art/envelope.svg" width={240} height={170} className="animate-float mx-auto mb-10 h-auto w-[180px] sm:w-[220px]" />
        <p data-reveal className="text-xs font-semibold uppercase tracking-[0.4em] text-gold">
          <span className="font-display text-base italic tracking-normal normal-case">VII.</span> &nbsp;Contact
        </p>
        <h2 data-reveal className="mt-8 font-display text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.95] font-medium">
          Let&apos;s put it <em className="text-gold-gradient">in writing.</em>
        </h2>
        <p data-reveal className="mx-auto mt-8 max-w-xl text-lg text-mist">
          Need contracts reviewed, compliance kept in check or legal files brought to order? I&apos;d love to hear about the role.
        </p>

        {profile.availability.open && (
          <p data-reveal className="glass mx-auto mt-8 inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs text-gold-soft">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            {profile.availability.label}
          </p>
        )}

        <div data-reveal className="mt-12 flex flex-col items-center gap-5">
          <a
            href={`mailto:${contact.email}`}
            className="group relative break-all font-display text-3xl text-ivory italic sm:text-5xl"
          >
            {contact.email}
            <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-gold transition duration-500 group-hover:scale-x-100" />
          </a>
          <CopyEmail email={contact.email} />
        </div>

        <ul className="mt-20 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const inner = (
              <>
                <span className="grid size-11 place-items-center rounded-xl border border-gold/30 text-gold transition group-hover:bg-gold group-hover:text-ink">
                  <Icon name={it.icon} className="size-5" />
                </span>
                <span>
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-mist">{it.label}</span>
                  <span className="mt-1 block whitespace-nowrap text-ivory">{it.value}</span>
                </span>
              </>
            );
            const cls =
              "group flex h-full items-center gap-4 rounded-2xl border border-ivory/[0.08] bg-ink-2/70 p-5 backdrop-blur transition hover:border-gold/40";
            return (
              <li key={it.label} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                {it.href ? (
                  <a
                    href={it.href}
                    className={cls}
                    {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
