/**
 * Fuente única de verdad 100% verificada para la colección Jomñuk y La Boutique del Vino.
 *
 * Todos los datos provienen exclusivamente de:
 * - Entrevista a Gastón Jomñuk en TiempoSur (24/10/2023)
 * - Perfil oficial e historia destacada "JOMÑUK" en Instagram (@laboutiquedelvinoo)
 * - Etiquetas reales de Malbec Reserva 2024, Malbec Singular 2023 y Grafión Dulce Natural
 */

export type WineVariantId = "reserva" | "singular" | "grafion";
export type InquiryTarget = "coleccion" | WineVariantId;

export interface TastingTabItem {
  label: string;
  value: string;
  detail?: string;
}

export interface TastingTab {
  id: "cata" | "tecnica" | "maridaje";
  label: string;
  summary: string;
  items: TastingTabItem[];
}

export interface AnatomyCallout {
  id: string;
  title: string;
  detail: string;
  position: "top" | "middle" | "bottom";
}

export interface IdentitySpec {
  label: string;
  value: string;
}

export interface WineTheme {
  canvas: string;
  surface: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accent: string;
  accentHover: string;
  accentDark: string;
  haloRgba: string;
  haloSoftRgba: string;
  navTint: string;
}

export interface WineVariant {
  id: WineVariantId;
  shortLabel: string;
  compactLabel: string;
  name: string;
  fullName: string;
  varietalLine: string;
  vintageLabel: string;
  heroTagline: string;
  sectionId: "reserva" | "singular" | "grafion";
  sectionHeading: string;
  sectionLead: string;
  highlightQuote?: {
    text: string;
    source: string;
  };
  revealPills: [string, string];
  verifiedTags: string[];
  identitySpecs: IdentitySpec[];
  editorialNote: string;
  theme: WineTheme;
  anatomyCallouts: AnatomyCallout[];
  tastingTabs: TastingTab[];
}

export const RESERVA_AGING_STEPS = [
  {
    step: "Poda en Los Antiguos",
    detail:
      "Ramas de poda y troncos de cerezos seleccionados de la chacra familiar de Gastón y Ananías Jomñuk.",
  },
  {
    step: "Envío a San Rafael",
    detail:
      "La madera patagónica viaja hasta Finca Cuadro Benegas (Mendoza) para macerarse junto al Malbec.",
  },
  {
    step: "8 a 10 meses en barrica",
    detail:
      "Estacionamiento prolongado en barrica de roble acompañado por chips de cerezo antigüense.",
  },
  {
    step: "Edición Reserva 2024",
    detail:
      "Vino de guarda, complejo y elegante, presentado con lacre borgoña y etiqueta crema con acentos negros.",
  },
] as const;

export const RED_COMPARISON_ROWS = [
  {
    axis: "Partida",
    singular: "Primera edición · Añada 2023",
    reserva: "Edición de guarda · Añada 2024",
  },
  {
    axis: "Tiempo en madera",
    singular: "4 meses de maceración con chips de cerezo",
    reserva: "8 a 10 meses en barrica de roble + chips",
  },
  {
    axis: "Perfil oficial",
    singular: "Color cereza con ribete púrpura, juventud y frescura",
    reserva: "Vino de guarda, complejo y elegante",
  },
  {
    axis: "Identidad visual",
    singular: "Etiqueta blanca con acentos y tipografía carmesí",
    reserva: "Etiqueta crema con acentos negros y lacre borgoña",
  },
] as const;

export const GRAFION_STORY = {
  title: "De la cereza Grafión al Sauvignon Blanco Dulce Natural",
  body: "Grafión toma el nombre de una de las variedades de cereza más representativas de Los Antiguos. Esta etiqueta lleva el sello de la familia —la maceración con chips de cerezos antigüenses— hacia un Sauvignon Blanco Dulce Natural en botella de vidrio cristalino.",
} as const;

export const GRAFION_HIGHLIGHTS = [
  {
    title: "El único blanco de la colección",
    detail:
      "Sauvignon Blanco Dulce Natural, sumando una expresión luminosa junto a los dos Malbec tintos.",
  },
  {
    title: "Botella de vidrio cristalino",
    detail:
      "Envase transparente que deja ver el tono dorado pálido natural del vino, rematado con cápsula negra mate.",
  },
  {
    title: "Etiqueta dorada y leyenda vertical",
    detail:
      "Cereza abstracta en trazo dorado, tipografía GRAFION en oro y la firma «Macerado con chips de cerezos de Los Antiguos» impresa en vertical.",
  },
] as const;

export const WINE_VARIANTS: WineVariant[] = [
  {
    id: "reserva",
    shortLabel: "Reserva 2024",
    compactLabel: "Reserva",
    name: "Malbec Reserva",
    fullName: "Jomñuk Malbec Reserva 2024",
    varietalLine: "Malbec de Guarda · Los Antiguos, Patagonia",
    vintageLabel: "AÑADA 2024",
    heroTagline: "8 a 10 meses en barrica de roble + chips de cerezo patagónico",
    sectionId: "reserva",
    sectionHeading: "Malbec Reserva 2024: tiempo, barrica y madera de cerezo.",
    sectionLead:
      "Lanzado como el vino de guarda de la familia Jomñuk, combina Malbec elaborado en Finca Cuadro Benegas (San Rafael, Mendoza) con 8 a 10 meses en barrica de roble y chips de cerezos de Los Antiguos.",
    highlightQuote: {
      text: "Un vino de guarda, complejo y elegante, creado para quienes saben que el verdadero sabor está en los detalles.",
      source: "Lanzamiento oficial Jomñuk Reserva · @laboutiquedelvinoo",
    },
    revealPills: ["Lacre borgoña · Reserva 2024", "8 a 10 meses en barrica"],
    verifiedTags: [
      "Malbec Reserva 2024",
      "Vino de guarda",
      "8 a 10 meses en barrica",
      "Chips de cerezo",
      "Lacre borgoña",
    ],
    identitySpecs: [
      { label: "Varietal", value: "100% Malbec" },
      { label: "Añada", value: "2024 · Reserva" },
      { label: "Crianza", value: "8 a 10 meses en barrica" },
      { label: "Terminación", value: "Lacre borgoña · Negro" },
    ],
    editorialNote:
      "Disponible en La Boutique del Vino · Consultá la disponibilidad de la partida Reserva 2024.",
    theme: {
      canvas: "#F3EFE6",
      surface: "#EAE4D7",
      inkPrimary: "#1A1715",
      inkSecondary: "#4E4740",
      inkMuted: "#685F56",
      accent: "#6E1D2A",
      accentHover: "#54141F",
      accentDark: "#C25866",
      haloRgba: "rgba(110,29,42,0.20)",
      haloSoftRgba: "rgba(194,88,102,0.08)",
      navTint: "rgba(243,239,230,0.92)",
    },
    anatomyCallouts: [
      {
        id: "reserva-lacre",
        title: "Lacre borgoña artesanal",
        detail:
          "Sellado diagonal en cuello que distingue la edición Reserva 2024.",
        position: "top",
      },
      {
        id: "reserva-etiqueta",
        title: "Etiqueta crema · Negro",
        detail:
          "Papel crema de corte curvo con silueta de cereza y acentos negros.",
        position: "middle",
      },
      {
        id: "reserva-madera",
        title: "8–10 meses barrica + chips",
        detail:
          "Macerado con chips de cerezos de Los Antiguos en Finca Cuadro Benegas.",
        position: "bottom",
      },
    ],
    tastingTabs: [
      {
        id: "cata",
        label: "Origen",
        summary:
          "Una partida artesanal concebida por Gastón y Ananías Jomñuk que une la chacra de cerezas de Los Antiguos con la vinificación en San Rafael.",
        items: [
          {
            label: "Madera patagónica",
            value: "Chips de poda y troncos de cerezos de Los Antiguos",
            detail: "Provenientes de la chacra familiar trabajada desde los años noventa.",
          },
          {
            label: "Bodega elaboradora",
            value: "Finca Cuadro Benegas · San Rafael, Mendoza",
          },
          {
            label: "Guarda en madera",
            value: "8 a 10 meses en barrica de roble + chipiado de cerezo",
          },
        ],
      },
      {
        id: "tecnica",
        label: "La Botella",
        summary:
          "Presentación sobria pensada para el vino de guarda de la casa, con detalles táctiles propios de la edición Reserva.",
        items: [
          { label: "Envase", value: "Botella bordelesa de vidrio oscuro" },
          { label: "Sellado", value: "Lacre borgoña diagonal / cápsula negra" },
          { label: "Etiqueta", value: "Papel crema cálido con acentos diagonales negros" },
          {
            label: "Leyenda oficial",
            value: "Macerado con chips de cerezos de Los Antiguos",
          },
        ],
      },
      {
        id: "maridaje",
        label: "Boutique",
        summary:
          "Conseguí Malbec Reserva 2024 directamente en La Boutique del Vino en Los Antiguos, Santa Cruz.",
        items: [
          { label: "Punto de venta", value: "La Boutique del Vino · Martín Fierro 174" },
          {
            label: "Horarios",
            value: "Mar a Jue 18:00–22:00 · Vie y Sáb 18:00–23:00",
          },
          { label: "Contacto", value: "@laboutiquedelvinoo · +54 9 297 538-9391" },
        ],
      },
    ],
  },
  {
    id: "singular",
    shortLabel: "Singular 2023",
    compactLabel: "Singular",
    name: "Malbec Singular",
    fullName: "Jomñuk Malbec Singular 2023",
    varietalLine: "Malbec Joven · Primera Partida",
    vintageLabel: "AÑADA 2023",
    heroTagline: "4 meses de maceración con chips de cerezo · frescura y asado patagónico",
    sectionId: "singular",
    sectionHeading: "Malbec Singular 2023: juventud, frescura y asado patagónico.",
    sectionLead:
      "La primera partida que dio inicio al proyecto Jomñuk. Con cuatro meses de maceración sobre chips de cerezos de Los Antiguos, destaca por su perfil joven y directo.",
    highlightQuote: {
      text: "Presenta un color cereza con ribete púrpura, indicativo de su juventud y frescura, pero también su potencial para unir parrilla, familia y un buen asado patagónico.",
      source: "Nota oficial · @laboutiquedelvinoo",
    },
    revealPills: ["Cápsula carmesí · Singular 2023", "4 meses con chips de cerezo"],
    verifiedTags: [
      "Color cereza",
      "Ribete púrpura",
      "Juventud y frescura",
      "Asado patagónico",
      "4 meses en chips",
    ],
    identitySpecs: [
      { label: "Varietal", value: "100% Malbec" },
      { label: "Añada", value: "2023 · Singular" },
      { label: "Maceración", value: "4 meses con chips" },
      { label: "Terminación", value: "Etiqueta blanca · Carmesí" },
    ],
    editorialNote:
      "Primera partida de la familia Jomñuk · Disponible en La Boutique del Vino.",
    theme: {
      canvas: "#F6ECE9",
      surface: "#EFE0DC",
      inkPrimary: "#1C1516",
      inkSecondary: "#544346",
      inkMuted: "#6E5A5E",
      accent: "#A61C2E",
      accentHover: "#861524",
      accentDark: "#E05263",
      haloRgba: "rgba(166,28,46,0.20)",
      haloSoftRgba: "rgba(224,82,99,0.09)",
      navTint: "rgba(246,236,233,0.92)",
    },
    anatomyCallouts: [
      {
        id: "singular-capsula",
        title: "Cápsula roja metálica",
        detail: "Terminación limpia en tono carmesí de la línea Singular 2023.",
        position: "top",
      },
      {
        id: "singular-etiqueta",
        title: "Etiqueta blanca · Carmesí",
        detail: "Bandas diagonales rojas y tipografía carmesí.",
        position: "middle",
      },
      {
        id: "singular-madera",
        title: "4 meses chipiado cerezo",
        detail: "Maceración de 4 meses con chips de cerezos de Los Antiguos.",
        position: "bottom",
      },
    ],
    tastingTabs: [
      {
        id: "cata",
        label: "Carácter",
        summary:
          "Edición inaugural de Jomñuk, descrita por La Boutique del Vino como «poesía embotellada» pensada para compartir en la mesa patagónica.",
        items: [
          {
            label: "Vista oficial",
            value: "Color cereza con ribete púrpura",
            detail: "Indicativo de su juventud y frescura.",
          },
          {
            label: "Maceración",
            value: "4 meses con chips de cerezos de Los Antiguos",
          },
          {
            label: "Mesa sugerida",
            value: "Parrilla, familia y un buen asado patagónico",
          },
        ],
      },
      {
        id: "tecnica",
        label: "La Botella",
        summary:
          "Identidad visual luminosa en blanco y rojo carmesí que la diferencia a primera vista de la edición Reserva.",
        items: [
          { label: "Envase", value: "Botella bordelesa de vidrio oscuro" },
          { label: "Cápsula", value: "Rojo carmesí metálico / negro" },
          {
            label: "Etiqueta",
            value: "Blanco brillante con bandas diagonales carmesí y silueta de cereza",
          },
          {
            label: "Leyenda oficial",
            value: "Macerado con chips de cerezos de Los Antiguos",
          },
        ],
      },
      {
        id: "maridaje",
        label: "Boutique",
        summary:
          "Consultá disponibilidad de Malbec Singular 2023 directamente en La Boutique del Vino.",
        items: [
          { label: "Punto de venta", value: "La Boutique del Vino · Martín Fierro 174" },
          {
            label: "Horarios",
            value: "Mar a Jue 18:00–22:00 · Vie y Sáb 18:00–23:00",
          },
          { label: "Contacto", value: "@laboutiquedelvinoo · +54 9 297 538-9391" },
        ],
      },
    ],
  },
  {
    id: "grafion",
    shortLabel: "Grafión",
    compactLabel: "Grafión",
    name: "Grafión Dulce Natural",
    fullName: "Grafión Jomñuk · Dulce Natural",
    varietalLine: "Sauvignon Blanco Dulce Natural · Los Antiguos",
    vintageLabel: "DULCE NATURAL",
    heroTagline: "Sauvignon Blanco macerado con chips de cerezos de Los Antiguos",
    sectionId: "grafion",
    sectionHeading: "Grafión: Sauvignon Blanco Dulce Natural con chips de cerezo.",
    sectionLead:
      "La expresión blanca de la colección Jomñuk. Un Sauvignon Blanco Dulce Natural macerado con chips de cerezos de Los Antiguos, presentado en botella de vidrio cristalino con detalles en dorado.",
    revealPills: ["Vidrio cristalino · Dorado", "Sauvignon Blanco Dulce Natural"],
    verifiedTags: [
      "Sauvignon Blanco",
      "Dulce Natural",
      "Chips de cerezo",
      "Vidrio cristalino",
      "Acentos dorados",
    ],
    identitySpecs: [
      { label: "Varietal", value: "Sauvignon Blanco" },
      { label: "Estilo", value: "Dulce Natural" },
      { label: "Maceración", value: "Chips de cerezo" },
      { label: "Terminación", value: "Vidrio cristal · Oro" },
    ],
    editorialNote:
      "Edición blanca de la colección Jomñuk · Disponible en La Boutique del Vino.",
    theme: {
      canvas: "#F7F3E3",
      surface: "#EFE8CE",
      inkPrimary: "#1D1912",
      inkSecondary: "#524938",
      inkMuted: "#6B604A",
      accent: "#855D14",
      accentHover: "#6B4A0E",
      accentDark: "#D8B25C",
      haloRgba: "rgba(184,137,43,0.22)",
      haloSoftRgba: "rgba(216,178,92,0.10)",
      navTint: "rgba(247,243,227,0.92)",
    },
    anatomyCallouts: [
      {
        id: "grafion-capsula",
        title: "Cápsula negra mate",
        detail: "Terminación sobria sobre el cuello translúcido de la botella.",
        position: "top",
      },
      {
        id: "grafion-vidrio",
        title: "Vidrio cristal · Dorado",
        detail: "Botella transparente que deja ver el tono dorado del vino.",
        position: "middle",
      },
      {
        id: "grafion-etiqueta",
        title: "Acentos oro · Grafión",
        detail: "Cereza abstracta dorada y leyenda vertical de chips de cerezo.",
        position: "bottom",
      },
    ],
    tastingTabs: [
      {
        id: "cata",
        label: "Identidad",
        summary:
          "El paso de Jomñuk hacia el universo de los blancos dulces naturales, manteniendo intacto el sello patagónico de los cerezos de Los Antiguos.",
        items: [
          { label: "Varietal y estilo", value: "Sauvignon Blanco · Dulce Natural" },
          {
            label: "Maceración",
            value: "Macerado con chips de cerezos de Los Antiguos",
          },
          {
            label: "Origen del nombre",
            value: "En homenaje a la cereza Grafión de Los Antiguos",
          },
        ],
      },
      {
        id: "tecnica",
        label: "La Botella",
        summary:
          "Diseño luminoso en vidrio transparente y detalles metálicos dorados, distinto a los dos Malbec tintos de la familia.",
        items: [
          { label: "Envase", value: "Botella bordelesa de vidrio transparente" },
          { label: "Cápsula", value: "Negra mate" },
          {
            label: "Etiqueta",
            value: "Blanco crema con acentos dorados y cereza abstracta en trazo oro",
          },
          {
            label: "Leyenda vertical",
            value: "Macerado con chips de cerezos de Los Antiguos",
          },
        ],
      },
      {
        id: "maridaje",
        label: "Boutique",
        summary:
          "Consultá disponibilidad de Grafión Dulce Natural directamente en La Boutique del Vino.",
        items: [
          { label: "Punto de venta", value: "La Boutique del Vino · Martín Fierro 174" },
          {
            label: "Horarios",
            value: "Mar a Jue 18:00–22:00 · Vie y Sáb 18:00–23:00",
          },
          { label: "Contacto", value: "@laboutiquedelvinoo · +54 9 297 538-9391" },
        ],
      },
    ],
  },
];

export const WINE_VARIANTS_MAP: Record<WineVariantId, WineVariant> = {
  reserva: WINE_VARIANTS[0],
  singular: WINE_VARIANTS[1],
  grafion: WINE_VARIANTS[2],
};

export const JOMNUK_DATA = {
  brand: "Jomñuk",
  fullName: "Vinos Jomñuk",
  wordmark: "JOMÑUK",
  creators: "Gastón y Ananías Jomñuk",
  originLocation: "Los Antiguos, Santa Cruz, Patagonia Argentina",
  coordinates: "46°33′S · 71°37′W",
  wineryPartner: "Finca Cuadro Benegas · San Rafael, Mendoza",
  quote: {
    text: "Llama la atención tener un producto con esencia de lo nuestro, que es lo que busqué.",
    author: "Gastón Jomñuk",
    source: "Entrevista TiempoSur, Los Antiguos",
  },
  boutique: {
    name: "La Boutique del Vino",
    address: "Martín Fierro 174, Los Antiguos (9041), Santa Cruz",
    shortAddress: "Martín Fierro 174, Los Antiguos",
    hours: [
      { days: "Martes a Jueves", time: "18:00 a 22:00" },
      { days: "Viernes y Sábados", time: "18:00 a 23:00" },
    ],
    instagramHandle: "@laboutiquedelvinoo",
    instagramUrl: "https://www.instagram.com/laboutiquedelvinoo/",
    whatsappNumber: "5492975389391",
    whatsappDisplay: "+54 9 297 538-9391",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Martin+Fierro+174,+Los+Antiguos,+Santa+Cruz,+Argentina",
  },
  provenanceLedger: [
    {
      label: "Madera de cerezo",
      value: "Chacra familiar Jomñuk · Los Antiguos, Santa Cruz",
    },
    {
      label: "Elaboración y crianza",
      value: "Finca Cuadro Benegas · San Rafael, Mendoza",
    },
    {
      label: "Tintos Malbec",
      value: "Reserva 2024 (8–10 meses en barrica) · Singular 2023 (4 meses)",
    },
    {
      label: "Blanco Dulce",
      value: "Grafión · Sauvignon Blanco Dulce Natural con chips de cerezo",
    },
  ],
} as const;

const WHATSAPP_MESSAGES: Record<InquiryTarget, string> = {
  coleccion:
    "Hola, te escribo desde la web de Jomñuk para consultar disponibilidad de la colección (Reserva 2024, Singular 2023 y Grafión) en La Boutique del Vino.",
  reserva:
    "Hola, te escribo desde la web de Jomñuk para consultar disponibilidad del Malbec Reserva 2024 en La Boutique del Vino.",
  singular:
    "Hola, te escribo desde la web de Jomñuk para consultar disponibilidad del Malbec Singular 2023 en La Boutique del Vino.",
  grafion:
    "Hola, te escribo desde la web de Jomñuk para consultar disponibilidad de Grafión Dulce Natural (Sauvignon Blanco) en La Boutique del Vino.",
};

export function getWhatsAppUrl(target: InquiryTarget = "coleccion"): string {
  const encoded = encodeURIComponent(WHATSAPP_MESSAGES[target]);
  return `https://wa.me/${JOMNUK_DATA.boutique.whatsappNumber}?text=${encoded}`;
}
