import type { Locale } from "./config";

type Section = { kicker: string; title: string };

export type UiDict = {
  skip: string;
  nav: { about: string; projects: string; experience: string; stack: string; contact: string; primary: string };
  switchLabel: string;
  switchTo: string;
  hero: { ctaPrimary: string; ctaSecondary: string };
  about: Section & { portraitAlt: string; specialties: string; preferredStack: string };
  projects: Section & { stackLabel: string; linksLabel: string; upcoming: string };
  experience: Section;
  stack: Section & { languages: string; credentials: string };
  contact: { kicker: string; title: string; body: string; copy: string; copied: string; copyError: string };
  /** focus: línea corta de especialidades que se muestra en la imagen Open Graph. */
  meta: { title: string; description: string; focus: string };
};

export const ui: Record<Locale, UiDict> = {
  es: {
    skip: "Saltar al contenido",
    nav: { about: "Sobre mí", projects: "Proyectos", experience: "Experiencia", stack: "Stack", contact: "Contacto", primary: "Principal" },
    switchLabel: "EN",
    switchTo: "Ver el sitio en inglés",
    hero: { ctaPrimary: "Ver proyectos", ctaSecondary: "Contactar" },
    about: {
      kicker: "Sobre mí",
      title: "Soluciones de software empresarial, de la idea a producción",
      portraitAlt: "Retrato de Heri Espinosa",
      specialties: "Me especializo en",
      preferredStack: "Mi stack preferido",
    },
    projects: {
      kicker: "Proyectos",
      title: "Proyectos destacados: de la base de datos a la inteligencia artificial",
      stackLabel: "Stack",
      linksLabel: "Enlaces",
      upcoming: "Próximamente",
    },
    experience: { kicker: "Experiencia", title: "Trayectoria: de la administración de datos al desarrollo de productos" },
    stack: { kicker: "Stack", title: "Tecnologías y herramientas", languages: "Experiencia por lenguaje (años)", credentials: "Formación y certificaciones" },
    contact: {
      kicker: "Contacto",
      title: "¿Conversamos sobre su próximo proyecto?",
      body: "Desarrollo full stack, soluciones con IA, implementaciones e integraciones con NetSuite y administración de bases de datos SQL Server.",
      copy: "Copiar correo",
      copied: "Correo copiado",
      copyError: "No se pudo copiar",
    },
    meta: {
      title: "Heri Espinosa · Ingeniero de Software Full Stack | IA, NetSuite y SQL Server",
      description:
        "Heri Espinosa, Ingeniero en Informática con más de 5 años de experiencia: desarrollo full stack en JavaScript/TypeScript, soluciones con IA (LLMs, agentes, RAG), Oracle NetSuite (SuiteScript) y SQL Server.",
      focus: "Full stack · IA · NetSuite · SQL Server",
    },
  },
  en: {
    skip: "Skip to content",
    nav: { about: "About", projects: "Projects", experience: "Experience", stack: "Stack", contact: "Contact", primary: "Main" },
    switchLabel: "ES",
    switchTo: "Ver el sitio en español",
    hero: { ctaPrimary: "View projects", ctaSecondary: "Get in touch" },
    about: {
      kicker: "About",
      title: "Enterprise software solutions, from idea to production",
      portraitAlt: "Portrait of Heri Espinosa",
      specialties: "Areas of expertise",
      preferredStack: "Preferred stack",
    },
    projects: {
      kicker: "Projects",
      title: "Featured projects: from the database to artificial intelligence",
      stackLabel: "Stack",
      linksLabel: "Links",
      upcoming: "Coming soon",
    },
    experience: { kicker: "Experience", title: "Career path: from data administration to product development" },
    stack: { kicker: "Stack", title: "Technologies and tools", languages: "Experience by language (years)", credentials: "Education and certifications" },
    contact: {
      kicker: "Contact",
      title: "Let's discuss your next project",
      body: "Full stack development, AI solutions, NetSuite implementations and integrations, and SQL Server database administration.",
      copy: "Copy email",
      copied: "Email copied",
      copyError: "Couldn't copy",
    },
    meta: {
      title: "Heri Espinosa · Full Stack Software Engineer | AI, NetSuite & SQL Server",
      description:
        "Heri Espinosa, Computer Engineer with 5+ years of experience: full stack JavaScript/TypeScript development, AI solutions (LLMs, agents, RAG), Oracle NetSuite (SuiteScript) and SQL Server.",
      focus: "Full stack · AI · NetSuite · SQL Server",
    },
  },
};
