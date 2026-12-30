import { CherryMark } from "./CherryMark";
import { JOMNUK_DATA } from "@/data/jomnuk";

export function Footer() {
  return (
    <footer className="bg-[#141110] text-[#C8BFB2] border-t border-[#F3EFE6]/10 px-5 sm:px-8 lg:px-12 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-[1400px] flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <CherryMark className="w-4 h-6 text-[#C25866]" />
          <div className="text-xs leading-relaxed">
            <p className="font-serif text-sm tracking-[0.16em] uppercase text-[#F3EFE6]">
              {JOMNUK_DATA.fullName}
            </p>
            <p className="text-[#C8BFB2]/80">
              {JOMNUK_DATA.boutique.name} · {JOMNUK_DATA.boutique.shortAddress}
            </p>
          </div>
        </div>

        <p className="text-xs text-[#C8BFB2]/75 max-w-[52ch]">
          Beber con moderación. Prohibida su venta a menores de 18 años.
          Ediciones artesanales Malbec Reserva 2024, Malbec Singular 2023 y
          Grafión Dulce Natural (Sauvignon Blanco).
        </p>

        <a
          href="#inicio"
          className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.14em] text-[#C8BFB2] hover:text-[#F3EFE6] transition-colors"
        >
          Volver arriba
        </a>
      </div>
    </footer>
  );
}
