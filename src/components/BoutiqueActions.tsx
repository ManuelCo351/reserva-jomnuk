"use client";

import { useState } from "react";
import {
  WhatsappLogo,
  InstagramLogo,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { JOMNUK_DATA, getWhatsAppUrl } from "@/data/jomnuk";

export function BoutiqueActions() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(JOMNUK_DATA.boutique.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* CTAs principales */}
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="hover-lift btn-sheen relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full bg-[#6E1D2A] text-sm font-medium tracking-wide text-[#F3EFE6] active:scale-[0.97] hover:bg-[#842333]"
        >
          <WhatsappLogo size={18} weight="regular" aria-hidden="true" />
          <span>Consultar disponibilidad</span>
          <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
        </a>

        <a
          href={JOMNUK_DATA.boutique.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover-lift inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full border border-[#F3EFE6]/22 bg-transparent text-sm font-medium tracking-wide text-[#F3EFE6] active:scale-[0.97] hover:border-[#F3EFE6]/50 hover:bg-[#F3EFE6]/8"
        >
          <InstagramLogo size={18} weight="regular" aria-hidden="true" />
          <span>{JOMNUK_DATA.boutique.instagramHandle}</span>
        </a>
      </div>

      {/* Acciones secundarias de ubicación */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-[#C8BFB2]">
        <a
          href={JOMNUK_DATA.boutique.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[44px] hover:text-[#F3EFE6] underline decoration-[#F3EFE6]/25 hover:decoration-[#F3EFE6]/70 transition-colors"
        >
          <MapPin size={16} weight="light" aria-hidden="true" />
          <span>Cómo llegar en Google Maps</span>
        </a>

        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex items-center gap-2 min-h-[44px] text-sm text-[#C8BFB2] hover:text-[#F3EFE6] cursor-pointer active:scale-[0.97] transition-colors"
        >
          {copied ? (
            <>
              <Check
                size={16}
                weight="bold"
                className="text-[#C25866]"
                aria-hidden="true"
              />
              <span className="text-[#F3EFE6]">Dirección copiada</span>
            </>
          ) : (
            <>
              <Copy size={16} weight="light" aria-hidden="true" />
              <span>Copiar dirección</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
