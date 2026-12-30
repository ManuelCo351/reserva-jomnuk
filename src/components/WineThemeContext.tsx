"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  WINE_VARIANTS_MAP,
  type WineVariant,
  type WineVariantId,
} from "@/data/jomnuk";

interface WineThemeContextValue {
  activeVariant: WineVariantId;
  setActiveVariant: (variant: WineVariantId) => void;
  inCellar: boolean;
  setInCellar: (value: boolean) => void;
  navInCellar: boolean;
  setNavInCellar: (value: boolean) => void;
  currentWine: WineVariant;
}

const WineThemeContext = createContext<WineThemeContextValue | null>(null);

export function WineThemeProvider({ children }: { children: ReactNode }) {
  const [activeVariant, setActiveVariant] = useState<WineVariantId>("reserva");
  const [inCellar, setInCellar] = useState(false);
  const [navInCellar, setNavInCellar] = useState(false);

  const value = useMemo<WineThemeContextValue>(
    () => ({
      activeVariant,
      setActiveVariant,
      inCellar,
      setInCellar,
      navInCellar,
      setNavInCellar,
      currentWine: WINE_VARIANTS_MAP[activeVariant],
    }),
    [activeVariant, inCellar, navInCellar]
  );

  return (
    <WineThemeContext.Provider value={value}>
      {children}
    </WineThemeContext.Provider>
  );
}

export function useWineTheme(): WineThemeContextValue {
  const ctx = useContext(WineThemeContext);
  if (!ctx) {
    throw new Error("useWineTheme debe usarse dentro de WineThemeProvider");
  }
  return ctx;
}
