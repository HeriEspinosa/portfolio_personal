import type { Locale } from "./config";

type Section = { kicker: string; title: string };

export type UiDict = {
  skip: string;
  nav: { about: string; projects: string; experience: string; stack: string; contact: string; primary: string };
  switchLabel: string;
  switchTo: string;
  hero: { ctaPrimary: string; ctaSecondary: string };
  about: Section & { portraitAlt: string };
  projects: Section & { stackLabel: string; linksLabel: string; upcoming: string };
  experience: Section;
  stack: Section & { languages: string; credentials: string };
  contact: { kicker: string; title: string; body: string; copy: string; copied: string; copyError: string };
  meta: { title: string; description: string };
};

export const ui: Record<Locale, UiDict> = {
  es: {
    skip: "Saltar al contenido",
    nav: { about: "Sobre mí", projects: "Proyectos", experience: "Experiencia", stack: "Stack", contact: "Contacto", primary: "Principal" },
    switchLabel: "EN",
    switchTo: "Ver el sitio en inglés",
    hero: { ctaPrimary: "Ver proyectos", ctaSecondary: "Hablemos" },
    about: { kicker: "Sobre mí", title: "Software empresarial que llega a producción", portraitAlt: "Retrato de Heri Espinosa" },
    projects: { kicker: "Proyectos", title: "Sistemas en producción, de la base de datos a la IA", stackLabel: "Stack", linksLabel: "Enlaces", upcoming: "Próximamente" },
    experience: { kicker: "Experiencia", title: "De administrar datos a construir productos completos" },
    stack: { kicker: "Stack", title: "Herramientas que uso a diario", languages: "Años por lenguaje", credentials: "Formación y certificaciones" },
    contact: {
      kicker: "Contacto",
      title: "¿Construimos algo juntos?",
      body: "Proyectos full stack, integraciones con NetSuite, optimización de bases de datos o soluciones con IA.",
      copy: "Copiar correo",
      copied: "Correo copiado",
      copyError: "No se pudo copiar",
    },
    meta: {
      title: "Heri Espinosa · Full Stack, DBA, NetSuite e IA",
      description:
        "Heri Espinosa, ingeniero de software full stack: TypeScript, SQL Server, Oracle NetSuite e IA aplicada (RAG, agentes, MCP).",
    },
  },
  en: {
    skip: "Skip to content",
    nav: { about: "About", projects: "Projects", experience: "Experience", stack: "Stack", contact: "Contact", primary: "Main" },
    switchLabel: "ES",
    switchTo: "Ver el sitio en español",
    hero: { ctaPrimary: "See projects", ctaSecondary: "Let's talk" },
    about: { kicker: "About", title: "Enterprise software that ships to production", portraitAlt: "Portrait of Heri Espinosa" },
    projects: { kicker: "Projects", title: "Production systems, from the database to AI", stackLabel: "Stack", linksLabel: "Links", upcoming: "Coming soon" },
    experience: { kicker: "Experience", title: "From managing data to building complete products" },
    stack: { kicker: "Stack", title: "Tools I use every day", languages: "Years per language", credentials: "Education and certifications" },
    contact: {
      kicker: "Contact",
      title: "Shall we build something together?",
      body: "Full stack projects, NetSuite integrations, database optimization or AI solutions.",
      copy: "Copy email",
      copied: "Email copied",
      copyError: "Couldn't copy",
    },
    meta: {
      title: "Heri Espinosa · Full Stack, DBA, NetSuite & AI",
      description:
        "Heri Espinosa, full stack software engineer: TypeScript, SQL Server, Oracle NetSuite and applied AI (RAG, agents, MCP).",
    },
  },
};
