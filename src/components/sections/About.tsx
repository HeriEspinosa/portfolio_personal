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
        <Reveal className="relative mx-auto w-56 md:w-72">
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
            className="relative aspect-square w-full rounded-full object-cover grayscale-[35%]"
          />
        </Reveal>
        <div>
          <SectionHeading id="about-title" kicker={t.about.kicker} title={t.about.title} />
          {profile.about.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className="mb-4 max-w-2xl text-lg text-ash">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <ul className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profile.pillars.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 90} className="edge glass flex flex-col rounded-2xl p-6">
            <span className="mb-6 block size-2 rounded-full bg-ember" aria-hidden />
            <h3 className="font-display text-lg font-semibold text-bone">{p.title}</h3>
            <p className="mt-2 flex-1 text-[15px] text-ash">{p.summary}</p>
            <p className="mt-5 text-sm text-bone/80">{p.tools.join(" · ")}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
