import type { SectionProps } from "./types";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Projects({ profile, t }: SectionProps) {
  return (
    <section
      id="proyectos"
      data-shape="1"
      data-side="right"
      data-alpha="0.3"
      aria-labelledby="projects-title"
      className="mx-auto max-w-[1240px] px-5 py-28 md:px-8"
    >
      <SectionHeading id="projects-title" kicker={t.projects.kicker} title={t.projects.title} />
      {/* Tarjetas en dos columnas desde lg; dentro de cada tarjeta el contenido se apila en vertical. */}
      <ol className="grid gap-5 lg:grid-cols-2">
        {profile.projects.map((p, i) => (
          <Reveal
            as="li"
            key={p.slug}
            delay={(i % 2) * 60}
            className="edge glass flex flex-col gap-6 rounded-3xl p-6 md:p-8"
          >
            <div>
              {p.upcoming && (
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-ember/50 px-3 py-1 text-xs font-medium text-ember">
                  <span className="size-1.5 rounded-full bg-ember" aria-hidden />
                  {t.projects.upcoming}
                </span>
              )}
              <p className="text-sm text-ash">
                {p.context}
                {p.period && ` · ${p.period}`}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-bone">{p.name}</h3>
              <p className="mt-1 text-ember">{p.tagline}</p>
              {p.links && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.projects.linksLabel}>
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-11 items-center gap-1.5 rounded-full bg-bone/[0.08] px-4 text-sm text-bone transition hover:bg-ember hover:text-void"
                      >
                        {l.label}
                        <span aria-hidden>↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <ul className="space-y-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] text-ash">
                    <span className="mt-2.5 h-px w-3 flex-none bg-ember" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.projects.stackLabel}>
                {p.stack.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-[13px] text-bone/85">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
