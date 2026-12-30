"use client";

import { useEffect, useState } from "react";
import { CherryMark } from "./CherryMark";

type IntroPhase = "playing" | "opening" | "done";

const WORDMARK_LETTERS = ["J", "O", "M", "Ñ", "U", "K"] as const;
const LETTER_DELAYS_MS = [40, 80, 120, 160, 200, 240] as const;

interface IntroCurtainProps {
  onReveal: () => void;
}

/**
 * Presentación inicial 100% CSS GPU:
 * Un único velo oscuro unificado que arma el emblema y JOMÑUK letra por letra
 * y se eleva limpiamente hacia arriba revelando las 3 botellas del Hero.
 */
export function IntroCurtain({ onReveal }: IntroCurtainProps) {
  const [phase, setPhase] = useState<IntroPhase>("playing");

  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      setPhase("opening");
      onReveal();
    }, 780);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1460);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onReveal]);

  if (phase === "done") {
    return null;
  }

  const isOpening = phase === "opening";

  return (
    <div
      data-intro-curtain={phase}
      aria-label="Presentación de Vinos Jomñuk"
      style={{
        transform: isOpening
          ? "translate3d(0, -100%, 0)"
          : "translate3d(0, 0, 0)",
        transition: "transform 640ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#161211] px-6 text-center border-b border-[#C25866]/50 ${
        isOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      <div
        className="mb-4"
        style={{
          animation:
            "jomnuk-intro-pop 320ms cubic-bezier(0.23, 1, 0.32, 1) 0ms both",
        }}
      >
        <CherryMark className="h-9 w-7 text-[#C25866]" />
      </div>

      <div className="flex items-center justify-center overflow-hidden">
        {WORDMARK_LETTERS.map((letter, idx) => (
          <span
            key={letter}
            style={{
              animation: `jomnuk-intro-rise 380ms cubic-bezier(0.23, 1, 0.32, 1) ${LETTER_DELAYS_MS[idx]}ms both`,
            }}
            className="inline-block font-serif text-5xl sm:text-7xl font-medium tracking-[0.22em] text-[#F3EFE6] last:tracking-normal"
          >
            {letter}
          </span>
        ))}
      </div>

      <div
        aria-hidden="true"
        style={{
          animation:
            "jomnuk-intro-rule 380ms cubic-bezier(0.23, 1, 0.32, 1) 160ms both",
        }}
        className="mt-4 h-[1px] w-16 origin-center bg-[#C25866]"
      />

      <p
        style={{
          animation:
            "jomnuk-intro-fade 320ms cubic-bezier(0.23, 1, 0.32, 1) 260ms both",
        }}
        className="mt-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8BFB2]"
      >
        Los Antiguos · Patagonia
      </p>

      <button
        type="button"
        onClick={() => {
          onReveal();
          setPhase("done");
        }}
        className="absolute right-6 bottom-[max(1.5rem,env(safe-area-inset-bottom))] min-h-[44px] px-4 text-xs uppercase tracking-[0.16em] text-[#C8BFB2]/80 hover:text-[#F3EFE6] cursor-pointer active:scale-[0.97] transition-colors"
      >
        Saltar
      </button>
    </div>
  );
}
