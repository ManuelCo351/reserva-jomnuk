"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { CherryMark } from "./CherryMark";
import { useWineTheme } from "./WineThemeContext";
import { getWhatsAppUrl } from "@/data/jomnuk";

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const { activeVariant, currentWine, navInCellar } = useWineTheme();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 20;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  const accentColor = navInCellar
    ? currentWine.theme.accentDark
    : currentWine.theme.accent;

  return (
    <header
      data-nav-cellar={navInCellar ? "true" : "false"}
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        backgroundColor: navInCellar
          ? "rgba(25, 22, 21, 0.92)"
          : scrolled
          ? currentWine.theme.navTint
          : "transparent",
      }}
      className={`fixed top-[2px] inset-x-0 z-40 transition-colors duration-200 ${
        navInCellar
          ? "backdrop-blur-md border-b border-[#F3EFE6]/12"
          : scrolled
          ? "backdrop-blur-md border-b border-[#1A1715]/10"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12 h-16"
      >
        <a
          href="#inicio"
          className={`inline-flex items-center gap-2.5 min-h-[44px] pr-2 transition-colors duration-300 ${
            navInCellar ? "text-[#F3EFE6]" : "text-[#1A1715]"
          }`}
        >
          <CherryMark
            className="w-4 h-6 transition-colors duration-300"
            style={{ color: accentColor }}
          />
          <span className="font-serif text-lg tracking-[0.18em] uppercase font-medium">
            Jomñuk
          </span>
        </a>

        <div
          className={`hidden md:flex items-center gap-9 text-sm transition-colors duration-300 ${
            navInCellar ? "text-[#C8BFB2]" : "text-[#4E4740]"
          }`}
        >
          <a
            href="#terroir"
            className={`min-h-[44px] inline-flex items-center transition-colors ${
              navInCellar ? "hover:text-[#F3EFE6]" : "hover:text-[#1A1715]"
            }`}
          >
            Terroir
          </a>
          <a
            href="#reserva"
            className={`min-h-[44px] inline-flex items-center transition-colors ${
              navInCellar ? "hover:text-[#F3EFE6]" : "hover:text-[#1A1715]"
            }`}
          >
            Colección
          </a>
          <a
            href="#boutique"
            className={`min-h-[44px] inline-flex items-center transition-colors ${
              navInCellar ? "hover:text-[#F3EFE6]" : "hover:text-[#1A1715]"
            }`}
          >
            La Boutique
          </a>
        </div>

        <a
          href={getWhatsAppUrl(navInCellar ? "coleccion" : activeVariant)}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            borderColor: navInCellar
              ? "rgba(243,239,230,0.28)"
              : "rgba(26,23,21,0.22)",
          }}
          className={`hover-lift inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 rounded-full border text-xs sm:text-sm font-medium tracking-wide active:scale-[0.97] transition-colors duration-300 ${
            navInCellar
              ? "bg-[#F3EFE6]/10 text-[#F3EFE6] hover:bg-[#F3EFE6] hover:text-[#191615]"
              : "bg-white/55 text-[#1A1715] hover:bg-[#1A1715] hover:text-[#F3EFE6]"
          }`}
        >
          Consultar
        </a>
      </nav>
    </header>
  );
}
