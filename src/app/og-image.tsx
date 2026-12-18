import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProfile } from "@/content";
import type { Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/**
 * Imagen Open Graph (vista previa al compartir el enlace en LinkedIn, WhatsApp, X, Slack…).
 * La usan src/app/(es)/opengraph-image.tsx y src/app/(en)/en/opengraph-image.tsx, una por idioma.
 * Next.js la genera como PNG en el build y añade las etiquetas og:image y twitter:image.
 *
 * Notas sobre ImageResponse (Satori):
 * - Solo acepta estilos como objeto `style`: no hay CSS ni Tailwind. Es un PNG generado en
 *   el servidor, no HTML para el navegador, así que la regla de no usar estilos inline no aplica.
 * - Todo div con varios hijos necesita display: flex.
 * - Usa la fuente Geist que trae next/og, para no depender de descargar fuentes en el build.
 * - Los colores repiten los tokens de globals.css (--color-void, --color-bone, --color-ash,
 *   --color-ember): si cambian allí, actualizarlos aquí.
 */

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

const COLORS = { void: "#08090b", bone: "#ece6da", ash: "#a39e94", ember: "#ff5b2e" } as const;

/** Texto alternativo de la imagen: nombre y cargo en el idioma de la página. */
export function ogImageAlt(locale: Locale): string {
  const profile = getProfile(locale);
  return `${profile.name} · ${profile.headline}`;
}

/** La foto del perfil se incrusta como data URI: Satori no carga rutas relativas. */
async function loadPhoto(): Promise<string> {
  const photo = await readFile(join(process.cwd(), "public", "photo.jpg"));
  return `data:image/jpeg;base64,${photo.toString("base64")}`;
}

export async function renderOgImage(locale: Locale): Promise<ImageResponse> {
  const profile = getProfile(locale);
  const photo = await loadPhoto();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
          backgroundColor: COLORS.void,
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(255, 91, 46, 0.22), transparent 55%)`,
          color: COLORS.bone,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori no admite next/image. */}
        <img
          src={photo}
          width={300}
          height={300}
          alt=""
          style={{ borderRadius: 9999, border: `6px solid ${COLORS.ember}`, objectFit: "cover" }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", width: 72, height: 8, backgroundColor: COLORS.ember, marginBottom: 32 }} />
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 40, marginTop: 20, color: COLORS.ember }}>{profile.headline}</div>
          <div style={{ fontSize: 30, marginTop: 28, color: COLORS.bone }}>{ui[locale].meta.focus}</div>
          <div style={{ fontSize: 26, marginTop: 40, color: COLORS.ash }}>{profile.location}</div>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
