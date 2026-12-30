"use client";

import { useRef, type PointerEvent } from "react";
import { motion } from "motion/react";
import { ArrowDown, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { JOMNUK_DATA, WINE_VARIANTS } from "@/data/jomnuk";
import { BottleArtwork } from "./BottleArtwork";

interface HeroBottleCarouselProps {
  heroRevealed: boolean;
  heroIndex: number;
  onSelectIndex: (index: number) => void;
  onManualInteract: () => void;
}

/**
 * Carrusel orbital físico de 3 botellas:
 * Las 3 variantes permanecen montadas en slots (-1, 0, +1) y se desplazan
 * físicamente con física spring al rotar — cero parpadeo y cero doble fantasma.
 */
export function HeroBottleCarousel({
  heroRevealed,
  heroIndex,
  onSelectIndex,
  onManualInteract,
}: HeroBottleCarouselProps) {
  const swipeStartXRef = useRef<number | null>(null);
  const heroWine = WINE_VARIANTS[heroIndex];

  const handleSelect = (nextIdx: number) => {
    onManualInteract();
    onSelectIndex(
      ((nextIdx % WINE_VARIANTS.length) + WINE_VARIANTS.length) %
        WINE_VARIANTS.length
    );
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    swipeStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (swipeStartXRef.current === null) return;
    const deltaX = event.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(deltaX) < 40) return;
    handleSelect(deltaX < 0 ? heroIndex + 1 : heroIndex - 1);
  };

  return (
    <section
      id="inicio"
      data-section-id="inicio"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{ touchAction: "pan-y" }}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip px-5 sm:px-8 lg:px-12 pt-20 pb-6 sm:pb-9"
    >
      {/* Coordenada de origen y añada/estilo activo */}
      <div
        style={{ color: heroWine.theme.inkMuted }}
        className="relative z-20 mx-auto flex w-full max-w-[1400px] items-center justify-between text-xs"
      >
        <span className="font-mono tracking-[0.12em] tabular-nums">
          {JOMNUK_DATA.coordinates}
        </span>
        <motion.span
          key={heroWine.id}
          initial={{ opacity: 0.45, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="font-mono tracking-[0.12em] tabular-nums"
        >
          {heroWine.vintageLabel}
        </motion.span>
      </div>

      {/* Escenario Orbital de 3 Botellas + Marca de Agua Monumental detrás */}
      <div className="relative mx-auto my-auto flex w-full max-w-[1400px] items-center justify-center py-2 sm:py-4">
        {/* Wordmark monumental sutil SIEMPRE detrás de las 3 botellas (z-[1]) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-[1] flex items-center justify-center overflow-hidden"
        >
          <span
            style={{ color: heroWine.theme.inkPrimary }}
            className="inline-flex font-serif text-[clamp(4.4rem,16vw,13.5rem)] font-medium leading-[0.86] tracking-[-0.035em] opacity-[0.11] transition-colors duration-500"
          >
            {JOMNUK_DATA.wordmark}
          </span>
        </div>

        {/* Carrusel orbital de 3 slots físicos */}
        <motion.div
          initial={{ y: 34, scale: 0.94, opacity: 0 }}
          animate={
            heroRevealed
              ? { y: 0, scale: 1, opacity: 1 }
              : { y: 34, scale: 0.94, opacity: 0 }
          }
          transition={{ duration: 0.85, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="relative z-10 flex h-[43dvh] min-h-[300px] max-h-[540px] lg:h-[58dvh] lg:max-h-[600px] w-full items-center justify-center"
        >
          {WINE_VARIANTS.map((wine, idx) => {
            // Posición circular relativa: -1 (izquierda), 0 (centro), +1 (derecha)
            let rel = idx - heroIndex;
            if (rel > 1) rel -= WINE_VARIANTS.length;
            if (rel < -1) rel += WINE_VARIANTS.length;

            const isCenter = rel === 0;

            return (
              <button
                key={wine.id}
                type="button"
                onClick={() => {
                  if (!isCenter) handleSelect(idx);
                }}
                aria-label={
                  isCenter
                    ? `${wine.fullName} seleccionado`
                    : `Ver ${wine.fullName}`
                }
                aria-pressed={isCenter}
                style={{
                  transform: `translate3d(${rel * 112}%, ${
                    isCenter ? 0 : 18
                  }px, 0) scale(${isCenter ? 1 : 0.68}) rotate(${
                    rel * 8.5
                  }deg)`,
                  opacity: isCenter ? 1 : 0.52,
                  zIndex: isCenter ? 20 : 10,
                  transition:
                    "transform 780ms cubic-bezier(0.23, 1, 0.32, 1), opacity 550ms ease",
                  willChange: "transform, opacity",
                }}
                className={`absolute flex w-[132px] sm:w-[175px] lg:w-[225px] items-center justify-center focus-visible:outline-2 ${
                  isCenter ? "cursor-default" : "cursor-pointer hover:opacity-80"
                }`}
              >
                <BottleArtwork
                  variant={wine.id}
                  floating={true}
                  floatClassName={
                    isCenter ? "jomnuk-bottle-float" : "jomnuk-bottle-float-flank"
                  }
                  floatDelay={
                    isCenter ? undefined : rel === -1 ? "-1.1s" : "-2.2s"
                  }
                  showHalo={isCenter}
                  showFloorShadow={isCenter}
                  className="h-[38dvh] min-h-[260px] max-h-[460px] lg:h-[54dvh] lg:max-h-[550px] w-auto"
                />
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Pie editorial del Hero con controles en 1 sola fila en mobile y desktop */}
      <div className="relative z-20 mx-auto w-full max-w-[1400px] pt-3">
        {/* Selector de 3 variantes + flechas Anterior / Siguiente en una sola fila limpia */}
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleSelect(heroIndex - 1)}
            aria-label="Variante anterior"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1A1715]/16 bg-white/50 text-[#1A1715] cursor-pointer active:scale-[0.94] hover:border-[#1A1715]/40 transition-colors"
          >
            <CaretLeft size={15} weight="bold" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Variantes de la colección Jomñuk"
            className="inline-flex items-center gap-0.5 sm:gap-1 rounded-full border border-[#1A1715]/12 bg-white/55 p-1 backdrop-blur-sm"
          >
            {WINE_VARIANTS.map((variant, idx) => {
              const isActive = idx === heroIndex;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={`relative min-h-[36px] rounded-full px-3 sm:px-4 text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap cursor-pointer active:scale-[0.97] transition-colors ${
                    isActive
                      ? "text-[#F3EFE6]"
                      : "text-[#2E2924] hover:text-[#1A1715]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hero-variant-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      style={{ backgroundColor: variant.theme.accent }}
                      className="absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  <span className="sm:hidden">{variant.compactLabel}</span>
                  <span className="hidden sm:inline">{variant.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleSelect(heroIndex + 1)}
            aria-label="Variante siguiente"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1A1715]/16 bg-white/50 text-[#1A1715] cursor-pointer active:scale-[0.94] hover:border-[#1A1715]/40 transition-colors"
          >
            <CaretRight size={15} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={heroRevealed ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="h-[1px] w-full origin-left bg-[#1A1715]/14"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-3 pt-3.5">
          <div className="md:col-span-6">
            <motion.div
              key={heroWine.id}
              initial={{ opacity: 0.45, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            >
              <h1
                style={{ color: heroWine.theme.inkPrimary }}
                className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.02em]"
              >
                {heroWine.fullName}
              </h1>
              <p
                style={{ color: heroWine.theme.inkSecondary }}
                className="mt-0.5 text-sm sm:text-base"
              >
                {heroWine.varietalLine}
              </p>
            </motion.div>
          </div>

          <div className="md:col-span-6 flex items-center justify-between md:justify-end gap-4">
            <p
              style={{ color: heroWine.theme.inkSecondary }}
              className="text-xs sm:text-sm max-w-[34ch] md:text-right"
            >
              {heroWine.heroTagline}
            </p>
            <a
              href={`#${heroWine.sectionId}`}
              aria-label={`Ir a la ficha de ${heroWine.fullName}`}
              style={{ borderColor: heroWine.theme.accent }}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-[#1A1715] active:scale-[0.95] transition-colors"
            >
              <ArrowDown
                size={18}
                weight="light"
                aria-hidden="true"
                className="jomnuk-arrow-nudge"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
