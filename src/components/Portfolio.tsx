import { getProfile } from "@/content";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import { Nav } from "./Nav";
import { BackgroundScene } from "./scene/BackgroundScene";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Stack } from "./sections/Stack";
import { StructuredData } from "./StructuredData";

export function Portfolio({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const t = ui[locale];
  const props = { profile, t };

  return (
    <>
      <StructuredData profile={profile} locale={locale} meta={t.meta} />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ember focus:px-4 focus:py-2 focus:text-void"
      >
        {t.skip}
      </a>
      <BackgroundScene />
      <Nav name={profile.name} locale={locale} t={t} />
      <main id="contenido" className="relative z-10">
        <Hero {...props} />
        <About {...props} />
        <Projects {...props} />
        <Experience {...props} />
        <Stack {...props} />
        <Contact {...props} />
      </main>
      <footer className="relative z-10 border-t border-line">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 py-8 text-sm text-ash md:px-8">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Next.js · React Three Fiber · TypeScript</span>
        </div>
      </footer>
    </>
  );
}
