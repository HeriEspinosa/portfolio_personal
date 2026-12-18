import { ogImageAlt, OG_IMAGE_SIZE, renderOgImage } from "@/app/og-image";

/** Imagen Open Graph de la versión en inglés (/en). El diseño está en src/app/og-image.tsx. */
export const alt = ogImageAlt("en");
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";
// Estática también en la vista previa (PREVIEW_EXPORT=1, output: export): Next exige
// declararlo en los Route Handlers. En el build normal ya se generaba en el build.
export const dynamic = "force-static";

export default function Image() {
  return renderOgImage("en");
}
