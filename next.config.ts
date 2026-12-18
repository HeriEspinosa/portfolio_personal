import type { NextConfig } from "next";

/**
 * PREVIEW_EXPORT=1 genera un build estático con rutas relativas
 * (solo para la vista previa). En producción (Vercel) se usa el build normal.
 */
const isPreviewExport = process.env.PREVIEW_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Raíz explícita: hay un package-lock.json suelto en la carpeta de usuario que hacía
  // dudar a la detección automática y mostraba un aviso en cada build.
  turbopack: { root: __dirname },
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isPreviewExport
    ? { output: "export", images: { unoptimized: true }, trailingSlash: false }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
