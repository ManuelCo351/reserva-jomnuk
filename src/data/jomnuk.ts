/**
 * Fuente única de verdad para Reserva Jomñuk y La Boutique del Vino.
 *
 * Los datos marcados como [VERIFICADO] provienen de notas locales (TiempoSur, oct. 2023)
 * y del perfil oficial @laboutiquedelvinoo en Instagram.
 * Los datos marcados como [EDITORIAL / EDITABLE] son propuestas realistas listas para
 * actualizar con la ficha enológica oficial de partida.
 */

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

export const JOMNUK_DATA = {
  // [VERIFICADO] Identidad y producto
  brand: "Jomñuk",
  fullName: "Reserva Jomñuk",
  wordmark: "JOMÑUK",
  subtitle: "Malbec Artesanal · Los Antiguos, Patagonia",
  vintage: "2024",
  labelTagline: "Macerado con chips de cerezos de Los Antiguos",
  creators: "Gastón y Ananías Jomñuk",
  originLocation: "Los Antiguos, Santa Cruz, Patagonia Argentina",
  coordinates: "46°33′S · 71°37′W",
  wineryPartner: "Finca Cuadro Benegas · San Rafael, Mendoza",
  aging: "8 a 10 meses en barrica de roble + chipiado de cerezo patagónico",
  siblingEdition: {
    name: "Malbec Singular 2023",
    detail: "Primera partida · 4 meses de maceración con chips de cerezo de Los Antiguos",
  },
  quote: {
    text: "Llama la atención tener un producto con esencia de lo nuestro, que es lo que busqué.",
    author: "Gastón Jomñuk",
    source: "Entrevista TiempoSur, Los Antiguos",
  },

  // [VERIFICADO] La Boutique del Vino (@laboutiquedelvinoo)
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
    // [VERIFICADO EN DIRECTORIO PÚBLICO / EDITABLE] Teléfono local 0297 538-9391
    whatsappNumber: "5492975389391",
    whatsappDisplay: "+54 9 297 538-9391",
    whatsappMessage:
      "Hola, te escribo desde la web de Reserva Jomñuk para consultar disponibilidad del Malbec Reserva 2024 en La Boutique del Vino.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Martin+Fierro+174,+Los+Antiguos,+Santa+Cruz,+Argentina",
  },

  // [VERIFICADO] Puntos de anatomía de la botella (Acto 3)
  anatomyCallouts: [
    {
      id: "lacre",
      title: "Lacre borgoña artesanal",
      detail: "Sellado diagonal en cuello que protege la guarda de la partida Reserva 2024.",
      position: "top",
    },
    {
      id: "etiqueta",
      title: "Etiqueta de papel mineral",
      detail: "Corte curvo con silueta de cereza patagónica y acentos negros de edición Reserva.",
      position: "middle",
    },
    {
      id: "madera",
      title: "Chipiado de cerezo antigüense",
      detail: "Ramas de poda y troncos de la chacra familiar macerados junto al Malbec en barrica.",
      position: "bottom",
    },
  ],

  // [VERIFICADO] Cuadro de origen y trazabilidad (Acto 2)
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
      label: "Estacionamiento Reserva",
      value: "8 a 10 meses en barrica de roble + chips de cerezo",
    },
    {
      label: "Edición hermana",
      value: "Malbec Singular 2023 · 4 meses de maceración",
    },
  ],

  // [EDITORIAL / EDITABLE] Nota de transparencia para la ficha de cata
  editorialNote:
    "Perfil sensorial y maridaje editorial sugerido para Reserva 2024 — sujeto a la ficha enológica de cada partida.",

  tastingTabs: [
    {
      id: "cata",
      label: "Notas de Cata",
      summary:
        "Un tinto de guarda, complejo y elegante, donde la estructura del Malbec de San Rafael abraza el perfume silvestre de la madera de cerezo patagónico.",
      items: [
        {
          label: "Vista",
          value: "Rojo rubí profundo con destellos violáceos oscuros",
          detail: "Lágrima lenta y brillante en copa, propia de su paso por barrica.",
        },
        {
          label: "Nariz",
          value: "Cereza negra madura, guinda fresca y humo dulce",
          detail: "Notas sutiles de cacao amargo, vainilla seca y madera de cerezo tostada.",
        },
        {
          label: "Boca",
          value: "Entrada sedosa, taninos firmes de grano fino",
          detail: "Final prolongado con tensión fresca y eco frutal patagónico.",
        },
      ],
    },
    {
      id: "tecnica",
      label: "Perfil Técnico",
      summary:
        "Partida artesanal concebida en Los Antiguos y vinificada en Mendoza uniendo dos geografías en una misma botella.",
      items: [
        { label: "Varietal", value: "100% Malbec" },
        { label: "Añada", value: "2024 · Edición Reserva" },
        { label: "Maceración", value: "Chips de poda y troncos de cerezo de Los Antiguos" },
        { label: "Guarda en madera", value: "8 a 10 meses en barrica de roble" },
        { label: "Servicio sugerido", value: "15° – 17°C · Decantar 20 min" },
        { label: "Alcohol y lote", value: "Consultar etiqueta de partida vigente" },
      ],
    },
    {
      id: "maridaje",
      label: "Maridaje",
      summary:
        "Pensado para la mesa patagónica de fuego lento, sabores ahumados y contrastes dulces de fruta fina.",
      items: [
        {
          label: "Fuegos del sur",
          value: "Cordero patagónico al asador",
          detail: "La estructura tánica equilibra la jugosidad y las brasas lentas.",
        },
        {
          label: "Caza y ahumados",
          value: "Lomito de ciervo con reducción de frutos rojos",
          detail: "Resuena con las notas de guinda y madera de cerezo del corte.",
        },
        {
          label: "Tabla y cierre",
          value: "Quesos estacionados de oveja · Chocolate amargo 70% con cerezas",
          detail: "Ideal para descorchar sin apuro en la sobremesa.",
        },
      ],
    },
  ] satisfies TastingTab[],
} as const;

export function getWhatsAppUrl(): string {
  const encoded = encodeURIComponent(JOMNUK_DATA.boutique.whatsappMessage);
  return `https://wa.me/${JOMNUK_DATA.boutique.whatsappNumber}?text=${encoded}`;
}
