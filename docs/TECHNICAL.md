# Documentación técnica · Portafolio de Heri Espinosa

Este documento reúne las decisiones técnicas del proyecto, el modelo de datos, las cifras de rendimiento medidas y una guía para hacerlo crecer. La organización por capas y los diagramas de flujo están en [ARCHITECTURE.md](ARCHITECTURE.md).

## 1. Stack

| Pieza | Versión instalada | Para qué se usa |
|---|---|---|
| Next.js (App Router, Turbopack) | 16.5.1 | Rutas, render estático, metadatos, imágenes OG |
| React / React DOM | 19.3.1 | Interfaz |
| TypeScript (modo estricto) | 5.9.3 | Tipos; `noUncheckedIndexedAccess` activado |
| Tailwind CSS | 4.3.5 | Estilos y tokens de diseño (`@theme` en `globals.css`) |
| three.js + @react-three/fiber | 0.187.0 · 9.8.2 | Escena de partículas |
| Zod | 4.6.7 | Validación del contenido y de la URL del sitio |
| ESLint + eslint-config-next | 10.17.0 · 16.5.1 | Lint (core-web-vitals + typescript) |
| pnpm | 12 | Gestor de paquetes |

ESLint y eslint-config-next están fijados a versión exacta. El resto usa rangos `^` y el `pnpm-lock.yaml` fija lo instalado.

## 2. Decisiones técnicas

Cada decisión indica el problema, la elección y lo que se sacrifica.

### 2.1 Un root layout por idioma, sin middleware

- **Problema:** el `<html lang>` debe ser correcto en cada idioma para lectores de pantalla y buscadores.
- **Decisión:** grupos de rutas `(es)` y `(en)`, cada uno con su layout. El español va en `/` y el inglés en `/en`.
- **Coste:** cambiar de idioma recarga la página completa. Es aceptable en un sitio de una sola página.
- **Nota:** las reglas generales del autor proponen `next-intl`. Aquí no se usa porque solo hay dos idiomas, un diccionario pequeño (`src/i18n/ui.ts`) y ninguna ruta dinámica. Si crecen los idiomas o las páginas, conviene migrar.

### 2.2 Contenido en TypeScript validado con Zod

- **Problema:** el contenido cambia a menudo y un error (un enlace roto, un campo vacío) no debe llegar a producción.
- **Decisión:** `profile.es.ts` y `profile.en.ts` pasan por `ProfileSchema.parse` al cargarse. Si falla, el build se detiene.
- **Coste:** editar el contenido requiere tocar código y volver a desplegar. Para un portafolio personal es lo deseado.

### 2.3 Escena 3D diferida y con modos de render

- **Problema medido:** en una GPU integrada (Intel Iris Xe) la escena bajaba el sitio a 7 FPS y retrasaba el LCP hasta 3 s.
- **Decisión:**
  1. El hero se anima solo con CSS (`.rise`), sin esperar a React.
  2. La escena se monta después de `load` y de `requestIdleCallback` (`useIdleReady`).
  3. `FrameRateMonitor` baja a modo `lite` si el equipo no sostiene 40 FPS.
  4. En `lite` los paneles `.glass` pierden el `backdrop-filter`.
- **Coste:** en equipos lentos la nube cambia de forma de golpe en lugar de transformarse.

### 2.4 URL pública validada (`src/common/config/site.ts`)

- **Problema:** si faltaba `NEXT_PUBLIC_SITE_URL`, la URL canónica y los hreflang apuntaban a `localhost`.
- **Decisión:** se resuelve en este orden: `NEXT_PUBLIC_SITE_URL`, después `VERCEL_PROJECT_PRODUCTION_URL` (Vercel la define sola) y, por último, `http://localhost:3000`. Zod exige una URL http(s); un valor mal escrito detiene el build.

### 2.5 Imagen Open Graph generada en el build

- **Decisión:** `og-image.tsx` dibuja la tarjeta con `ImageResponse` (Satori), usando la foto, el nombre, el cargo y la ubicación del perfil de cada idioma.
- **Detalles:** usa la fuente Geist incluida en `next/og` para no descargar fuentes en el build. Los colores copian los tokens de `globals.css`. Satori solo admite estilos en objeto `style`; es la única excepción a la regla de no usar estilos inline, porque genera un PNG en el servidor y no HTML.

### 2.6 Datos estructurados JSON-LD

- **Problema:** los buscadores leían el texto de la página, pero no sabían de forma explícita quién es la persona, qué cargo tiene ni qué perfiles en redes le pertenecen.
- **Decisión:** cada página publica un `@graph` de schema.org con `WebSite`, `ProfilePage` y `Person`, construido desde `src/content` por `src/common/seo/structuredData.ts`.
- **Qué incluye `Person`:** nombre, cargo, descripción, foto, correo, teléfono, ubicación, perfiles (`sameAs`: LinkedIn y GitHub), stack (`knowsAbout`), estudios (`alumniOf`) y certificaciones (`hasCredential`).
- **Seguridad:** el JSON se serializa reemplazando `<` por `\u003c`, como recomienda la guía de Next. Así ningún texto del perfil puede cerrar la etiqueta `<script>` e inyectar HTML.
- **Coste:** no se usa `schema-dts`, para no añadir una dependencia. Los tipos de los nodos están definidos a mano y solo cubren los campos usados.
- **Pendiente posible:** `worksFor` (empresa actual). El esquema de empleos no marca cuál es el actual; habría que añadir un campo `current` a `JobSchema`.

### 2.7 ESLint 10 en lugar de 9

- **Problema:** Next 16 eliminó `next lint`. Hay que usar la CLI de ESLint.
- **Decisión:** ESLint 10.17.0. La rama 9 ya no tiene soporte y npm la marca como obsoleta. La documentación de `eslint-config-next` 16.5 admite ESLint 10.
- **Coste:** pnpm muestra avisos de dependencias pares, porque `eslint-plugin-import`, `eslint-plugin-jsx-a11y` y `eslint-plugin-react` aún declaran como máximo ESLint 9. El lint funciona sin errores; se puede revisar con `pnpm peers check`.

## 3. Modelo de datos

El contenido de cada idioma es un objeto `Profile` definido en `src/content/schema.ts`.

```mermaid
erDiagram
  PROFILE ||--|| ABOUT : tiene
  PROFILE ||--o{ LINK : enlaces
  PROFILE ||--|{ STAT : "exactamente 4"
  PROFILE ||--|{ PROJECT : proyectos
  PROFILE ||--|{ JOB : experiencia
  PROFILE ||--|{ STACK_GROUP : stack
  PROFILE ||--|{ LANGUAGE : lenguajes
  PROFILE ||--|{ CREDENTIAL : credenciales
  PROJECT ||--o{ LINK : enlaces
  PROFILE {
    string name
    string headline
    string intro
    string location
    email email
    string phone "E.164"
    string phoneDisplay
  }
  PROJECT {
    string slug "a-z 0-9 -"
    string name
    string tagline
    string context
    string period "opcional"
    string_list highlights "1 a 4"
    string_list stack
    object metric "opcional"
    boolean upcoming "opcional"
  }
  JOB {
    string company
    string role
    string period
    string_list points
  }
  CREDENTIAL {
    string title
    string issuer
    string date
    enum kind "education o certification"
  }
```

Reglas importantes del esquema:

- Todos los textos se recortan y no pueden quedar vacíos.
- `stats` debe tener exactamente cuatro elementos, porque el hero los muestra en una cuadrícula de cuatro.
- `highlights` de un proyecto admite entre uno y cuatro puntos.
- Los enlaces deben ser URL válidas; el teléfono, formato E.164 (por ejemplo `+18094325562`).
- Los datos iguales en ambos idiomas (correo, teléfono, redes) están en `src/content/shared.ts`.

## 4. Rendimiento

Cifras medidas sobre el build de producción, a 1440×900, en un portátil con GPU integrada Intel Iris Xe y Chrome 159:

| Métrica | Antes de la optimización | Ahora |
|---|---|---|
| LCP | 2,2 – 3,0 s | 0,18 – 0,43 s |
| FPS en reposo | 7 | 124 – 165 |
| FPS en scroll rápido | 7 | 33 (el techo de la página sin escena es 39) |
| Frames lentos al cambiar de sección | ~2,5 s | ~1 s |

Otros datos útiles:

- JavaScript inicial: unos 145 kB comprimidos (framework). three.js va en un chunk aparte de unos 243 kB, que se descarga después de la carga.
- En este tipo de GPU, el coste dominante es presentar un canvas transparente a pantalla completa. Reducir partículas o resolución no mejora los FPS; quitar el `backdrop-filter` sí.
- 18 000 partículas en escritorio; 7 000 en pantallas de menos de 768 px o CPUs de 4 núcleos o menos. `dpr` limitado a 1,75.

## 5. Seguridad

- Cabeceras de seguridad en todas las rutas (ver `next.config.ts`).
- Sin formularios, sin almacenamiento de datos del visitante y sin claves privadas. `sessionStorage` solo guarda la marca `scene:lite`.
- `.env` está en `.gitignore`. En el repositorio solo se versiona `.env.example`.
- `pnpm audit` debe terminar sin vulnerabilidades High o Critical antes de publicar.

## 6. Calidad

| Comando | Qué comprueba |
|---|---|
| `pnpm typecheck` | Tipos de TypeScript en modo estricto |
| `pnpm lint` | ESLint con `core-web-vitals` y `typescript` de Next |
| `pnpm build` | Build de producción: valida el contenido con Zod y la URL del sitio |
| `pnpm audit` | Vulnerabilidades conocidas en dependencias |

El proyecto todavía no tiene pruebas automatizadas (ver la sección 8).

## 7. Guía de escalabilidad

### 7.1 Añadir un proyecto, un empleo o una credencial

1. Abrir `src/content/profile.es.ts` y añadir el elemento en la lista que corresponda.
2. Hacer lo mismo en `src/content/profile.en.ts`, traducido.
3. Ejecutar `pnpm build`. Si falta un campo, Zod indica cuál.

### 7.2 Añadir una sección nueva

1. Crear el componente en `src/components/sections/`, recibiendo `SectionProps`.
2. Poner en su `<section>` los atributos `data-shape`, `data-side` y `data-alpha` para que la escena reaccione.
3. Añadir los textos fijos a `UiDict` en `src/i18n/ui.ts`, en los dos idiomas.
4. Insertarla en `src/components/Portfolio.tsx` y, si debe aparecer en el menú, en `Nav.tsx`.

### 7.3 Añadir un idioma

1. Añadir el código a `locales`, `localePath` y `ogLocale` en `src/i18n/config.ts`.
2. Añadir su diccionario en `src/i18n/ui.ts` y su perfil en `src/content`.
3. Crear el grupo de rutas con su layout, su `page.tsx` y su `opengraph-image.tsx`, igual que `(en)`.
4. Añadirlo a `alternates.languages` en `root-html.tsx` y en `sitemap.ts`.
5. Con tres idiomas o más, conviene migrar a `next-intl` (ver 2.1).

### 7.4 Añadir una forma a la escena

1. Escribir el generador en `src/components/scene/shapes.ts` y añadirlo a `ShapeName` y `SHAPES`.
2. Añadir el atributo correspondiente en `ParticleCore.tsx` y la mezcla en el vertex shader (`shaders.ts`).
3. Usar el nuevo índice en `data-shape` de la sección que lo muestre.

## 8. Pendientes conocidos

- **Pruebas:** no hay Vitest. Lo primero que convendría cubrir: `ProfileSchema` (que ambos perfiles validen), `resolveSiteUrl` (orden de las variables), `sitemap` y `buildPortfolioJsonLd`.
- **PWA:** no está configurada con Serwist.
- **`Reveal.tsx`** pasa el retardo como estilo inline (`--delay`); se podría cambiar por clases de Tailwind como en el hero.
- **Modo lite persistente:** hoy se recuerda solo durante la sesión. Guardarlo en `localStorage` ahorraría los primeros segundos de medición en cada visita, a cambio de no detectar si el equipo mejora.

---

Ing. Heri Espinosa
