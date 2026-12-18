# Portafolio · Heri Espinosa

Next.js 16 (App Router) + React 19 + TypeScript estricto + Tailwind CSS 4 + React Three Fiber.

## Scripts
```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm typecheck    # tsc --noEmit
pnpm lint         # ESLint 10 (core-web-vitals + typescript de Next)
pnpm build        # build de producción (Vercel)
pnpm audit        # sin vulnerabilidades High/Critical antes de publicar
```

## Documentación
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): capas, rutas, flujo de carga, escena 3D y SEO, con diagramas.
- [docs/TECHNICAL.md](docs/TECHNICAL.md): decisiones técnicas, modelo de datos, rendimiento medido y guía de escalabilidad.
- [docs/USER_MANUAL.md](docs/USER_MANUAL.md): uso del sitio, cómo cambiar el contenido, publicar y resolver problemas.

## i18n
- Español en `/` y inglés en `/en`, cada uno con su root layout (`src/app/(es)` y `src/app/(en)/en`) para que `<html lang>` sea correcto y sin middleware.
- Contenido: `src/content/profile.es.ts` y `profile.en.ts` (mismo schema Zod). Textos de UI: `src/i18n/ui.ts`.

## SEO
- URL pública en `src/common/config/site.ts`, validada con Zod: `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` (la define Vercel) → `http://localhost:3000`. Una URL inválida detiene el build.
- Define `NEXT_PUBLIC_SITE_URL` en Vercel (p. ej. `https://tudominio.com`) cuando haya dominio propio.
- `src/app/sitemap.ts` y `src/app/robots.ts` generan `/sitemap.xml` (con hreflang) y `/robots.txt`.
- Imagen Open Graph de 1200×630 por idioma (`opengraph-image.tsx` en `(es)` y `(en)/en`), con el diseño en `src/app/og-image.tsx`. Next añade `og:image` y `twitter:image`; la tarjeta de X es `summary_large_image`.
- Datos estructurados JSON-LD (`WebSite`, `ProfilePage` y `Person`) generados desde el perfil en `src/common/seo/structuredData.ts` e insertados por `src/components/StructuredData.tsx`. Validar con https://validator.schema.org.

## Estructura
- `src/content/`: contenido validado con Zod (`schema.ts`). Un dato inválido rompe el build.
- `src/components/scene/`: escena 3D. Una sola nube de partículas (`Points` + ShaderMaterial) que se transforma
  entre 4 formas según la sección visible: núcleo con anillo orbital (hero), base de datos (proyectos),
  nudo toroidal (experiencia/stack) y onda (contacto). Cada `<section>` declara `data-shape`, `data-side` y `data-alpha`.
- `src/components/sections/`: secciones de la página.

## Rendimiento y accesibilidad
- El hero entra con una animación solo CSS (`.rise`), sin esperar a la hidratación: el texto principal (elemento LCP) se pinta en la primera pintura.
- three.js se carga con `next/dynamic` (`ssr: false`) y la escena se monta cuando el navegador queda ocioso tras `load` (`useIdleReady`). Crear el contexto WebGL bloquea el hilo principal ~1 s en GPUs integradas y así no compite con la carga.
- 18k partículas en desktop, 7k en móvil o CPUs de ≤4 núcleos; `dpr` limitado a 1.75; sin antialias (puntos).
- Modos de render de la escena (`src/components/scene/sceneMode.ts`), visibles en `<html data-scene>`:
  - `full`: animación continua. `FrameRateMonitor` mide los FPS reales; si una ventana de 2 s queda por debajo de 40 FPS, pasa a `lite` y lo recuerda en `sessionStorage` (`scene:lite`).
  - `lite`: sin bucle; la forma cambia en un único frame al cambiar de sección y los paneles `.glass` pierden el desenfoque (fondo más opaco).
  - `static` (`prefers-reduced-motion`): igual que `lite` en la escena, sin reveal ni órbitas CSS.
- Para probar el modo `lite` en un equipo potente: `sessionStorage.setItem("scene:lite", "1")` en la consola y recargar.
- Sin WebGL: el canvas no se monta y queda el fondo con gradiente CSS. Sin JavaScript, el contenido de `.reveal` se muestra igual (`@media (scripting: none)`).
- Skip link, foco visible, targets ≥44px, `aria-hidden` en la escena decorativa.

## Vista previa estática
`PREVIEW_EXPORT=1 pnpm build` genera `out/` (export estático). Solo para la vista previa; producción usa el build normal con headers de seguridad.

---

Ing. Heri Espinosa
