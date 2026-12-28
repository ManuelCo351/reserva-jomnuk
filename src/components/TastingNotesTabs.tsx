"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { JOMNUK_DATA, type TastingTab } from "@/data/jomnuk";

export function TastingNotesTabs() {
  const tabs = JOMNUK_DATA.tastingTabs;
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
      {/* Barra de pestañas con indicador animado por layoutId */}
      <div
        role="tablist"
        aria-label="Ficha de cata y perfil de Reserva Jomñuk"
        className="flex flex-wrap items-center gap-1 border-b border-[#1A1715]/14"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative min-h-[44px] px-4 py-2.5 text-sm font-medium tracking-wide transition-colors cursor-pointer active:scale-[0.98] ${
                isActive
                  ? "text-[#1A1715]"
                  : "text-[#685F56] hover:text-[#1A1715]"
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.span
                  layoutId="jomnuk-tab-indicator"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#6E1D2A]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Contenido de la pestaña activa con AnimatePresence */}
      <div className="mt-7 min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            id={`panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-base leading-relaxed text-[#4E4740] max-w-[60ch]">
              {activeTab.summary}
            </p>

            <dl className="mt-6 divide-y divide-[#1A1715]/12 border-t border-b border-[#1A1715]/12">
              {activeTab.items.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: idx * 0.045,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4"
                >
                  <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#685F56] pt-0.5">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-8">
                    <p className="text-base font-medium text-[#1A1715] tabular-nums">
                      {item.value}
                    </p>
                    {"detail" in item && item.detail && (
                      <p className="mt-1 text-sm leading-relaxed text-[#4E4740]">
                        {item.detail}
                      </p>
                    )}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nota editorial de transparencia */}
      <p className="mt-5 text-xs leading-relaxed text-[#685F56] max-w-[60ch]">
        {JOMNUK_DATA.editorialNote}
      </p>
    </div>
  );
}
