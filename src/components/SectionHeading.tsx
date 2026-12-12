type Props = { kicker: string; title: string; id: string };

export function SectionHeading({ kicker, title, id }: Props) {
  return (
    <header className="mb-10 max-w-3xl">
      <p className="mb-3 flex items-center gap-3 text-sm text-ember">
        <span className="h-px w-8 bg-ember" aria-hidden />
        {kicker}
      </p>
      <h2 id={id} className="font-display text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-bone md:text-4xl">
        {title}
      </h2>
    </header>
  );
}
