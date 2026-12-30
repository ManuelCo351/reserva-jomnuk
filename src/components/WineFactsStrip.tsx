"use client";

import { Drop, CalendarBlank, Tree, SealCheck } from "@phosphor-icons/react";
import { WINE_VARIANTS_MAP, type WineVariantId } from "@/data/jomnuk";

interface WineFactsStripProps {
  variant: WineVariantId;
}

const SPEC_ICONS = [Drop, CalendarBlank, Tree, SealCheck] as const;

/**
 * Ficha de identidad 100% verificada por variante (sin métricas ni notas inventadas).
 */
export function WineFactsStrip({ variant }: WineFactsStripProps) {
  const wine = WINE_VARIANTS_MAP[variant];

  return (
    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#1A1715]/12 py-5">
      {wine.identitySpecs.map((spec, idx) => {
        const Icon = SPEC_ICONS[idx % SPEC_ICONS.length];
        return (
          <div key={spec.label} className="space-y-1">
            <dt
              style={{ color: wine.theme.inkMuted }}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em]"
            >
              <Icon
                size={14}
                weight="light"
                style={{ color: wine.theme.accent }}
                aria-hidden="true"
              />
              <span>{spec.label}</span>
            </dt>
            <dd
              style={{ color: wine.theme.inkPrimary }}
              className="text-sm font-medium leading-snug tabular-nums"
            >
              {spec.value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
