"use client";

import { useId } from "react";
import { motion, type MotionValue } from "motion/react";

interface BottleArtworkProps {
  className?: string;
  shadowScale?: MotionValue<number>;
  shadowOpacity?: MotionValue<number>;
  showFloorShadow?: boolean;
  floating?: boolean;
  /**
   * Prop opcional para reemplazar en el futuro el SVG de estudio
   * por una fotografía PNG recortada (ej. "/images/reserva-jomnuk-bottle.png").
   */
  photoSrc?: string;
}

/**
 * Representación de estudio fiel de la botella real JOMÑUK MALBEC RESERVA 2024:
 * - Botella bordelesa oscura de hombros altos con reflejos cilíndricos de estudio
 * - Lacre borgoña diagonal sobre el cuello
 * - Etiqueta de papel algodón crema con borde superior curvo y acentos negros mate
 * - Silueta negra de cereza con arcos concéntricos y tipografía serif JOMÑUK
 */
export function BottleArtwork({
  className = "h-[68dvh] max-h-[650px] w-auto",
  shadowScale,
  shadowOpacity,
  showFloorShadow = true,
  floating = true,
}: BottleArtworkProps) {
  const uid = useId();
  const glassBodyId = `${uid}-glassBody`;
  const softboxLeftId = `${uid}-softboxLeft`;
  const rimRightId = `${uid}-rimRight`;
  const waxSealId = `${uid}-waxSeal`;
  const labelPaperId = `${uid}-labelPaper`;
  const cornerInkId = `${uid}-cornerInk`;
  const baseDepthId = `${uid}-baseDepth`;
  const labelClipId = `${uid}-labelClip`;
  const bottleClipId = `${uid}-bottleClip`;

  return (
    <div className="relative inline-flex flex-col items-center justify-center select-none pointer-events-none">
      {/* Halo borgoña-ámbar circular perfecto sin bordes rectangulares */}
      {floating && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[210%] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="jomnuk-pulse-halo h-full w-full rounded-full bg-[radial-gradient(circle,rgba(110,29,42,0.22)_0%,rgba(194,88,102,0.08)_34%,rgba(110,29,42,0)_60%)]" />
        </div>
      )}
      <div className={floating ? "jomnuk-bottle-float" : undefined}>
      <svg
        viewBox="0 0 320 920"
        fill="none"
        role="img"
        aria-label="Botella de Reserva Jomñuk Malbec Reserva 2024, macerado con chips de cerezos de Los Antiguos"
        className={`${className} drop-shadow-[0_24px_34px_rgba(26,23,21,0.24)]`}
      >
        <defs>
          {/* Vidrio oscuro bordelés con volumen cilíndrico */}
          <linearGradient id={glassBodyId} x1="56" y1="0" x2="264" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D0C0B" />
            <stop offset="10%" stopColor="#1D1A17" />
            <stop offset="22%" stopColor="#352E29" />
            <stop offset="34%" stopColor="#1A1715" />
            <stop offset="68%" stopColor="#12100F" />
            <stop offset="86%" stopColor="#26211E" />
            <stop offset="95%" stopColor="#171412" />
            <stop offset="100%" stopColor="#0B0A09" />
          </linearGradient>

          {/* Reflejo softbox vertical izquierdo */}
          <linearGradient id={softboxLeftId} x1="82" y1="0" x2="118" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="40%" stopColor="#F5EFE4" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Filete especular de contorno derecho (despega sobre fondo oscuro #191615) */}
          <linearGradient id={rimRightId} x1="248" y1="0" x2="262" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3EFE6" stopOpacity="0" />
            <stop offset="55%" stopColor="#F3EFE6" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#F3EFE6" stopOpacity="0.06" />
          </linearGradient>

          {/* Lacre borgoña artesanal */}
          <linearGradient id={waxSealId} x1="122" y1="22" x2="198" y2="178" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#862434" />
            <stop offset="35%" stopColor="#6E1D2A" />
            <stop offset="75%" stopColor="#4B111B" />
            <stop offset="100%" stopColor="#330A11" />
          </linearGradient>

          {/* Papel algodón crema con curvatura cilíndrica */}
          <linearGradient id={labelPaperId} x1="68" y1="0" x2="252" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDD5C5" />
            <stop offset="14%" stopColor="#F4EFE4" />
            <stop offset="48%" stopColor="#FAF6EE" />
            <stop offset="84%" stopColor="#EFE9DC" />
            <stop offset="100%" stopColor="#CFC6B5" />
          </linearGradient>

          {/* Acento negro carbón mate con volumen curvo */}
          <linearGradient id={cornerInkId} x1="68" y1="0" x2="252" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#141210" />
            <stop offset="40%" stopColor="#26221F" />
            <stop offset="100%" stopColor="#131110" />
          </linearGradient>

          {/* Sombra interna en la base de la botella */}
          <linearGradient id={baseDepthId} x1="0" y1="840" x2="0" y2="904" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0C0B0A" stopOpacity="0" />
            <stop offset="55%" stopColor="#080706" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2A2420" stopOpacity="0.4" />
          </linearGradient>

          {/* Clip de la silueta de la etiqueta curva */}
          <clipPath id={labelClipId}>
            <path d="M68 388 C126 358, 198 354, 252 372 L252 742 C252 745, 250 747, 247 747 L73 747 C70 747, 68 745, 68 742 Z" />
          </clipPath>

          {/* Clip de la silueta completa del vidrio */}
          <clipPath id={bottleClipId}>
            <path d="M132 26 C132 22, 136 20, 160 20 C184 20, 188 22, 188 26 L189 44 C193 46, 194 54, 189 57 L191 190 C192 224, 214 250, 238 274 C254 290, 262 312, 262 344 L262 868 C262 890, 246 902, 224 902 L96 902 C74 902, 58 890, 58 868 L58 344 C58 312, 66 290, 82 274 C106 250, 128 224, 129 190 L131 57 C126 54, 127 46, 131 44 Z" />
          </clipPath>
        </defs>

        {/* Cuerpo de vidrio bordelés */}
        <path
          d="M132 26 C132 22, 136 20, 160 20 C184 20, 188 22, 188 26 L189 44 C193 46, 194 54, 189 57 L191 190 C192 224, 214 250, 238 274 C254 290, 262 312, 262 344 L262 868 C262 890, 246 902, 224 902 L96 902 C74 902, 58 890, 58 868 L58 344 C58 312, 66 290, 82 274 C106 250, 128 224, 129 190 L131 57 C126 54, 127 46, 131 44 Z"
          fill={`url(#${glassBodyId})`}
        />

        {/* Reflejos de estudio sobre el vidrio */}
        <g clipPath={`url(#${bottleClipId})`}>
          {/* Softbox vertical izquierdo con respiración luminosa sutil (GPU compositor) */}
          <rect
            x="78"
            y="250"
            width="40"
            height="645"
            fill={`url(#${softboxLeftId})`}
            className={floating ? "jomnuk-glass-shimmer" : undefined}
          />
          {/* Brillo curvo del hombro izquierdo con destello suave */}
          <path
            d="M128 205 C118 242, 92 268, 76 300 C70 314, 72 328, 84 328 C98 296, 126 266, 136 218 Z"
            fill="#F5EFE4"
            opacity="0.2"
            className={floating ? "jomnuk-glass-shimmer" : undefined}
          />
          {/* Brillo fino del hombro derecho */}
          <path
            d="M192 212 C202 246, 224 270, 242 298 C247 306, 244 316, 236 312 C220 284, 198 258, 188 220 Z"
            fill="#F5EFE4"
            opacity="0.11"
          />
          {/* Filete de contorno derecho */}
          <rect x="246" y="290" width="16" height="608" fill={`url(#${rimRightId})`} />
          {/* Base / picada de vidrio */}
          <rect x="58" y="838" width="204" height="64" fill={`url(#${baseDepthId})`} />
          <path
            d="M78 886 C116 896, 204 896, 242 886"
            stroke="#F3EFE6"
            strokeOpacity="0.14"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Contorno hairline sutil para definición sobre fondos oscuros */}
        <path
          d="M132 26 C132 22, 136 20, 160 20 C184 20, 188 22, 188 26 L189 44 C193 46, 194 54, 189 57 L191 190 C192 224, 214 250, 238 274 C254 290, 262 312, 262 344 L262 868 C262 890, 246 902, 224 902 L96 902 C74 902, 58 890, 58 868 L58 344 C58 312, 66 290, 82 274 C106 250, 128 224, 129 190 L131 57 C126 54, 127 46, 131 44 Z"
          stroke="#F3EFE6"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        {/* Lacre borgoña diagonal (sello Reserva 2024) */}
        <g>
          <path
            d="M131 24 C131 20, 136 18, 160 18 C184 18, 189 20, 189 24 L190 43 C195 45, 195 55, 190 58 L192 146 C188 156, 181 153, 178 164 C175 174, 167 171, 164 156 C158 144, 146 135, 138 144 C133 149, 128 142, 128 132 L130 58 C125 55, 125 45, 130 43 Z"
            fill={`url(#${waxSealId})`}
          />
          {/* Brillo satinado del lacre en el borde izquierdo */}
          <path
            d="M138 30 L138 128 C142 126, 145 124, 147 120 L147 30 Z"
            fill="#E39AA6"
            opacity="0.16"
          />
          {/* Labio superior del gollete */}
          <path
            d="M131 47 C146 50, 174 50, 189 47"
            stroke="#29070D"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <path
            d="M132 45 C146 47.5, 174 47.5, 188 45"
            stroke="#D98290"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </g>

        {/* Etiqueta crema curva de JOMÑUK MALBEC RESERVA 2024 */}
        <g clipPath={`url(#${labelClipId})`}>
          {/* Papel crema con sombreado cilíndrico */}
          <rect x="68" y="352" width="184" height="396" fill={`url(#${labelPaperId})`} />

          {/* Acento diagonal negro carbón superior izquierdo (Reserva 2024) */}
          <path d="M68 354 L154 354 L68 432 Z" fill={`url(#${cornerInkId})`} />
          {/* Línea fina sutil del borde diagonal */}
          <path
            d="M68 432 L154 354"
            stroke="#6E1D2A"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* Acento diagonal negro carbón inferior derecho */}
          <path d="M252 686 L252 747 L186 747 Z" fill={`url(#${cornerInkId})`} />

          {/* Silueta negra brillante de cereza + arcos concéntricos */}
          <g transform="translate(116, 434)">
            {/* Tallo curvo */}
            <path
              d="M42 46 C43 26, 51 11, 66 3"
              stroke="#191615"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M66 3 C70 1.5, 73 2.8, 74.5 5.2"
              stroke="#191615"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Cuerpo de la cereza */}
            <path
              d="M42 46 C31 42, 16 48, 14 65 C12 83, 26 102, 42 102 C58 102, 72 83, 70 65 C68 48, 53 42, 42 46 Z"
              fill="#171413"
            />
            {/* Brillo sutil en la cereza */}
            <path
              d="M27 58 C23 64, 23 73, 27 80"
              stroke="#F5EFE4"
              strokeOpacity="0.22"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Líneas finas concéntricas a la derecha */}
            <path
              d="M75 54 C81 63, 81 78, 74 88"
              stroke="#191615"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.72"
            />
            <path
              d="M81 58 C86 66, 86 77, 80 85"
              stroke="#191615"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              d="M87 63 C90.5 68.5, 90.5 75.5, 86.5 81"
              stroke="#191615"
              strokeWidth="0.85"
              strokeLinecap="round"
              opacity="0.32"
            />
          </g>

          {/* Tipografía oficial de la etiqueta */}
          <text
            x="160"
            y="584"
            textAnchor="middle"
            fill="#1A1715"
            fontSize="29"
            fontWeight="600"
            letterSpacing="4.5"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            JOMÑUK
          </text>

          <line
            x1="122"
            y1="598"
            x2="198"
            y2="598"
            stroke="#6E1D2A"
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />

          <text
            x="160"
            y="622"
            textAnchor="middle"
            fill="#2B2623"
            fontSize="11.5"
            fontWeight="500"
            letterSpacing="2.8"
            style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
          >
            MALBEC RESERVA
          </text>

          <text
            x="160"
            y="646"
            textAnchor="middle"
            fill="#6E1D2A"
            fontSize="14"
            fontWeight="600"
            letterSpacing="3"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            2024
          </text>

          <text
            x="160"
            y="704"
            textAnchor="middle"
            fill="#4E4740"
            fontSize="7.4"
            fontWeight="500"
            letterSpacing="1.6"
            style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
          >
            MACERADO CON CHIPS
          </text>
          <text
            x="160"
            y="717"
            textAnchor="middle"
            fill="#4E4740"
            fontSize="7.4"
            fontWeight="500"
            letterSpacing="1.5"
            style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
          >
            DE CEREZOS DE LOS ANTIGUOS
          </text>
        </g>
      </svg>
      </div>

      {/* Sombra física elíptica debajo de la botella, sincronizada con scroll y levitación */}
      {showFloorShadow && (
        <motion.div
          aria-hidden="true"
          style={{
            scale: shadowScale,
            opacity: shadowOpacity,
          }}
          className="-mt-4 w-[58%]"
        >
          <div
            className={`h-7 w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,17,16,0.58)_0%,rgba(20,17,16,0.18)_48%,rgba(20,17,16,0)_74%)] blur-[3px] ${
              floating ? "jomnuk-shadow-float" : ""
            }`}
          />
        </motion.div>
      )}
    </div>
  );
}
