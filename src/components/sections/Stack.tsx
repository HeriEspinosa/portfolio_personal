import type { SectionProps } from "./types";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Stack({ profile, t }: SectionProps) {
  const education = profile.credentials.filter((c) => c.kind === "education");
  const certs = profile.credentials.filter((c) => c.kind === "certification");

  return (
    <section
      id="stack"
      data-shape="2"
      data-side="left"
      data-alpha="0.3"
      aria-labelledby="stack-title"
      className="mx-auto max-w-[1240px] px-5 py-28 md:px-8"
    >
      <SectionHeading id="stack-title" kicker={t.stack.kicker} title={t.stack.title} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {profile.stack.map((g, i) => (
          <Reveal key={g.group} delay={i * 60} className="glass rounded-2xl p-6">
            <h3 className="font-display text-base font-semibold text-bone">{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li key={t} className="rounded-full bg-bone/[0.06] px-3 py-1 text-sm text-bone/90">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Reveal>
          <h3 className="font-display text-xl font-semibold text-bone">{t.stack.languages}</h3>
          <ul className="mt-6 space-y-3">
            {profile.languages.map((l) => {
              const years = Number.parseFloat(l.years);
              const pct = Math.min(100, (years / 6.5) * 100);
              return (
                <li key={l.name} className="grid grid-cols-[7rem_minmax(0,1fr)_3rem] items-center gap-3 text-sm">
                  <span className="text-bone">{l.name}</span>
                  <span className="h-1.5 rounded-full bg-line" aria-hidden>
                    <span className="block h-full rounded-full bg-gradient-to-r from-ember/60 to-ember" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="text-right text-ash">{l.years}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <h3 className="font-display text-xl font-semibold text-bone">{t.stack.credentials}</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {[...education, ...certs].map((c) => (
              <li key={c.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <span className="text-bone">{c.title}</span>
                <span className="text-sm text-ash">
                  {c.issuer} · {c.date}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
