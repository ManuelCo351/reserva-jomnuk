"use client";

import { useWineTheme } from "./WineThemeContext";

/**
 * Fondo ambiental mimetizado 100% GPU:
 * Pre-renderiza las 4 atmósferas (Reserva, Singular, Grafión y Cava Oscura)
 * y realiza el crossfade únicamente con `opacity` para mantener 60fps constantes.
 */
export function AmbientFlavorBackdrop() {
  const { activeVariant, inCellar } = useWineTheme();

  return (
    <div
      aria-hidden="true"
      data-active-variant={activeVariant}
      data-in-cellar={inCellar ? "true" : "false"}
      className="fixed inset-0 -z-10 pointer-events-none"
    >
      {/* Reserva 2024 — Piedra mineral cálida + velo borgoña sutil */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          !inCellar && activeVariant === "reserva" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "#F3EFE6",
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(110,29,42,0.06) 0%, rgba(243,239,230,0) 70%)",
        }}
      />

      {/* Singular 2023 — Rubor mineral cereza + velo carmesí sutil */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          !inCellar && activeVariant === "singular" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "#F6ECE9",
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(166,28,46,0.075) 0%, rgba(246,236,233,0) 70%)",
        }}
      />

      {/* Grafión Dulce Natural — Lino solar / champaña + velo oro pálido */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          !inCellar && activeVariant === "grafion" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "#F7F3E3",
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(184,137,43,0.10) 0%, rgba(247,243,227,0) 70%)",
        }}
      />

      {/* La Boutique del Vino — Cava oscura */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          inCellar ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "#191615",
          backgroundImage:
            "radial-gradient(circle at 30% 45%, rgba(110,29,42,0.18) 0%, rgba(25,22,21,0) 62%)",
        }}
      />
    </div>
  );
}
