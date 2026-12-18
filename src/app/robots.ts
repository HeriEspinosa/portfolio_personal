import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/common/config/site";

// Estático también en la vista previa (PREVIEW_EXPORT=1, output: export): Next exige
// declararlo en los Route Handlers. En el build normal ya se generaba en el build.
export const dynamic = "force-static";

/**
 * /robots.txt: el sitio es público y se puede rastrear completo.
 * Indica a los buscadores dónde está el sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
