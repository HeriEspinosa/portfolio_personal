import { CopyEmail } from "../CopyEmail";
import { Reveal } from "../Reveal";
import type { SectionProps } from "./types";

const pill =
  "flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-bone transition hover:border-ember hover:text-ember";

export function Contact({ profile, t }: SectionProps) {
  const whatsapp = `https://wa.me/${profile.phone.replace("+", "")}`;

  return (
    <section
      id="contacto"
      data-shape="3"
      data-side="center"
      data-alpha="0.6"
      aria-labelledby="contact-title"
      className="mx-auto flex min-h-[80svh] max-w-[1240px] flex-col justify-center px-5 py-28 text-center md:px-8"
    >
      <Reveal>
        <p className="mb-4 text-sm text-ember">{t.contact.kicker}</p>
        <h2 id="contact-title" className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-bone">
          {t.contact.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ash">{t.contact.body}</p>
      </Reveal>
      <Reveal delay={120} className="mt-10 flex flex-col items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="font-display text-lg font-medium break-all text-bone underline decoration-ember decoration-2 underline-offset-8 transition hover:text-ember md:text-2xl"
        >
          {profile.email}
        </a>
        <a href={`tel:${profile.phone}`} className="font-display text-lg text-ash transition hover:text-ember md:text-xl">
          {profile.phoneDisplay}
        </a>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <CopyEmail email={profile.email} labels={t.contact} />
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={pill}>
            WhatsApp
          </a>
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={pill}>
              {l.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
