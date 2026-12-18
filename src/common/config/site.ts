import { z } from "zod";

/**
 * URL pública del sitio: base de la URL canónica, los enlaces hreflang, el sitemap,
 * robots.txt y las imágenes Open Graph. Solo se usa en el servidor y en el build.
 *
 * Orden de resolución:
 * 1. NEXT_PUBLIC_SITE_URL: el dominio que se quiere anunciar (p. ej. https://tudominio.com).
 * 2. VERCEL_PROJECT_PRODUCTION_URL: variable que Vercel define sola con el dominio de
 *    producción del proyecto (sin protocolo). Evita que un despliegue sin la variable
 *    anterior publique enlaces a localhost.
 * 3. http://localhost:3000 para desarrollo local.
 *
 * Una URL mal escrita rompe el build en vez de publicar metadatos incorrectos.
 */
const SiteUrlSchema = z.url({ protocol: /^https?$/, error: "NEXT_PUBLIC_SITE_URL debe ser una URL http(s) válida" });

const LOCAL_URL = "http://localhost:3000";

function resolveSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return new URL(SiteUrlSchema.parse(explicit));

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) return new URL(SiteUrlSchema.parse(`https://${vercelHost}`));

  return new URL(LOCAL_URL);
}

export const SITE_URL: URL = resolveSiteUrl();

/** Convierte una ruta del sitio ("/", "/en", "/sitemap.xml") en URL absoluta. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
