import type { SectionProps } from "./types";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Experience({ profile, t }: SectionProps) {
  return (
    <section
      id="experiencia"
      data-shape="2"
      data-side="right"
      data-alpha="0.5"
      aria-labelledby="experience-title"
      className="mx-auto max-w-[1240px] px-5 py-28 md:px-8"
    >
      <SectionHeading id="experience-title" kicker={t.experience.kicker} title={t.experience.title} />
      <ol className="relative max-w-3xl border-l border-line">
        {profile.jobs.map((j, i) => (
          <Reveal as="li" key={j.company} delay={i * 90} className="relative pb-12 pl-8 last:pb-0">
            <span
              className={`absolute top-2 -left-[5px] size-[9px] rounded-full ${i === 0 ? "bg-ember shadow-[0_0_16px_4px_rgb(255_91_46/0.5)]" : "bg-ash"}`}
              aria-hidden
            />
            <p className="text-sm text-ash">{j.period}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-bone">{j.role}</h3>
            <p className="text-ember">{j.company}</p>
            <ul className="mt-4 space-y-2">
              {j.points.map((pt) => (
                <li key={pt} className="text-[15px] text-ash">
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
