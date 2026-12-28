import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reserva Jomñuk — Malbec Artesanal de Los Antiguos, Patagonia",
  description:
    "Malbec Reserva 2024 macerado con chips de madera de cerezos de Los Antiguos, Santa Cruz. Un vino de autor de Gastón y Ananías Jomñuk disponible en La Boutique del Vino.",
  openGraph: {
    title: "Reserva Jomñuk — Malbec Artesanal · Los Antiguos, Patagonia",
    description:
      "Macerado con chips de cerezos de Los Antiguos y criado en barrica de roble. Disponible en La Boutique del Vino, Martín Fierro 174.",
    locale: "es_AR",
    type: "website",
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
