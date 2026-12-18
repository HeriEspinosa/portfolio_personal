import { absoluteUrl } from "@/common/config/site";
import type { Profile } from "@/content/schema";
import { localePath, locales, type Locale } from "@/i18n/config";

/**
 * Datos estructurados (JSON-LD, vocabulario schema.org) de la página del portafolio.
 * Los buscadores y asistentes de IA los leen para entender quién es la persona, a qué
 * se dedica y qué perfiles le pertenecen, más allá del texto visible.
 *
 * Se publica un @graph con tres nodos enlazados por @id:
 * - WebSite: el sitio completo, disponible en español e inglés.
 * - ProfilePage: la página de cada idioma, cuya entidad principal es la persona.
 * - Person: Heri Espinosa. Su @id es el mismo en ambos idiomas porque es la misma entidad.
 *
 * Todo sale de src/content: al cambiar el perfil, el JSON-LD se actualiza solo.
 * Validar el resultado con https://validator.schema.org o el Rich Results Test de Google.
 */

type NodeRef = { "@id": string };

type Organization = { "@type": "Organization" | "EducationalOrganization"; name: string };

interface PersonNode {
  "@type": "Person";
  "@id": string;
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  image: string;
  email: string;
  telephone: string;
  homeLocation: { "@type": "Place"; name: string };
  sameAs: string[];
  knowsAbout: string[];
  alumniOf: Organization[];
  hasCredential: {
    "@type": "EducationalOccupationalCredential";
    name: string;
    credentialCategory: "certification";
    recognizedBy: Organization;
  }[];
}

interface WebSiteNode {
  "@type": "WebSite";
  "@id": string;
  url: string;
  name: string;
  inLanguage: string[];
  publisher: NodeRef;
}

interface ProfilePageNode {
  "@type": "ProfilePage";
  "@id": string;
  url: string;
  name: string;
  description: string;
  inLanguage: Locale;
  isPartOf: NodeRef;
  mainEntity: NodeRef;
}

export interface PortfolioJsonLd {
  "@context": "https://schema.org";
  "@graph": [WebSiteNode, ProfilePageNode, PersonNode];
}

type PageMeta = { title: string; description: string };

export function buildPortfolioJsonLd(profile: Profile, locale: Locale, meta: PageMeta): PortfolioJsonLd {
  const homeUrl = absoluteUrl(localePath.es);
  const pageUrl = absoluteUrl(localePath[locale]);
  const personId = `${homeUrl}#person`;
  const websiteId = `${homeUrl}#website`;

  const person: PersonNode = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.intro,
    // La misma URL en ambos idiomas: es una sola entidad con un solo @id.
    url: homeUrl,
    image: absoluteUrl("/photo.jpg"),
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    homeLocation: { "@type": "Place", name: profile.location },
    sameAs: profile.links.map((link) => link.href),
    knowsAbout: profile.about.preferredStack,
    alumniOf: profile.credentials
      .filter((c) => c.kind === "education")
      .map((c) => ({ "@type": "EducationalOrganization", name: c.issuer })),
    hasCredential: profile.credentials
      .filter((c) => c.kind === "certification")
      .map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.title,
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: c.issuer },
      })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: profile.name,
        inLanguage: [...locales],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      person,
    ],
  };
}

/**
 * Convierte el JSON-LD en texto seguro para un <script> en línea.
 * JSON.stringify no escapa "<": un texto del perfil con "</script>" cerraría la etiqueta
 * y abriría la puerta a XSS. Se reemplaza por su escape Unicode, que el JSON lee igual.
 */
export function serializeJsonLd(data: PortfolioJsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
