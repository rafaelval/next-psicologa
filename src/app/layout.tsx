import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Ana Belén Medialdea · Psicóloga Especialista en Terapia Breve",
  description:
    "Psicóloga sanitaria experta en terapia breve estratégica. Más de 12 años de experiencia. Sesiones prácticas, confidenciales y centradas en resultados medibles. ¡Contacta hoy!",
  keywords: [
    "psicóloga",
    "terapia breve",
    "terapia estratégica",
    "psicología",
    "terapia online",
    "ansiedad",
    "depresión",
    "duelo",
    "autoestima",
  ],
  authors: [{ name: "Ana Belén Medialdea" }],
  creator: "Ana Belén Medialdea",
  publisher: "Ana Belén Medialdea",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://anabelenmedialdea.es",
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  themeColor: "#10243b",
  openGraph: {
    title: "Ana Belén Medialdea · Psicóloga Especialista en Terapia Breve",
    description:
      "Transformación personal en pocas sesiones. Terapia breve estratégica basada en evidencia científica.",
    type: "website",
    locale: "es_ES",
    siteName: "Ana Belén Medialdea",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ana Belén Medialdea · Psicóloga",
    description:
      "Psicóloga sanitaria con especialidad en terapia breve estratégica. Más de 12 años de experiencia.",
    creator: "@medialdea",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <meta charSet="utf-8" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Ana Belén Medialdea",
              image: "https://anabelenmedialdea.es/og-image.png",
              description: "Psicóloga sanitaria experta en terapia breve estratégica",
              url: "https://anabelenmedialdea.es",
              telephone: "+34612345678",
              email: "ana@terapiabreve.es",
              areaServed: "ES",
              priceRange: "$$",
              knowsAbout: ["Terapia Breve", "Psicología Clínica", "Terapia Estratégica"],
              hasOccupation: {
                "@type": "Occupation",
                name: "Psicóloga Sanitaria",
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
