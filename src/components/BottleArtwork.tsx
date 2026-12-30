"use client";

import { useId } from "react";
import { motion, type MotionValue } from "motion/react";
import { WINE_VARIANTS_MAP, type WineVariantId } from "@/data/jomnuk";

interface BottleArtworkProps {
  variant?: WineVariantId;
  className?: string;
  shadowScale?: MotionValue<number>;
  shadowOpacity?: MotionValue<number>;
  showFloorShadow?: boolean;
  showHalo?: boolean;
  floating?: boolean;
  floatClassName?: string;
  floatDelay?: string;
  /**
   * Prop opcional para reemplazar en el futuro el SVG de estudio
   * por una fotografía PNG recortada de cada variante.
   */
  photoSrc?: string;
}

const BOTTLE_PATH =
  "M132 26 C132 22, 136 20, 160 20 C184 20, 188 22, 188 26 L189 44 C193 46, 194 54, 189 57 L191 190 C192 224, 214 250, 238 274 C254 290, 262 312, 262 344 L262 868 C262 890, 246 902, 224 902 L96 902 C74 902, 58 890, 58 868 L58 344 C58 312, 66 290, 82 274 C106 250, 128 224, 129 190 L131 57 C126 54, 127 46, 131 44 Z";

const LABEL_PATH =
  "M68 388 C126 358, 198 354, 252 372 L252 742 C252 745, 250 747, 247 747 L73 747 C70 747, 68 745, 68 742 Z";

/**
 * Representación de estudio fiel de las 3 botellas reales de la colección Jomñuk:
 * - reserva: vidrio bordelés oscuro, lacre borgoña diagonal, etiqueta crema + acentos negros
 * - singular: vidrio bordelés oscuro, cápsula roja metálica, etiqueta blanca + acentos carmesí
 * - grafion: vidrio transparente verdoso con Sauvignon Blanco dorado, cápsula negra mate,
 *   etiqueta off-white + acentos dorados + cereza abstracta oro + texto vertical izquierdo
 */
export function BottleArtwork({
  variant = "reserva",
  className = "h-[68dvh] max-h-[650px] w-auto",
  shadowScale,
  shadowOpacity,
  showFloorShadow = true,
  showHalo = true,
  floating = true,
  floatClassName = "jomnuk-bottle-float",
  floatDelay,
}: BottleArtworkProps) {
  const uid = useId();
  const glassBodyId = `${uid}-glassBody`;
  const wineLiquidId = `${uid}-wineLiquid`;
  const softboxLeftId = `${uid}-softboxLeft`;
  const rimRightId = `${uid}-rimRight`;
  const capsuleId = `${uid}-capsule`;
  const labelPaperId = `${uid}-labelPaper`;
  const cornerAccentId = `${uid}-cornerAccent`;
  const baseDepthId = `${uid}-baseDepth`;
  const labelClipId = `${uid}-labelClip`;
  const bottleClipId = `${uid}-bottleClip`;
  const hatchGoldId = `${uid}-hatchGold`;

  const wine = WINE_VARIANTS_MAP[variant];
  const isGrafion = variant === "grafion";
  const isSingular = variant === "singular";

  return (
    <div className="relative inline-flex flex-col items-center justify-center select-none pointer-events-none">
      {/* Ciclorama de estudio sutil desplazado levemente hacia abajo */}
      {floating && showHalo && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[54%] left-1/2 -z-10 aspect-square w-[195%] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="jomnuk-pulse-halo h-full w-full rounded-full"
            style={{
              background: `radial-gradient(circle, ${wine.theme.haloRgba} 0%, ${wine.theme.haloSoftRgba} 34%, rgba(0,0,0,0) 60%)`,
            }}
          />
        </div>
      )}

      <div
        className={floating ? floatClassName : undefined}
        style={floating && floatDelay ? { animationDelay: floatDelay } : undefined}
      >
        <svg
          viewBox="0 0 320 920"
          fill="none"
          role="img"
          aria-label={`Botella de ${wine.fullName}, macerado con chips de cerezos de Los Antiguos`}
          className={`${className} drop-shadow-[0_24px_34px_rgba(26,23,21,0.24)]`}
        >
          <defs>
            {/* Vidrio bordelés oscuro (Reserva y Singular) o cristal verdoso (Grafión) */}
            {isGrafion ? (
              <linearGradient
                id={glassBodyId}
                x1="58"
                y1="0"
                x2="262"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#9DA88F" stopOpacity="0.88" />
                <stop offset="10%" stopColor="#E1E6D3" stopOpacity="0.72" />
                <stop offset="28%" stopColor="#F4F2E1" stopOpacity="0.45" />
                <stop offset="72%" stopColor="#E5DFC0" stopOpacity="0.48" />
                <stop offset="90%" stopColor="#D7DFC6" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#8E9B7F" stopOpacity="0.9" />
              </linearGradient>
            ) : (
              <linearGradient
                id={glassBodyId}
                x1="56"
                y1="0"
                x2="264"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0D0C0B" />
                <stop offset="10%" stopColor="#1D1A17" />
                <stop offset="22%" stopColor="#352E29" />
                <stop offset="34%" stopColor="#1A1715" />
                <stop offset="68%" stopColor="#12100F" />
                <stop offset="86%" stopColor="#26211E" />
                <stop offset="95%" stopColor="#171412" />
                <stop offset="100%" stopColor="#0B0A09" />
              </linearGradient>
            )}

            {/* Vino dorado pálido dentro del vidrio cristalino de Grafión */}
            <linearGradient
              id={wineLiquidId}
              x1="62"
              y1="150"
              x2="258"
              y2="890"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F0DC96" />
              <stop offset="18%" stopColor="#DFBE62" />
              <stop offset="48%" stopColor="#CFA742" />
              <stop offset="78%" stopColor="#BA8F2C" />
              <stop offset="100%" stopColor="#8C6718" />
            </linearGradient>

            {/* Reflejo softbox vertical izquierdo */}
            <linearGradient
              id={softboxLeftId}
              x1="82"
              y1="0"
              x2="118"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop
                offset="40%"
                stopColor="#FFFFFF"
                stopOpacity={isGrafion ? "0.52" : "0.22"}
              />
              <stop
                offset="65%"
                stopColor="#FFFFFF"
                stopOpacity={isGrafion ? "0.18" : "0.08"}
              />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Filete especular de contorno derecho */}
            <linearGradient
              id={rimRightId}
              x1="248"
              y1="0"
              x2="262"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F3EFE6" stopOpacity="0" />
              <stop
                offset="55%"
                stopColor="#FFFFFF"
                stopOpacity={isGrafion ? "0.5" : "0.24"}
              />
              <stop offset="100%" stopColor="#F3EFE6" stopOpacity="0.08" />
            </linearGradient>

            {/* Cápsula / Lacre por variante */}
            {variant === "reserva" && (
              <linearGradient
                id={capsuleId}
                x1="122"
                y1="22"
                x2="198"
                y2="178"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#862434" />
                <stop offset="35%" stopColor="#6E1D2A" />
                <stop offset="75%" stopColor="#4B111B" />
                <stop offset="100%" stopColor="#330A11" />
              </linearGradient>
            )}
            {variant === "singular" && (
              <linearGradient
                id={capsuleId}
                x1="126"
                y1="20"
                x2="194"
                y2="132"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C4253B" />
                <stop offset="36%" stopColor="#A61C2E" />
                <stop offset="78%" stopColor="#72101D" />
                <stop offset="100%" stopColor="#4A0A12" />
              </linearGradient>
            )}
            {variant === "grafion" && (
              <linearGradient
                id={capsuleId}
                x1="126"
                y1="20"
                x2="194"
                y2="132"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#2E2A27" />
                <stop offset="36%" stopColor="#1D1A18" />
                <stop offset="78%" stopColor="#12100F" />
                <stop offset="100%" stopColor="#0A0908" />
              </linearGradient>
            )}

            {/* Papel de la etiqueta con curvatura cilíndrica */}
            {isSingular ? (
              <linearGradient
                id={labelPaperId}
                x1="68"
                y1="0"
                x2="252"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#E4E0DA" />
                <stop offset="14%" stopColor="#FAF9F7" />
                <stop offset="48%" stopColor="#FFFFFF" />
                <stop offset="84%" stopColor="#F5F3EE" />
                <stop offset="100%" stopColor="#D7D2CB" />
              </linearGradient>
            ) : isGrafion ? (
              <linearGradient
                id={labelPaperId}
                x1="68"
                y1="0"
                x2="252"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#E3DEC8" />
                <stop offset="14%" stopColor="#F9F6EC" />
                <stop offset="48%" stopColor="#FDFBF4" />
                <stop offset="84%" stopColor="#F3EEE0" />
                <stop offset="100%" stopColor="#D6CEB8" />
              </linearGradient>
            ) : (
              <linearGradient
                id={labelPaperId}
                x1="68"
                y1="0"
                x2="252"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#DDD5C5" />
                <stop offset="14%" stopColor="#F4EFE4" />
                <stop offset="48%" stopColor="#FAF6EE" />
                <stop offset="84%" stopColor="#EFE9DC" />
                <stop offset="100%" stopColor="#CFC6B5" />
              </linearGradient>
            )}

            {/* Acentos de esquina diagonal por variante */}
            {variant === "reserva" && (
              <linearGradient
                id={cornerAccentId}
                x1="68"
                y1="0"
                x2="252"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#141210" />
                <stop offset="40%" stopColor="#26221F" />
                <stop offset="100%" stopColor="#131110" />
              </linearGradient>
            )}
            {variant === "singular" && (
              <linearGradient
                id={cornerAccentId}
                x1="68"
                y1="354"
                x2="252"
                y2="747"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C4253B" />
                <stop offset="50%" stopColor="#A61C2E" />
                <stop offset="100%" stopColor="#821422" />
              </linearGradient>
            )}
            {variant === "grafion" && (
              <linearGradient
                id={cornerAccentId}
                x1="68"
                y1="354"
                x2="252"
                y2="747"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#D7B15A" />
                <stop offset="48%" stopColor="#B88E34" />
                <stop offset="100%" stopColor="#8F6A1B" />
              </linearGradient>
            )}

            {/* Trama fina horizontal para cereza abstracta dorada de Grafión */}
            <pattern
              id={hatchGoldId}
              width="6"
              height="4.5"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="2"
                x2="6"
                y2="2"
                stroke="#B3892D"
                strokeWidth="1.35"
              />
            </pattern>

            {/* Sombra interna en la base de la botella */}
            <linearGradient
              id={baseDepthId}
              x1="0"
              y1="840"
              x2="0"
              y2="904"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0C0B0A" stopOpacity="0" />
              <stop
                offset="55%"
                stopColor={isGrafion ? "#5A4412" : "#080706"}
                stopOpacity={isGrafion ? "0.35" : "0.55"}
              />
              <stop
                offset="100%"
                stopColor={isGrafion ? "#D8E0C5" : "#2A2420"}
                stopOpacity="0.45"
              />
            </linearGradient>

            <clipPath id={labelClipId}>
              <path d={LABEL_PATH} />
            </clipPath>

            <clipPath id={bottleClipId}>
              <path d={BOTTLE_PATH} />
            </clipPath>
          </defs>

          {/* Fondo opaco crema suave detrás del cristal de Grafión para bloquear watermarks */}
          {isGrafion && <path d={BOTTLE_PATH} fill="#F4EFE0" />}

          {/* Cuerpo de vidrio */}
          <path d={BOTTLE_PATH} fill={`url(#${glassBodyId})`} />

          {/* Contenido líquido dorado visible en Grafión */}
          {isGrafion && (
            <g clipPath={`url(#${bottleClipId})`}>
              {/* Vino Sauvignon Blanco desde el cuello hacia abajo */}
              <path
                d="M126 158 C144 164, 176 164, 194 158 L194 190 C195 224, 217 250, 240 274 C252 288, 256 310, 256 344 L256 866 C256 884, 242 894, 222 894 L98 894 C78 894, 64 884, 64 866 L64 344 C64 310, 68 288, 80 274 C103 250, 125 224, 126 190 Z"
                fill={`url(#${wineLiquidId})`}
                opacity="0.92"
              />
              {/* Menisco luminoso del nivel del vino en el cuello */}
              <ellipse
                cx="160"
                cy="158"
                rx="31"
                ry="4.5"
                fill="#FFF4C9"
                opacity="0.65"
              />
              {/* Profundidad cilíndrica lateral en el líquido */}
              <rect x="60" y="250" width="18" height="645" fill="#7D5C13" opacity="0.22" />
              <rect x="242" y="250" width="18" height="645" fill="#7D5C13" opacity="0.18" />
            </g>
          )}

          {/* Reflejos de estudio sobre el vidrio */}
          <g clipPath={`url(#${bottleClipId})`}>
            <rect
              x="78"
              y="250"
              width="40"
              height="645"
              fill={`url(#${softboxLeftId})`}
              className={floating ? "jomnuk-glass-shimmer" : undefined}
            />
            <path
              d="M128 205 C118 242, 92 268, 76 300 C70 314, 72 328, 84 328 C98 296, 126 266, 136 218 Z"
              fill="#FFFFFF"
              opacity={isGrafion ? "0.42" : "0.2"}
              className={floating ? "jomnuk-glass-shimmer" : undefined}
            />
            <path
              d="M192 212 C202 246, 224 270, 242 298 C247 306, 244 316, 236 312 C220 284, 198 258, 188 220 Z"
              fill="#FFFFFF"
              opacity={isGrafion ? "0.28" : "0.11"}
            />
            <rect x="246" y="290" width="16" height="608" fill={`url(#${rimRightId})`} />
            <rect x="58" y="838" width="204" height="64" fill={`url(#${baseDepthId})`} />
            <path
              d="M78 886 C116 896, 204 896, 242 886"
              stroke={isGrafion ? "#FFFBE8" : "#F3EFE6"}
              strokeOpacity={isGrafion ? "0.45" : "0.14"}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Contorno hairline sutil */}
          <path
            d={BOTTLE_PATH}
            stroke={isGrafion ? "#7E896D" : "#F3EFE6"}
            strokeOpacity={isGrafion ? "0.35" : "0.1"}
            strokeWidth="1"
          />

          {/* Lacre diagonal (Reserva) o Cápsula limpia (Singular / Grafión) */}
          {variant === "reserva" ? (
            <g>
              <path
                d="M131 24 C131 20, 136 18, 160 18 C184 18, 189 20, 189 24 L190 43 C195 45, 195 55, 190 58 L192 146 C188 156, 181 153, 178 164 C175 174, 167 171, 164 156 C158 144, 146 135, 138 144 C133 149, 128 142, 128 132 L130 58 C125 55, 125 45, 130 43 Z"
                fill={`url(#${capsuleId})`}
              />
              <path
                d="M138 30 L138 128 C142 126, 145 124, 147 120 L147 30 Z"
                fill="#E39AA6"
                opacity="0.16"
              />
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
          ) : (
            <g>
              <path
                d="M131 24 C131 20, 136 18, 160 18 C184 18, 189 20, 189 24 L190 43 C195 45, 195 55, 190 58 L191 124 C176 127, 144 127, 129 124 L130 58 C125 55, 125 45, 130 43 Z"
                fill={`url(#${capsuleId})`}
              />
              <path
                d="M138 28 L138 121 L147 122 L147 28 Z"
                fill="#FFFFFF"
                opacity={isSingular ? "0.18" : "0.1"}
              />
              <path
                d="M131 47 C146 50, 174 50, 189 47"
                stroke="#0B0A09"
                strokeOpacity="0.45"
                strokeWidth="1.8"
              />
              <path
                d="M130 120 C145 123, 175 123, 190 120"
                stroke="#FFFFFF"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            </g>
          )}

          {/* ETIQUETA CURVA POR VARIANTE */}
          <g clipPath={`url(#${labelClipId})`}>
            <rect
              x="68"
              y="352"
              width="184"
              height="396"
              fill={`url(#${labelPaperId})`}
            />

            {/* Acentos diagonales superior izquierdo e inferior derecho */}
            <path d="M68 354 L154 354 L68 432 Z" fill={`url(#${cornerAccentId})`} />
            <path d="M252 686 L252 747 L186 747 Z" fill={`url(#${cornerAccentId})`} />

            {isGrafion ? (
              /* ETIQUETA GRAFION JOMÑUK — DULCE NATURAL SAUVIGNON BLANCO */
              <g>
                {/* Rayado diagonal dorado sutil en bordes */}
                <path
                  d="M68 432 L154 354"
                  stroke="#855D14"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />

                {/* Tallo curvo punteado dorado sobre GRAFION */}
                <path
                  d="M162 486 C164 456, 176 436, 196 426"
                  stroke="#B3892D"
                  strokeWidth="2.2"
                  strokeDasharray="3.5 3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M196 426 C201 424, 205 426, 207 429"
                  stroke="#B3892D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                {/* Cereza abstracta circular dorada con líneas horizontales */}
                <circle
                  cx="176"
                  cy="542"
                  r="33"
                  fill={`url(#${hatchGoldId})`}
                  opacity="0.72"
                />
                <circle
                  cx="176"
                  cy="542"
                  r="33"
                  stroke="#B3892D"
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                />

                {/* GRAFION (dorado serif) + JOMÑUK (negro debajo) */}
                <text
                  x="160"
                  y="526"
                  textAnchor="middle"
                  fill="#9E7420"
                  fontSize="26"
                  fontWeight="600"
                  letterSpacing="3.8"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  GRAFION
                </text>

                <text
                  x="160"
                  y="560"
                  textAnchor="middle"
                  fill="#1D1912"
                  fontSize="20"
                  fontWeight="600"
                  letterSpacing="4"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  JOMÑUK
                </text>

                <line
                  x1="126"
                  y1="578"
                  x2="194"
                  y2="578"
                  stroke="#B3892D"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />

                <text
                  x="160"
                  y="664"
                  textAnchor="middle"
                  fill="#1D1912"
                  fontSize="10.2"
                  fontWeight="600"
                  letterSpacing="2.4"
                  style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
                >
                  DULCE NATURAL
                </text>
                <text
                  x="160"
                  y="682"
                  textAnchor="middle"
                  fill="#524938"
                  fontSize="9.2"
                  fontWeight="500"
                  letterSpacing="2.1"
                  style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
                >
                  SAUVIGNON BLANCO
                </text>

                {/* Texto vertical en margen izquierdo (fiel a la etiqueta real) */}
                <text
                  x="84"
                  y="572"
                  textAnchor="middle"
                  fill="#524938"
                  fontSize="6.4"
                  fontWeight="500"
                  letterSpacing="1.6"
                  transform="rotate(-90 84 572)"
                  style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
                >
                  MACERADO CON CHIPS DE CEREZOS DE LOS ANTIGUOS
                </text>
              </g>
            ) : (
              /* ETIQUETA MALBEC RESERVA 2024 o MALBEC SINGULAR 2023 */
              <g>
                <path
                  d="M68 432 L154 354"
                  stroke={isSingular ? "#821422" : "#6E1D2A"}
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />

                {/* Silueta de cereza negra + sombra circular desplazada */}
                <g transform="translate(116, 434)">
                  {/* Sombra circular rosada-arena (Singular) o gris suave (Reserva) */}
                  <circle
                    cx="56"
                    cy="76"
                    r="23"
                    fill={isSingular ? "#EBD3CE" : "#DCD7CF"}
                    opacity="0.72"
                  />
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
                  {/* Arcos concéntricos sutiles */}
                  <path
                    d="M75 54 C81 63, 81 78, 74 88"
                    stroke="#191615"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                  <path
                    d="M81 58 C86 66, 86 77, 80 85"
                    stroke="#191615"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.42"
                  />
                </g>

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
                  stroke={isSingular ? "#A61C2E" : "#6E1D2A"}
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                />

                <text
                  x="160"
                  y="622"
                  textAnchor="middle"
                  fill={isSingular ? "#A61C2E" : "#2B2623"}
                  fontSize="11.5"
                  fontWeight="500"
                  letterSpacing="2.8"
                  style={{ fontFamily: "var(--font-dm-sans), system-ui, sans-serif" }}
                >
                  {isSingular ? "MALBEC SINGULAR" : "MALBEC RESERVA"}
                </text>

                <text
                  x="160"
                  y="646"
                  textAnchor="middle"
                  fill={isSingular ? "#A61C2E" : "#6E1D2A"}
                  fontSize="14"
                  fontWeight="600"
                  letterSpacing="3"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  {isSingular ? "2023" : "2024"}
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
            )}
          </g>
        </svg>
      </div>

      {/* Sombra física elíptica debajo de la botella */}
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
