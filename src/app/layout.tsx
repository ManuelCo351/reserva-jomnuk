import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { getSiteUrl } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jomñuk — Vinos Artesanales de Los Antiguos, Patagonia",
    template: "%s · Vinos Jomñuk",
  },
  description:
    "Vinos artesanales de Gastón y Ananías Jomñuk macerados con chips de cerezos de Los Antiguos, Santa Cruz: Malbec Reserva 2024, Malbec Singular 2023 y Grafión Dulce Natural en La Boutique del Vino.",
  keywords: [
    "Jomñuk",
    "Reserva Jomñuk",
    "Malbec Reserva 2024",
    "Malbec Singular 2023",
    "Grafión Jomñuk",
    "Sauvignon Blanco Dulce Natural",
    "vino macerado con chips de cerezo",
    "vinos de Los Antiguos",
    "Santa Cruz Patagonia",
    "La Boutique del Vino Los Antiguos",
  ],
  authors: [{ name: "Gastón y Ananías Jomñuk" }],
  creator: "Vinos Jomñuk",
  publisher: "La Boutique del Vino",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Jomñuk — Vinos Artesanales de Los Antiguos, Patagonia",
    description:
      "Malbec Reserva 2024, Malbec Singular 2023 y Grafión Dulce Natural macerados con chips de cerezos de Los Antiguos. Disponibles en La Boutique del Vino, Martín Fierro 174.",
    url: "/",
    siteName: "Vinos Jomñuk",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jomñuk — Vinos Artesanales · Los Antiguos, Patagonia",
    description:
      "Malbec Reserva 2024, Malbec Singular 2023 y Grafión Dulce Natural macerados con chips de cerezos patagónicos.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3EFE6" },
    { media: "(prefers-color-scheme: dark)", color: "#191615" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-[100dvh] bg-[#F3EFE6] text-[#1A1715] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
