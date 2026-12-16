import { localePath, type Locale } from "@/i18n/config";
import type { UiDict } from "@/i18n/ui";
import Image from "next/image";

type Props = { name: string; locale: Locale; t: UiDict };

export function Nav({ name, locale, t }: Props) {
  const items = [
    { href: "#sobre-mi", label: t.nav.about },
    { href: "#proyectos", label: t.nav.projects },
    { href: "#experiencia", label: t.nav.experience },
    { href: "#stack", label: t.nav.stack },
  ];
  const other: Locale = locale === "es" ? "en" : "es";

  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <nav
        aria-label={t.nav.primary}
        className="glass mx-3 mt-3 flex max-w-400 items-center justify-between gap-3 rounded-full px-3 py-2 sm:mx-4 xl:mx-auto"
      >
        <a
          href="#inicio"
          className="flex min-h-11 items-center gap-3 font-display font-semibold"
        >
          <Image
            src={"/photo.jpg"}
            alt="HE"
            width={40}
            height={40}
            className="grid size-8 place-items-center rounded-full bg-ember text-xs text-white"
            aria-hidden
          ></Image>
          <span className="hidden sm:inline">{name}</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {items.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                className="rounded-full px-4 py-2.5 text-sm text-ash transition hover:text-bone"
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          {/* Enlace normal (no <Link>): cada idioma tiene su propio root layout con su lang. */}
          <a
            href={localePath[other]}
            hrefLang={other}
            lang={other}
            aria-label={t.switchTo}
            className="grid min-h-11 min-w-11 place-items-center rounded-full border border-line text-sm font-semibold text-bone transition hover:border-ember hover:text-ember"
          >
            {t.switchLabel}
          </a>
          <a
            href="#contacto"
            className="flex min-h-11 items-center rounded-full bg-bone px-5 text-sm font-semibold text-void transition hover:bg-ember"
          >
            {t.nav.contact}
          </a>
        </div>
      </nav>
    </header>
  );
}
