import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { Encabezado } from "@/components/Encabezado";
import { PiePagina } from "@/components/PiePagina";
import { SITIO } from "@/lib/config";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: {
    default: SITIO.titulo,
    template: `%s | ${SITIO.nombreCorto}`,
  },
  description: SITIO.descripcion,
  applicationName: SITIO.nombre,
  keywords: ["Adrián Núñez", "Misiones", "La Libertad Avanza", "Ley de Lemas", "Posadas"],
  authors: [{ name: SITIO.nombre }],
  openGraph: {
    type: "website",
    locale: SITIO.locale,
    url: SITIO.url,
    siteName: SITIO.nombre,
    title: SITIO.titulo,
    description: SITIO.descripcion,
    images: [{ url: "/render/compartir.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITIO.titulo,
    description: SITIO.descripcion,
    images: ["/render/compartir.jpg"],
  },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITIO.url}/rss.xml` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#371859",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={montserrat.variable}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-violeta focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <PiePagina />
      </body>
    </html>
  );
}
