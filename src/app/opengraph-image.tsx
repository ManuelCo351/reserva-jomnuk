import { ImageResponse } from "next/og";

export const alt =
  "Vinos Jomñuk — Malbec Reserva 2024, Malbec Singular 2023 y Grafión Dulce Natural de Los Antiguos, Patagonia";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F3EFE6",
          color: "#1A1715",
          padding: "64px 76px",
          borderTop: "8px solid #6E1D2A",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#685F56",
            fontFamily: "sans-serif",
          }}
        >
          <span>46°33′S · 71°37′W</span>
          <span>Los Antiguos · Santa Cruz</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: 108,
              fontWeight: 600,
              letterSpacing: "0.14em",
              lineHeight: 1,
              color: "#1A1715",
            }}
          >
            JOMÑUK
          </div>
          <div
            style={{
              width: 96,
              height: 3,
              backgroundColor: "#6E1D2A",
            }}
          />
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.35,
              color: "#4E4740",
              maxWidth: "920px",
            }}
          >
            Vinos artesanales macerados con chips de cerezos de Los Antiguos
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(26,23,21,0.16)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#4E4740",
            fontFamily: "sans-serif",
          }}
        >
          <span>Malbec Reserva 2024 · Malbec Singular 2023 · Grafión Dulce Natural</span>
          <span style={{ color: "#6E1D2A", fontWeight: 600 }}>
            La Boutique del Vino
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
