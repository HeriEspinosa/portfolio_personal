export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Ruta pública de cada idioma. Español es el idioma por defecto (sin prefijo). */
export const localePath: Record<Locale, string> = { es: "/", en: "/en" };
export const ogLocale: Record<Locale, string> = { es: "es_DO", en: "en_US" };
