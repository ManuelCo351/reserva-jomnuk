"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  WINE_VARIANTS_MAP,
  type TastingTab,
  type WineVariantId,
} from "@/data/jomnuk";

interface TastingNotesTabsProps {
  variant?: WineVariantId;
}

export function TastingNotesTabs({
  variant = "reserva",
}: TastingNotesTabsProps) {
  const wine = WINE_VARIANTS_MAP[variant];
  const tabs = wine.tastingTabs;
  const [activeId, setActiveId] = useState<TastingTab["id"]>("cata");

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = tabs[(index + 1) % tabs.length];
      setActiveId(next.id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = tabs[(index - 1 + tabs.length) % tabs.length];
      setActiveId(prev.id);
    }
  };

  return (
    <div className="w-full">
      {/* Barra de pestañas siempre en 1 sola fila (grid-cols-3) */}
      <div
        role="tablist"
        aria-label={`Ficha de cata y perfil de ${wine.fullName}`}
        className="grid grid-cols-3 border-b border-[#1A1715]/14"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              id={`tab-${variant}-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${variant}-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              style={{
                color: isActive ? wine.theme.inkPrimary : wine.theme.inkMuted,
              }}
              className="relative min-h-[44px] px-2 sm:px-4 py-2.5 text-center text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap transition-colors cursor-pointer active:scale-[0.98]"
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.span
                  layoutId={`jomnuk-tab-indicator-${variant}`}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  style={{ backgroundColor: wine.theme.accent }}
                  className="absolute inset-x-0 -bottom-[1px] h-[2px]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Contenido de la pestaña activa */}
      <div className="mt-6 min-h-[250px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            id={`panel-${variant}-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${variant}-${activeTab.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          >
            <p
              style={{ color: wine.theme.inkSecondary }}
              className="text-sm sm:text-base leading-relaxed max-w-[60ch]"
            >
              {activeTab.summary}
            </p>

            <dl className="mt-5 divide-y divide-[#1A1715]/12 border-t border-b border-[#1A1715]/12">
              {activeTab.items.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3.5"
                >
                  <dt
                    style={{ color: wine.theme.inkMuted }}
                    className="sm:col-span-4 text-xs uppercase tracking-[0.14em] pt-0.5"
                  >
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-8">
                    <p
                      style={{ color: wine.theme.inkPrimary }}
                      className="text-sm sm:text-base font-medium tabular-nums"
                    >
                      {item.value}
                    </p>
                    {"detail" in item && item.detail && (
                      <p
                        style={{ color: wine.theme.inkSecondary }}
                        className="mt-0.5 text-sm leading-relaxed"
                      >
                        {item.detail}
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nota editorial sobria */}
      <p
        style={{ color: wine.theme.inkMuted }}
        className="mt-4 text-xs leading-relaxed max-w-[60ch]"
      >
        {wine.editorialNote}
      </p>
    </div>
  );
}
