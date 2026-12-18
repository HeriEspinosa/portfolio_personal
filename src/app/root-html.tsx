import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { SITE_URL } from "@/common/config/site";
import { localePath, ogLocale, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

export function buildMetadata(locale: Locale): Metadata {
  const t = ui[locale].meta;
  return {
    metadataBase: SITE_URL,
    title: t.title,
    description: t.description,
    authors: [{ name: "Heri Espinosa" }],
    alternates: {
      canonical: localePath[locale],
      languages: {
        es: localePath.es,
        en: localePath.en,
        "x-default": localePath.es,
      },
    },
    // og:image y twitter:image los añade Next.js desde opengraph-image.tsx de cada idioma.
    openGraph: {
      title: "Heri Espinosa",
      description: t.description,
      type: "website",
      locale: ogLocale[locale],
      url: localePath[locale],
      siteName: "Heri Espinosa",
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export function RootHtml({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale} className={`${inter.variable} ${sora.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
