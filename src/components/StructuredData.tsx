import { buildPortfolioJsonLd, serializeJsonLd } from "@/common/seo/structuredData";
import type { Profile } from "@/content/schema";
import type { Locale } from "@/i18n/config";
import type { UiDict } from "@/i18n/ui";

type Props = { profile: Profile; locale: Locale; meta: UiDict["meta"] };

/**
 * Inserta el JSON-LD de la página (ver src/common/seo/structuredData.ts).
 * Es un Server Component: el <script> llega en el HTML estático y no añade JavaScript al cliente.
 * Se usa un <script> nativo y no next/script, porque son datos y no código ejecutable.
 */
export function StructuredData({ profile, locale, meta }: Props) {
  const json = serializeJsonLd(buildPortfolioJsonLd(profile, locale, meta));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
