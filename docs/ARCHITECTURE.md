# Arquitectura · Portafolio de Heri Espinosa

Este documento explica cómo está organizado el portafolio, qué hace cada capa y cómo viajan los datos desde el contenido hasta la pantalla. Está escrito para quien mantenga el proyecto y como guion para videos explicativos.

## 1. Visión general

El portafolio es un sitio de contenido bilingüe (español e inglés) hecho con Next.js 16 y el App Router.

Tiene tres ideas centrales:

1. **Todo el contenido vive en archivos TypeScript validados con Zod.** No hay base de datos ni API: si un dato está mal escrito, el build falla antes de publicar.
2. **Todas las páginas son estáticas.** Next.js genera el HTML de `/` y de `/en` en el build y Vercel lo sirve tal cual. No hay trabajo en el servidor por cada visita.
3. **La escena 3D es decorativa y nunca bloquea el contenido.** El texto se pinta primero. La escena de partículas se descarga y se monta después, cuando el navegador queda libre.

## 2. Capas del proyecto

```mermaid
flowchart TB
  subgraph Entrega["src/app · Entrega (rutas de Next.js)"]
    L["(es)/layout · (en)/layout<br/>root-html.tsx: html, fuentes y metadatos"]
    P["(es)/page · (en)/en/page"]
    SEO["sitemap.ts · robots.ts<br/>opengraph-image.tsx · og-image.tsx<br/>apple-icon.tsx · icon.svg"]
  end
  subgraph Presentacion["src/components · Presentación"]
    PF["Portfolio.tsx (organismo de página)"]
    SEC["sections/: Hero, About, Projects,<br/>Experience, Stack, Contact"]
    UI["Nav, Reveal, CopyEmail, SectionHeading"]
    SC["scene/: escena 3D (cliente)"]
  end
  subgraph Datos["Datos y configuración"]
    C["src/content: perfil por idioma + schema Zod"]
    I["src/i18n: idiomas, rutas y textos de interfaz"]
    CFG["src/common/config/site.ts: URL pública"]
    LD["src/common/seo/structuredData.ts: JSON-LD"]
  end
  P --> PF --> SEC & UI & SC
  L --> CFG
  SEO --> CFG
  SEO --> C
  PF --> C
  PF --> I
  PF --> LD --> CFG
```

| Carpeta | Responsabilidad | Depende de |
|---|---|---|
| `src/app` | Rutas, layouts, metadatos y archivos especiales de SEO. Es la única capa que conoce Next.js como enrutador. | components, content, i18n, common |
| `src/components` | Interfaz. Las secciones son Server Components; solo la escena y dos piezas interactivas se ejecutan en el navegador. | content (tipos), i18n |
| `src/content` | El "dominio" del sitio: el perfil profesional en cada idioma y su esquema Zod. No importa nada de React ni de Next. | zod |
| `src/i18n` | Idiomas soportados, ruta pública de cada idioma y textos fijos de la interfaz. | nada |
| `src/common/config` | Configuración transversal. Hoy solo la URL pública del sitio. | zod |
| `src/common/seo` | Construcción de los datos estructurados JSON-LD a partir del perfil. Funciones puras, sin React. | common/config, content (tipos), i18n |

La dependencia siempre va hacia abajo: `app` usa `components`, y `components` usa `content` e `i18n`. El contenido no conoce a nadie.

### Por qué no hay `src/core` ni `src/infrastructure`

La plantilla por defecto del autor usa Clean Architecture con casos de uso y repositorios. Este proyecto no tiene lógica de negocio, ni persistencia, ni mutaciones: solo muestra contenido. Crear esas capas vacías iría contra YAGNI. El papel de "dominio" lo cumple `src/content`, que es independiente del framework y está validado. Si algún día el sitio necesita un formulario de contacto o un CMS, ahí se añadirían `core` (casos de uso) e `infrastructure` (adaptadores).

## 3. Rutas e idiomas

```mermaid
flowchart LR
  V(["Visitante"]) --> ES["/ · español"]
  V --> EN["/en · inglés"]
  ES --> LES["src/app/(es)/layout.tsx<br/>html lang=es"]
  EN --> LEN["src/app/(en)/layout.tsx<br/>html lang=en"]
  LES & LEN --> RH["RootHtml + buildMetadata(locale)"]
  RH --> PO["Portfolio locale"]
```

1. Cada idioma tiene su propio **root layout** dentro de un grupo de rutas: `(es)` y `(en)`. Los paréntesis no aparecen en la URL.
2. Así cada página genera su propio `<html lang>` correcto sin middleware ni redirecciones.
3. Los dos layouts llaman a la misma función, `RootHtml`, y a `buildMetadata(locale)`, que está en `src/app/root-html.tsx`. La lógica no se repite.
4. El selector de idioma de la barra de navegación es un enlace normal (`<a>`), porque al cambiar de root layout hay una navegación completa de todos modos.

## 4. Flujo de carga de una página

```mermaid
sequenceDiagram
  autonumber
  participant N as Navegador
  participant V as Vercel (HTML estático)
  participant R as React
  participant E as Escena 3D
  N->>V: GET /
  V-->>N: HTML completo + CSS
  Note over N: Primera pintura: el hero entra con la animación CSS .rise (LCP)
  N->>R: Descarga el JS del framework e hidrata
  R->>N: Reveal, CopyEmail y BackgroundScene quedan interactivos
  N-->>R: Evento load + requestIdleCallback
  R->>E: useIdleReady = true: descarga three.js (chunk aparte)
  E->>E: Detecta WebGL, movimiento reducido y núcleos de CPU
  E->>N: Monta el canvas (aparece con un fundido)
```

Puntos clave:

1. El texto del hero no depende de JavaScript para aparecer. Por eso el LCP coincide con la primera pintura.
2. three.js (unos 243 kB comprimidos) se carga con `next/dynamic` y `ssr: false`. Nunca está en el JavaScript inicial.
3. `useIdleReady` espera al evento `load` y a que el navegador quede ocioso. Crear el contexto WebGL bloquea el hilo principal cerca de un segundo en GPUs integradas; así no compite con la carga.

## 5. Escena 3D: de la sección visible a las partículas

```mermaid
flowchart LR
  S["section con data-shape,<br/>data-side y data-alpha"] -->|IntersectionObserver<br/>franja central 10 %| T["useSceneTarget<br/>calcula el objetivo"]
  MQ["matchMedia 900px"] -->|cambia el breakpoint| T
  T -->|ref + subscribe| PC["ParticleCore"]
  PC -->|uniforms: uMorph, uAlpha| SH["Shader de puntos<br/>(shaders.ts)"]
  SH --> G(["GPU"])
```

1. Cada sección de la página declara tres atributos: `data-shape` (qué forma mostrar), `data-side` (izquierda, derecha o centro) y `data-alpha` (opacidad).
2. `useSceneTarget` observa qué sección cruza la franja central de la pantalla y calcula un **objetivo**: forma, opacidad, posición y escala. En móvil la nube se centra, se reduce y se atenúa.
3. El objetivo se guarda en una referencia, no en estado de React. Así hacer scroll no provoca renders.
4. `ParticleCore` lee el objetivo en cada frame y lo pasa al shader. Las cuatro formas (núcleo, base de datos, nudo y onda) están precalculadas en `shapes.ts` y el shader las mezcla en la GPU.

### Modos de render

```mermaid
stateDiagram-v2
  [*] --> SinEscena: sin WebGL
  [*] --> static: prefers-reduced-motion
  [*] --> lite: sessionStorage scene:lite = 1
  [*] --> full: equipo sin marca previa
  full --> lite: FrameRateMonitor mide menos de 40 FPS
  SinEscena: Sin escena (solo gradiente CSS)
  full: full · animación continua
  lite: lite · cambia de forma de golpe y no dibuja en reposo
  static: static · igual que lite, sin animaciones CSS
```

1. **full**: la escena anima en cada frame. `FrameRateMonitor` mide los FPS reales tras un calentamiento de 1,5 s.
2. Si una ventana de 2 s queda por debajo de 40 FPS, la escena pasa a **lite** y lo guarda en `sessionStorage` para el resto de la sesión.
3. En **lite** la escena solo se dibuja cuando cambia el objetivo o el tamaño de la ventana. Además, los paneles de vidrio pierden el desenfoque, porque `backdrop-filter` es lo más caro de pintar al hacer scroll.
4. **static** se usa cuando el sistema pide reducir el movimiento. Se dibuja igual que lite.
5. El modo activo se publica en `<html data-scene="...">` para que el CSS pueda adaptarse.

## 6. SEO y metadatos

```mermaid
flowchart LR
  ENV["NEXT_PUBLIC_SITE_URL<br/>o VERCEL_PROJECT_PRODUCTION_URL"] --> SITE["common/config/site.ts<br/>validada con Zod"]
  SITE --> MB["metadataBase<br/>(root-html.tsx)"]
  SITE --> SM["/sitemap.xml"]
  SITE --> RB["/robots.txt"]
  MB --> HEAD["canonical, hreflang,<br/>og:url, og:image, twitter:card"]
  OG["og-image.tsx<br/>(foto + perfil + i18n)"] --> OGI["/opengraph-image<br/>/en/opengraph-image"]
  OGI --> HEAD
  SITE --> LD["structuredData.ts<br/>WebSite · ProfilePage · Person"]
  LD --> SCR["script application/ld+json<br/>(StructuredData.tsx)"]
```

1. `site.ts` decide la URL pública una sola vez. Todos los metadatos parten de ella.
2. `buildMetadata` genera el título, la descripción, la URL canónica, los enlaces hreflang y las etiquetas Open Graph y de X.
3. Cada idioma tiene su `opengraph-image.tsx`. Ambos usan el mismo diseño, `og-image.tsx`, que Next convierte en un PNG de 1200×630 durante el build.
4. `sitemap.ts` publica las dos URL con sus alternativas de idioma. `robots.ts` permite rastrear todo e indica dónde está el sitemap.
5. `StructuredData.tsx` inserta en cada página un `<script type="application/ld+json">` con tres nodos enlazados: el sitio (`WebSite`), la página de ese idioma (`ProfilePage`) y la persona (`Person`). La persona tiene el mismo identificador en los dos idiomas, porque es una sola entidad.

## 7. Seguridad en la entrega

- `next.config.ts` añade en todas las rutas: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY` y una `Permissions-Policy` que bloquea cámara, micrófono y geolocalización.
- `poweredByHeader: false` oculta la cabecera que delata el framework.
- El sitio no recibe datos del usuario, así que no hay superficie de inyección ni de CSRF. La única variable de entorno es pública por diseño (la URL del sitio).

---

Ing. Heri Espinosa
