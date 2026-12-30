import type { CSSProperties } from "react";

export function CherryMark({
  className = "w-5 h-7",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 36 48"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {/* Tallo curvo estilizado */}
      <path
        d="M17.5 22.5C17.8 14.2 21.5 7.2 27.5 3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M27.5 3.5C28.8 3 30 3.4 30.6 4.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Silueta de cereza */}
      <path
        d="M17.5 22.8C13.6 21.2 8.2 23.4 7.3 29.4C6.4 35.6 11.4 42.6 17.5 42.6C23.6 42.6 28.6 35.6 27.7 29.4C26.8 23.4 21.4 21.2 17.5 22.8Z"
        fill="currentColor"
      />
      {/* Arcos concéntricos finos inspirados en la etiqueta real de Jomñuk */}
      <path
        d="M29.4 25.5C31.4 28.6 31.3 33.4 29 36.8"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M32 27.2C33.4 29.8 33.3 33.2 31.6 35.8"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}
