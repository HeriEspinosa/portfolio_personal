# Portafolio · Heri Espinosa

Next.js 16 (App Router) + React 19 + TypeScript estricto + Tailwind CSS 4 + React Three Fiber.

## Scripts
```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm typecheck
pnpm build        # build de producción (Vercel)
```

## i18n
- Español en `/` y inglés en `/en`, cada uno con su root layout (`src/app/(es)` y `src/app/(en)/en`) para que `<html lang>` sea correcto y sin middleware.
- Contenido: `src/content/profile.es.ts` y `profile.en.ts` (mismo schema Zod). Textos de UI: `src/i18n/ui.ts`.
- Define `NEXT_PUBLIC_SITE_URL` en Vercel (p. ej. `https://tudominio.com`) para canonical y hreflang.

## Estructura
- `src/content/`: contenido validado con Zod (`schema.ts`). Un dato inválido rompe el build.
- `src/components/scene/`: escena 3D. Una sola nube de partículas (`Points` + ShaderMaterial) que se transforma
  entre 4 formas según la sección visible: núcleo con anillo orbital (hero), base de datos (proyectos),
  nudo toroidal (experiencia/stack) y onda (contacto). Cada `<section>` declara `data-shape`, `data-side` y `data-alpha`.
- `src/components/sections/`: secciones de la página.

## Rendimiento y accesibilidad
- three.js se carga con `next/dynamic` (`ssr: false`), después del primer render.
- 18k partículas en desktop, 7k en móvil o CPUs de ≤4 núcleos; `dpr` limitado a 1.75; sin antialias (puntos).
- `prefers-reduced-motion`: sin bucle de animación (`frameloop="demand"`), sin reveal ni órbitas CSS.
- Sin WebGL: el canvas no se monta y queda el fondo con gradiente CSS.
- Skip link, foco visible, targets ≥44px, `aria-hidden` en la escena decorativa.

## Vista previa estática
`PREVIEW_EXPORT=1 pnpm build` genera `out/` (export estático). Solo para la vista previa; producción usa el build normal con headers de seguridad.
