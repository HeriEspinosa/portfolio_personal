import type { SectionProps } from "./types";

/**
 * El hero usa la entrada CSS `.rise` en lugar de <Reveal>: es lo primero que se ve y
 * contiene el elemento LCP, así que no debe esperar a que hidrate JavaScript.
 */
export function Hero({ profile, t }: SectionProps) {
  return (
    <section
      id="inicio"
      data-shape="0"
      data-side="right"
      data-alpha="1"
      aria-labelledby="hero-title"
      className="relative mx-auto flex min-h-svh max-w-[1240px] flex-col justify-end px-5 pt-32 pb-12 md:justify-center md:px-8"
    >
      <div className="max-w-2xl">
        <div className="rise">
          <p className="mb-6 flex items-center gap-3 text-sm text-ash">
            <span className="relative flex size-2.5" aria-hidden>
              <span className="absolute inset-0 animate-ping rounded-full bg-ember opacity-60 motion-reduce:animate-none" />
              <span className="relative size-2.5 rounded-full bg-ember" />
            </span>
            {profile.location}
          </p>
        </div>
        <div className="rise [--delay:80ms]">
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.6rem,6.2vw,5.25rem)] leading-[0.98] font-semibold tracking-tight text-bone"
          >
            Heri
            <br />
            Espinosa
          </h1>
        </div>
        <div className="rise [--delay:160ms]">
          <p className="mt-5 font-display text-lg font-medium text-ember md:text-xl">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-lg text-ash">{profile.intro}</p>
        </div>
        <div className="rise mt-8 flex flex-wrap gap-3 [--delay:240ms]">
          <a
            href="#proyectos"
            className="flex min-h-12 items-center rounded-full bg-ember px-6 font-semibold text-void transition hover:bg-bone"
          >
            {t.hero.ctaPrimary}
          </a>
          <a
            href="#contacto"
            className="flex min-h-12 items-center rounded-full border border-line px-6 text-bone transition hover:border-bone"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>

      <dl className="rise [--delay:320ms] mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-4">
        {profile.stats.map((s) => (
          // Sin backdrop-blur: sobre la escena animada se recalculaba en cada frame y,
          // con el fondo al 80 % de opacidad, el desenfoque apenas se percibía.
          <div key={s.label} className="bg-void/80 p-5 md:p-6">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-2xl font-semibold text-bone md:text-3xl">{s.value}</dd>
            <dd className="mt-1 text-sm leading-snug text-ash">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
