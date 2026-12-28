"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { CherryMark } from "./CherryMark";
import { getWhatsAppUrl } from "@/data/jomnuk";

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 40;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  return (
    <header
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      className={`fixed top-[2px] inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-[#F3EFE6]/88 backdrop-blur-md border-b border-[#1A1715]/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12 h-16"
      >
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 text-[#1A1715] min-h-[44px] pr-2"
        >
          <CherryMark className="w-4 h-6 text-[#6E1D2A]" />
          <span className="font-serif text-lg tracking-[0.18em] uppercase font-medium">
            Jomñuk
          </span>
        </a>

        <div className="hidden md:flex items-center gap-9 text-sm text-[#4E4740]">
          <a
            href="#terroir"
            className="min-h-[44px] inline-flex items-center hover:text-[#1A1715] transition-colors"
          >
            Terroir
          </a>
          <a
            href="#cata"
            className="min-h-[44px] inline-flex items-center hover:text-[#1A1715] transition-colors"
          >
            Cata y Oficio
          </a>
          <a
            href="#boutique"
            className="min-h-[44px] inline-flex items-center hover:text-[#1A1715] transition-colors"
          >
            La Boutique
          </a>
        </div>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="hover-lift inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 rounded-full border border-[#1A1715]/20 bg-[#F3EFE6]/70 text-xs sm:text-sm font-medium tracking-wide text-[#1A1715] active:scale-[0.97] hover:border-[#6E1D2A] hover:bg-[#6E1D2A] hover:text-[#F3EFE6]"
        >
          Consultar
        </a>
      </nav>
    </header>
  );
}
