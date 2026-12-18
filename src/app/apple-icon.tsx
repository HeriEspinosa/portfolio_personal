import { ImageResponse } from "next/og";

/**
 * Ícono para iPhone/iPad (apple-touch-icon) que se usa al guardar el sitio en la
 * pantalla de inicio. Next.js lo genera como PNG en el build y añade el <link>.
 *
 * Diferencias con el favicon (src/app/icon.svg):
 * - iOS redondea las esquinas y rellena la transparencia con negro, así que el
 *   fondo es un cuadrado completo en lugar de un círculo.
 * - El monograma "HE" usa la misma geometría que icon.svg, reducida para dejar
 *   margen. Si se cambia el monograma, actualizar ambos archivos.
 */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
// Estática también en la vista previa (PREVIEW_EXPORT=1, output: export): Next exige
// declararlo en los Route Handlers. En el build normal ya se generaba en el build.
export const dynamic = "force-static";

const EMBER = "#ff5b2e";
const VOID = "#08090b";

/** Rectángulos del monograma "HE" sobre una cuadrícula de 32×32 (igual que icon.svg). */
const MONOGRAM_RECTS: ReadonlyArray<readonly [x: number, y: number, w: number, h: number]> = [
  [7, 10, 2.5, 12],
  [12.5, 10, 2.5, 12],
  [7, 14.9, 8, 2.2],
  [17, 10, 2.5, 12],
  [17, 10, 8, 2.4],
  [17, 14.9, 6.8, 2.2],
  [17, 19.6, 8, 2.4],
];

/** Construye el SVG: fondo cuadrado y el monograma escalado al 80 % alrededor del centro. */
function buildSvg(): string {
  const rects = MONOGRAM_RECTS.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
    `<rect width="32" height="32" fill="${EMBER}"/>` +
    `<g fill="${VOID}" transform="translate(16 16) scale(0.8) translate(-16 -16)">${rects}</g>` +
    `</svg>`
  );
}

export default function AppleIcon() {
  const src = `data:image/svg+xml;base64,${Buffer.from(buildSvg()).toString("base64")}`;
  // ImageResponse (Satori) convierte este JSX en PNG en el servidor: no es HTML para el
  // navegador y next/image no funciona aquí, así que la regla no aplica.
  // eslint-disable-next-line @next/next/no-img-element
  return new ImageResponse(<img src={src} width={size.width} height={size.height} alt="" />, size);
}
