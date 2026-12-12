import { contact, mclogLinks } from "./shared";
import { ProfileSchema, type Profile } from "./schema";

/**
 * Fuente única de contenido del sitio. Se valida con Zod al cargar el módulo,
 * así un dato mal formado rompe el build en vez de llegar a producción.
 */
const raw = {
  name: "Heri Espinosa",
  headline: "Ingeniero de software full stack",
  intro:
    "Construyo software empresarial de punta a punta: aplicaciones en TypeScript, bases de datos SQL Server y PostgreSQL, integraciones con Oracle NetSuite y soluciones con IA que llegan a producción.",
  about: [
    "Ingeniero en Informática con más de 5 años construyendo software para empresas. Trabajo en todo el ciclo: modelado de datos, APIs, interfaces y despliegue.",
    "En el último año he llevado a producción asistentes con RAG, una plataforma de logs con servidor MCP para agentes de IA y aplicaciones con cifrado de extremo a extremo, con foco en seguridad, testing automatizado y CI/CD.",
  ],
  location: "Santo Domingo, República Dominicana",
  ...contact,
  stats: [
    { value: "5+", label: "años construyendo software empresarial" },
    { value: "1.000+", label: "tests automatizados en MCSupport" },
    { value: "12", label: "herramientas MCP para investigar incidentes con IA" },
    { value: "2", label: "proveedores DGII integrados en NetSuite" },
  ],
  pillars: [
    {
      title: "Full stack TypeScript",
      summary: "Productos web completos, del modelo de datos a la interfaz, con tipado estricto y CI.",
      tools: ["Next.js", "React", "Nest.js", "Express", "Prisma", "Zod"],
    },
    {
      title: "Bases de datos",
      summary: "Modelado, optimización de consultas, índices y stored procedures en SQL Server y PostgreSQL.",
      tools: ["SQL Server", "T-SQL", "PostgreSQL", "pgvector"],
    },
    {
      title: "IA aplicada",
      summary: "Asistentes con RAG, agentes y servidores MCP que resuelven problemas reales del negocio.",
      tools: ["RAG", "MCP", "Agentes", "OpenAI", "Gemini", "Ollama"],
    },
    {
      title: "Oracle NetSuite",
      summary: "Bundles, RESTlets e integraciones con SuiteScript 2.x conectadas a sistemas externos.",
      tools: ["SuiteScript 2.x", "RESTlets", "Bundles", "APIs REST"],
    },
  ],
  projects: [
    {
      slug: "mcsupport",
      name: "MCSupport + LAU",
      tagline: "Portal de soporte con asistente de IA",
      context: "Multicomputos",
      period: "Dic 2025 – Dic 2026",
      highlights: [
        "Portal en producción para casos, actividades y base de conocimientos, sincronizado con NetSuite ERP.",
        "LAU: asistente con RAG y motor de búsqueda propio sobre la base de conocimientos.",
        "Command center con bitácoras de errores, metas y simulador; runbook, backup y disaster recovery documentados.",
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "pgvector", "RAG", "NetSuite", "PWA"],
      metric: { value: "1.000+", label: "tests automatizados" },
    },
    {
      slug: "mclog",
      name: "MCLog",
      tagline: "Logs centralizados con acceso para IA",
      context: "Multicomputos",
      period: "En producción desde sep 2026 · v2.0.0",
      highlights: [
        "Centraliza logs de NetSuite, Node.js, Python y cualquier sistema HTTP, con ingesta por lotes de hasta 500 eventos y compatibilidad OpenTelemetry.",
        "Agrupa errores por huella con ciclo de vida (nuevo, resuelto, regresión, MTTR), trazas por traceId y logs en vivo por SSE.",
        "Servidor MCP propio con 12 herramientas para que Claude Code, Cursor o Claude Desktop investiguen incidentes sobre los logs.",
      ],
      stack: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL", "Next.js 16", "MCP", "Docker"],
      metric: { value: "12", label: "herramientas MCP" },
      links: mclogLinks("Sitio"),
    },
    {
      slug: "docfm",
      name: "DocFM",
      tagline: "Mensajes y archivos efímeros con cifrado E2E",
      context: "Proyecto personal, en adopción por Multicomputos",
      period: "2026",
      highlights: [
        "Mensajes y archivos que expiran, cifrados de extremo a extremo: el servidor nunca ve el contenido en claro.",
        "Hardening de seguridad completo sobre la API y el almacenamiento de archivos.",
      ],
      stack: ["pnpm monorepo", "Next.js", "Nest.js", "Prisma", "Google Cloud Storage", "Railway"],
      metric: { value: "E2E", label: "cifrado de extremo a extremo" },
    },
    {
      slug: "atelier",
      name: "Atelier",
      tagline: "SaaS de gestión de citas para negocios de servicios",
      context: "Proyecto personal",
      period: "Lanzamiento: enero 2027",
      upcoming: true,
      highlights: [
        "Agenda, clientes, servicios, marca propia y página pública de reservas para hasta 5 negocios por cuenta, con planes Free, Básico, Express y Monopoly.",
        "Suscripciones con Stripe y PayPal, anticipos liquidados con Stripe Connect y recordatorios automáticos por WhatsApp Cloud API.",
        "better-auth con 2FA para administración, rate limiting, Zod en todas las acciones y tests unitarios, de integración contra Postgres y E2E con Playwright en CI.",
      ],
      stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "better-auth", "Stripe", "Playwright"],
      metric: { value: "5", label: "negocios por cuenta" },
    },
    {
      slug: "tap-key-pass",
      name: "Tap Key Pass",
      tagline: "Gestor de credenciales con cifrado post-cuántico E2E",
      context: "Proyecto personal",
      period: "En desarrollo",
      upcoming: true,
      highlights: [
        "Las credenciales viven cifradas en el teléfono (Keychain/Keystore + biometría) y se envían al navegador con un toque, sin guardarlas en el escritorio ni en la nube.",
        "Cifrado híbrido post-cuántico ML-KEM-1024 + X25519 + XChaCha20-Poly1305, a través de un relay zero-knowledge en menos de 300 ms.",
        "Extensión Manifest V3 con anti-phishing por origen y anti-replay; app móvil en React Native (Expo) y relay en Fastify con WebSockets.",
      ],
      stack: ["TypeScript", "Turborepo", "React Native", "Expo", "Manifest V3", "React 19", "Fastify", "WebSockets", "Zod"],
      metric: { value: "<300 ms", label: "por credencial, cifrada E2E" },
    },
    {
      slug: "onecourse-oneday",
      name: "One Course / One Day",
      tagline: "Cursos prácticos: un concepto, una práctica, un día",
      context: "Proyecto personal",
      period: "Lanzamiento: enero 2027",
      upcoming: true,
      links: [{ label: "GitHub", href: "https://github.com/HeriEspinosa/OneCourse_OneDay" }],
      highlights: [
        "Método ONE propio: cada concepto exige una práctica y cada curso se completa en un día. El validador ONE Check bloquea publicar si no se cumple el método, el SEO, la accesibilidad o los idiomas.",
        "Motor de prácticas anti-trampa: quizzes parametrizados y ejercicios de código (JS, TS, Python, SQL, HTML/CSS) con tests ocultos calificados en el servidor.",
        "Certificados verificables públicamente, API REST con OpenAPI y servidor MCP, en un monorepo con Turborepo.",
      ],
      stack: ["Turborepo", "pnpm monorepo", "Next.js 16", "TypeScript", "Prisma 7", "PostgreSQL", "Zod", "MCP"],
      metric: { value: "1", label: "día por curso" },
    },
    {
      slug: "facturacion-electronica",
      name: "Facturación Electrónica",
      tagline: "Bundle de e-CF para Oracle NetSuite",
      context: "Multicomputos",
      period: "Oct 2023 – Abr 2024",
      highlights: [
        "Adapta la facturación estándar de NetSuite a la facturación electrónica dominicana.",
        "Integrado con dos proveedores autorizados por la DGII: Gurusoft y Claro Dominicana.",
        "Servicio web propio de validación de RNC usado por el bundle.",
      ],
      stack: ["SuiteScript", "JavaScript", "APIs REST"],
      metric: { value: "6", label: "meses de desarrollo e implementación" },
    },
    {
      slug: "nexora-erp",
      name: "Nexora ERP",
      tagline: "ERP offline-first para PyMEs dominicanas",
      context: "Proyecto personal",
      period: "En desarrollo",
      upcoming: true,
      highlights: [
        "App de escritorio Windows (Tauri + React + FastAPI con SQLCipher cifrado en reposo) y portal gerencial PWA en Next.js 16, que funcionan sin conexión.",
        "Facturación electrónica DGII de punta a punta (10 tipos e-CF, firma XMLDSig, contingencia) y formatos 606, 607, 608, 609 e IT-1.",
        "Módulos de POS, CRM, inventario multi-almacén, compras, contabilidad, activos fijos y nómina RD (TSS, ISR, prestaciones), con RBAC y licencias Ed25519 verificables offline.",
      ],
      stack: ["Tauri", "React", "Python", "FastAPI", "SQLCipher", "Next.js 16", "PWA", "Turborepo"],
      metric: { value: "10", label: "tipos de e-CF DGII" },
    },
    {
      slug: "gi-form",
      name: "GI-FORM",
      tagline: "Gestión integral de mercaderistas",
      context: "Cliente externo",
      period: "Dic 2024 – Dic 2025",
      highlights: [
        "PWA para formularios, levantamiento de activos y autorización de actividades con geolocalización en tiempo real.",
        "Integración bidireccional con NetSuite (clientes, empleados, ubicaciones) y reportes personalizados.",
      ],
      stack: ["Next.js", "Nest.js", "Express", "Prisma", "Zod", "Firebase", "PWA", "NetSuite"],
      metric: { value: "12", label: "meses hasta producción" },
    },
  ],
  jobs: [
    {
      company: "Multicomputos",
      role: "Desarrollador de Software Full Stack",
      period: "May 2023 – Actual",
      points: [
        "Lideré el diseño y desarrollo de MCSupport con su asistente de IA LAU y sincronización con NetSuite.",
        "Desarrollé el bundle de Facturación Electrónica para NetSuite e integraciones vía RESTlets, SuiteScript 2.x y Node.js.",
        "Establecí CI con lint, typecheck, tests, build, auditoría de dependencias e imágenes Docker.",
      ],
    },
    {
      company: "Lorenzo Solutions",
      role: "Administrador de Bases de Datos",
      period: "Oct 2021 – Nov 2022",
      points: [
        "Administré, monitoreé y aseguré bases de datos SQL Server en producción.",
        "Construí dashboards en Power BI para decisiones gerenciales.",
      ],
    },
    {
      company: "Triocelina Hair Salon & SPA",
      role: "Encargado de TI",
      period: "Mar 2019 – Sep 2021",
      points: ["Administré las plataformas tecnológicas del negocio y la relación técnica con proveedores."],
    },
  ],
  stack: [
    { group: "Frontend", items: ["Next.js", "React", "TypeScript", "React Native", "Tailwind CSS", "Zustand", "PWA"] },
    { group: "Backend", items: ["Nest.js", "Node.js", "Express", "Prisma", "Zod", "Socket.io", "Better Auth", "JWT", "OAuth 2.0"] },
    { group: "Datos", items: ["SQL Server", "PostgreSQL", "pgvector", "MongoDB", "Firebase", "Power BI"] },
    { group: "IA", items: ["LLMs", "RAG", "MCP", "Agentes", "OpenAI", "Gemini", "Ollama", "Claude Code"] },
    { group: "ERP", items: ["Oracle NetSuite", "SuiteScript 2.x", "RESTlets", "Bundles"] },
    { group: "Cloud y DevOps", items: ["Docker", "GitHub Actions", "OCI", "Google Cloud Storage", "Vercel", "Railway", "Supabase"] },
  ],
  languages: [
    { name: "T-SQL", years: "6+" },
    { name: "JavaScript", years: "5+" },
    { name: "TypeScript", years: "3.5+" },
    { name: "SuiteScript", years: "3+" },
    { name: "Python", years: "2+" },
    { name: "C#", years: "2" },
  ],
  credentials: [
    { title: "Máster en Big Data y Business Intelligence + Máster en IA Empresarial", issuer: "ENEB, Barcelona", date: "En curso", kind: "education" },
    { title: "Ingeniero en Informática", issuer: "UTESA", date: "2022", kind: "education" },
    { title: "OCI 2025 Certified AI Foundations Associate", issuer: "Oracle", date: "Sep 2025", kind: "certification" },
    { title: "OCI 2025 Foundations Associate", issuer: "Oracle", date: "Oct 2025", kind: "certification" },
  ],
} satisfies Profile;

export const profileEs: Profile = ProfileSchema.parse(raw);
