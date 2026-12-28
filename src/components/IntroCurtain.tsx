"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CherryMark } from "./CherryMark";

type IntroPhase = "playing" | "opening" | "done";

const WORDMARK_LETTERS = ["J", "O", "M", "Ñ", "U", "K"] as const;
const LETTER_DELAYS = [0.06, 0.105, 0.15, 0.19, 0.23, 0.27] as const;

interface IntroCurtainProps {
  onReveal: () => void;
}

export function IntroCurtain({ onReveal }: IntroCurtainProps) {
  const [phase, setPhase] = useState<IntroPhase>("playing");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      onReveal();
      setPhase("done");
      return;
    }

    const openTimer = window.setTimeout(() => {
      setPhase("opening");
      onReveal();
    }, 740);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1380);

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
      aria-label="Presentación de Reserva Jomñuk"
      className={`fixed inset-0 z-[60] overflow-hidden ${
        isOpening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Hoja superior del telón */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: isOpening ? "-100%" : "0%" }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#161211] border-b border-[#C25866]/55"
      />

      {/* Hoja inferior del telón */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: isOpening ? "100%" : "0%" }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#161211] border-t border-[#C25866]/55"
      />

      {/* Filete borgoña central que se traza al instante y se parte al abrir */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{
          scaleX: 1,
          opacity: isOpening ? 0 : 0.85,
        }}
        transition={{
          scaleX: { duration: 0.36, delay: 0, ease: [0.23, 1, 0.32, 1] },
          opacity: { duration: 0.2 },
        }}
        className="absolute inset-x-0 top-1/2 h-[1px] origin-center bg-[#C25866]"
      />

      {/* Emblema y wordmark centrados (arranque inmediato en 0ms) */}
      <motion.div
        animate={{
          opacity: isOpening ? 0 : 1,
          scale: isOpening ? 1.03 : 1,
        }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0, ease: [0.23, 1, 0.32, 1] }}
          className="mb-4 rounded-full bg-[#161211] p-2.5"
        >
          <CherryMark className="h-9 w-7 text-[#C25866]" />
        </motion.div>

        <div className="flex items-center justify-center overflow-hidden bg-[#161211] px-4 py-1">
          {WORDMARK_LETTERS.map((letter, idx) => (
            <motion.span
              key={letter}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.38,
                delay: LETTER_DELAYS[idx],
                ease: [0.23, 1, 0.32, 1],
              }}
              className="inline-block font-serif text-5xl sm:text-7xl font-medium tracking-[0.22em] text-[#F3EFE6] last:tracking-normal"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.3, delay: 0.32, ease: [0.23, 1, 0.32, 1] }}
          className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8BFB2]"
        >
          Los Antiguos · 2024
        </motion.p>

        <button
          type="button"
          onClick={() => {
            onReveal();
            setPhase("done");
          }}
          className="absolute right-6 bottom-[max(1.5rem,env(safe-area-inset-bottom))] min-h-[44px] px-4 text-xs uppercase tracking-[0.16em] text-[#C8BFB2]/75 hover:text-[#F3EFE6] cursor-pointer active:scale-[0.97] transition-colors"
        >
          Saltar
        </button>
      </motion.div>
    </div>
  );
}
