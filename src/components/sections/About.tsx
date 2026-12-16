import Image from "next/image";
import type { SectionProps } from "./types";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function About({ profile, t }: SectionProps) {
  return (
    <section
      id="sobre-mi"
      data-shape="0"
      data-side="left"
      data-alpha="0.35"
      aria-labelledby="about-title"
      className="mx-auto max-w-[1240px] px-5 py-28 md:px-8"
    >
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        {/* Tamaños por breakpoint calculados para que retrato + órbita (-inset-4) no desborden la columna. */}
        <Reveal className="relative mx-auto w-64 sm:w-72 lg:w-80 xl:w-96">
          <div
            className="orbit absolute -inset-4 rounded-full border border-dashed border-ember/50"
            aria-hidden
          />
          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-ember to-transparent opacity-70" aria-hidden />
          <Image
            src="/photo.jpg"
            alt={t.about.portraitAlt}
            width={480}
            height={480}
            priority={false}
            className="relative aspect-square w-full rounded-full object-cover"
          />
        </Reveal>
        <div>
          <SectionHeading id="about-title" kicker={t.about.kicker} title={t.about.title} />
          <Reveal>
            <p className="max-w-2xl text-lg text-ash">{profile.about.lead}</p>
          </Reveal>

          {/* Áreas de especialización, en el orden definido en el contenido. */}
          <Reveal delay={80} className="mt-8">
            <h3 className="font-display text-lg font-semibold text-bone">{t.about.specialties}</h3>
            <ul className="mt-4 max-w-2xl space-y-3">
              {profile.about.specialties.map((s) => (
                <li key={s} className="flex gap-3 text-ash">
                  <span className="mt-2.5 block size-1.5 shrink-0 rounded-full bg-ember" aria-hidden />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className="mt-8">
            <h3 className="font-display text-lg font-semibold text-bone">{t.about.preferredStack}</h3>
            <ul className="mt-4 flex max-w-2xl flex-wrap gap-2">
              {profile.about.preferredStack.map((tool) => (
                <li key={tool} className="rounded-full bg-bone/[0.06] px-3 py-1 text-sm text-bone/90">
                  {tool}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
