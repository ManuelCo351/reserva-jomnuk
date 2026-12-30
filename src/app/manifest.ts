import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vinos Jomñuk — Los Antiguos, Patagonia",
    short_name: "Jomñuk",
    description:
      "Vinos artesanales macerados con chips de cerezos de Los Antiguos: Malbec Reserva 2024, Malbec Singular 2023 y Grafión Dulce Natural.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3EFE6",
    theme_color: "#6E1D2A",
    lang: "es-AR",
  };
}
