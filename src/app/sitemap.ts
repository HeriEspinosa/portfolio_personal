import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/common/config/site";
import { defaultLocale, localePath, locales } from "@/i18n/config";

// Estático también en la vista previa (PREVIEW_EXPORT=1, output: export): Next exige
// declararlo en los Route Handlers. En el build normal ya se generaba en el build.
export const dynamic = "force-static";

/**
 * /sitemap.xml: una entrada por idioma (/ y /en). Cada entrada enlaza su versión en
 * el otro idioma y marca el español como x-default, igual que los hreflang del <head>.
 * Se genera en el build; lastModified es la fecha de ese build.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    es: absoluteUrl(localePath.es),
    en: absoluteUrl(localePath.en),
    "x-default": absoluteUrl(localePath[defaultLocale]),
  };
  const lastModified = new Date();

  return locales.map((locale): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(localePath[locale]),
    lastModified,
    changeFrequency: "monthly",
    priority: locale === defaultLocale ? 1 : 0.8,
    alternates: { languages },
  }));
}
