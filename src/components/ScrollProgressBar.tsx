"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useWineTheme } from "./WineThemeContext";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const { currentWine, inCellar } = useWineTheme();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const barColor = inCellar
    ? currentWine.theme.accentDark
    : currentWine.theme.accent;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, backgroundColor: barColor }}
      className="fixed top-0 inset-x-0 z-50 h-[2px] origin-left pointer-events-none transition-colors duration-500"
    />
  );
}
