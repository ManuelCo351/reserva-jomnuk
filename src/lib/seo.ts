import { JOMNUK_DATA, WINE_VARIANTS } from "@/data/jomnuk";

const DEFAULT_SITE_URL = "https://reserva-jomnuk.vercel.app";

/**
 * Devuelve la URL canónica base del sitio sin barra final.
 * Configurable en Vercel mediante NEXT_PUBLIC_SITE_URL.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

/**
 * Serialización segura de JSON-LD para prevenir cierre prematuro de </script> (XSS).
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Grafo Schema.org 100% basado en hechos verificados (sin precios ni reseñas inventadas).
 */
export function buildJomnukJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Vinos Jomñuk",
        description:
          "Colección artesanal de vinos macerados con chips de cerezos de Los Antiguos, Santa Cruz, Patagonia Argentina.",
        inLanguage: "es-AR",
      },
      {
        "@type": "Brand",
        "@id": `${siteUrl}/#brand`,
        name: "Jomñuk",
        url: siteUrl,
        description:
          "Proyecto familiar de Gastón y Ananías Jomñuk en Los Antiguos, Santa Cruz: vinos elaborados en Finca Cuadro Benegas (San Rafael, Mendoza) y macerados con chips de madera de cerezos patagónicos.",
      },
      {
        "@type": "LiquorStore",
        "@id": `${siteUrl}/#boutique`,
        name: JOMNUK_DATA.boutique.name,
        url: siteUrl,
        telephone: JOMNUK_DATA.boutique.whatsappDisplay,
        sameAs: [JOMNUK_DATA.boutique.instagramUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Martín Fierro 174",
          addressLocality: "Los Antiguos",
          addressRegion: "Santa Cruz",
          postalCode: "9041",
          addressCountry: "AR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -46.55,
          longitude: -71.6167,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
            opens: "18:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Friday", "Saturday"],
            opens: "18:00",
            closes: "23:00",
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#coleccion`,
        name: "Colección de Vinos Jomñuk",
        numberOfItems: WINE_VARIANTS.length,
        itemListElement: WINE_VARIANTS.map((wine, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            "@id": `${siteUrl}/#${wine.sectionId}`,
            name: wine.fullName,
            description: wine.sectionLead,
            category: "Wine",
            url: `${siteUrl}/#${wine.sectionId}`,
            brand: {
              "@id": `${siteUrl}/#brand`,
            },
          },
        })),
      },
    ],
  };
}
