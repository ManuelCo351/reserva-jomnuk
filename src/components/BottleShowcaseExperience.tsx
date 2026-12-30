"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Tree,
  Flame,
  HourglassMedium,
  SealCheck,
  ArrowUpRight,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  GRAFION_HIGHLIGHTS,
  GRAFION_STORY,
  JOMNUK_DATA,
  RED_COMPARISON_ROWS,
  RESERVA_AGING_STEPS,
  WINE_VARIANTS,
  WINE_VARIANTS_MAP,
  getWhatsAppUrl,
  type InquiryTarget,
  type WineVariant,
} from "@/data/jomnuk";
import { BottleArtwork } from "./BottleArtwork";
import { EditorialImage } from "./EditorialImage";
import { TastingNotesTabs } from "./TastingNotesTabs";
import { WineFactsStrip } from "./WineFactsStrip";
import { BoutiqueActions } from "./BoutiqueActions";
import { HeroBottleCarousel } from "./HeroBottleCarousel";
import { useWineTheme } from "./WineThemeContext";

interface BottleShowcaseExperienceProps {
  heroRevealed?: boolean;
}

const MARQUEE_ITEMS = [
  "Malbec Reserva 2024",
  "Malbec Singular 2023",
  "Grafión · Dulce Natural",
  "Chips de Cerezo Patagónico",
  "Los Antiguos · Santa Cruz",
  "46°33′S · 71°37′W",
  "Finca Cuadro Benegas",
] as const;

const AGING_ICONS = [Tree, Flame, HourglassMedium, SealCheck] as const;

const INQUIRY_LABELS: Record<InquiryTarget, string> = {
  coleccion: "Colección completa (las 3 etiquetas)",
  reserva: "Jomñuk Malbec Reserva 2024",
  singular: "Jomñuk Malbec Singular 2023",
  grafion: "Grafión Dulce Natural (Sauvignon Blanco)",
};

/**
 * Escenario cinético exclusivo de Mobile (< lg) para cada capítulo de vino:
 * Garantiza sincronización 100% entre botella y texto, cero colisión de pills
 * y movimiento real ligado al scroll local del capítulo.
 */
function MobileWineStage({ wine }: { wine: WineVariant }) {
  const localRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: localRef,
    offset: ["start end", "end start"],
  });

  const smoothLocal = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const y = useTransform(smoothLocal, [0, 0.5, 1], [28, 0, -24]);
  const scale = useTransform(smoothLocal, [0, 0.5, 1], [0.92, 1.03, 0.96]);
  const rotate = useTransform(smoothLocal, [0, 0.5, 1], [-4, 0, 3.5]);

  return (
    <div
      ref={localRef}
      className="lg:hidden relative flex flex-col items-center justify-between px-5 pt-10 pb-8"
      style={{ backgroundColor: wine.theme.canvas }}
    >
      {/* Cabecera de edición limpia (encima de la botella, nunca encima de la etiqueta) */}
      <div className="flex w-full items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em]">
        <span style={{ color: wine.theme.inkMuted }}>{wine.vintageLabel}</span>
        <span style={{ color: wine.theme.accent }}>{wine.shortLabel}</span>
      </div>

      {/* Botella animada con scroll local + levitación GPU */}
      <motion.div
        style={{ y, scale, rotate }}
        className="my-5 flex items-center justify-center"
      >
        <BottleArtwork
          variant={wine.id}
          className="h-[42dvh] min-h-[270px] max-h-[380px] w-auto"
        />
      </motion.div>

      {/* Pills debajo de la botella (cero solapamiento con el vidrio o etiqueta) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span
          style={{
            backgroundColor: wine.theme.surface,
            color: wine.theme.inkSecondary,
          }}
          className="rounded-full border border-[#1A1715]/10 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em]"
        >
          {wine.revealPills[0]}
        </span>
        <span
          style={{
            backgroundColor: wine.theme.surface,
            color: wine.theme.accent,
          }}
          className="rounded-full border border-[#1A1715]/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em]"
        >
          {wine.revealPills[1]}
        </span>
      </div>
    </div>
  );
}

export function BottleShowcaseExperience({
  heroRevealed = true,
}: BottleShowcaseExperienceProps) {
  const { setActiveVariant, setInCellar, setNavInCellar } = useWineTheme();

  const stageRef = useRef<HTMLDivElement>(null);
  const terroirRef = useRef<HTMLElement>(null);
  const reservaRef = useRef<HTMLElement>(null);
  const singularRef = useRef<HTMLElement>(null);
  const grafionRef = useRef<HTMLElement>(null);
  const boutiqueRef = useRef<HTMLElement>(null);

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroInView, setHeroInView] = useState(true);
  const [manualPauseUntil, setManualPauseUntil] = useState(0);
  const [boutiqueInquiry, setBoutiqueInquiry] =
    useState<InquiryTarget>("coleccion");

  // Puntos normalizados [0..1] medidos dinámicamente con ResizeObserver dentro del stage sticky
  const [stops, setStops] = useState({
    rStart: 0.25,
    sStart: 0.52,
    gStart: 0.76,
  });

  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      const rEl = reservaRef.current;
      const sEl = singularRef.current;
      const gEl = grafionRef.current;
      if (!stage || !rEl || !sEl || !gEl) return;

      const total = Math.max(1, stage.offsetHeight - window.innerHeight);
      const stageTop = stage.getBoundingClientRect().top;
      const lead = window.innerHeight * 0.56;
      const clamp = (v: number, min: number, max: number) =>
        Math.min(max, Math.max(min, v));

      const rStart = clamp(
        (rEl.getBoundingClientRect().top - stageTop - lead) / total,
        0.12,
        0.36
      );
      const sStart = clamp(
        (sEl.getBoundingClientRect().top - stageTop - lead) / total,
        rStart + 0.16,
        0.68
      );
      const gStart = clamp(
        (gEl.getBoundingClientRect().top - stageTop - lead) / total,
        sStart + 0.16,
        0.88
      );

      setStops((prev) =>
        Math.abs(prev.rStart - rStart) < 0.005 &&
        Math.abs(prev.sStart - sStart) < 0.005 &&
        Math.abs(prev.gStart - gStart) < 0.005
          ? prev
          : { rStart, sStart, gStart }
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Auto-rotación viva del carrusel Hero: arranca rápido (1.5s) y gira cada 2.8s
  // mientras el usuario está en el Hero; tras interacción manual pausa 7.0s y retoma.
  useEffect(() => {
    if (!heroRevealed || !heroInView) return;

    let intervalId: number | undefined;
    const now = Date.now();
    const initialWait =
      manualPauseUntil > now ? manualPauseUntil - now : 1500;

    const firstTimer = window.setTimeout(() => {
      setHeroIndex((prev) => (prev + 1) % WINE_VARIANTS.length);
      intervalId = window.setInterval(() => {
        setHeroIndex((prev) => (prev + 1) % WINE_VARIANTS.length);
      }, 2800);
    }, initialWait);

    return () => {
      window.clearTimeout(firstTimer);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [heroRevealed, heroInView, manualPauseUntil]);

  const handleManualHeroInteract = useCallback(() => {
    setManualPauseUntil(Date.now() + 7000);
  }, []);

  // Tracker determinístico de scroll para AmbientFlavorBackdrop + Navbar exacto en #boutique
  const { scrollY } = useScroll();

  const syncThemeFromScroll = useCallback(() => {
    const vh = window.innerHeight || 900;
    const triggerY = vh * 0.42;

    const bRect = boutiqueRef.current?.getBoundingClientRect();
    const gRect = grafionRef.current?.getBoundingClientRect();
    const sRect = singularRef.current?.getBoundingClientRect();
    const rRect = reservaRef.current?.getBoundingClientRect();
    const tRect = terroirRef.current?.getBoundingClientRect();

    const navDark = bRect ? bRect.top <= 68 : false;
    setNavInCellar(navDark);

    if (bRect && bRect.top <= vh * 0.28) {
      setInCellar(true);
      setActiveVariant("grafion");
      return;
    }

    setInCellar(false);

    if (gRect && gRect.top <= triggerY) {
      setActiveVariant("grafion");
    } else if (sRect && sRect.top <= triggerY) {
      setActiveVariant("singular");
    } else if (rRect && rRect.top <= triggerY) {
      setActiveVariant("reserva");
    } else if (tRect && tRect.top <= triggerY) {
      setActiveVariant("reserva");
    } else {
      setActiveVariant(WINE_VARIANTS[heroIndex].id);
    }
  }, [heroIndex, setActiveVariant, setInCellar, setNavInCellar]);

  useEffect(() => {
    syncThemeFromScroll();
  }, [syncThemeFromScroll]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const inHero = latest < 160;
    if (inHero !== heroInView) {
      setHeroInView(inHero);
    }
    syncThemeFromScroll();
  });

  // Scroll continuo dentro del escenario sticky [terroir -> reserva -> singular -> grafion]
  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(stageProgress, {
    stiffness: 100,
    damping: 24,
    mass: 0.35,
  });

  // Keyframes estrictamente monótonos para barrido continuo izquierda <-> derecha
  const rMid = stops.rStart;
  const sMid = stops.sStart;
  const gMid = stops.gStart;
  const gap = 0.042;

  const xInput = [
    0,
    Math.max(0.02, rMid - gap),
    Math.min(0.96, rMid + gap),
    Math.max(rMid + gap + 0.01, sMid - gap),
    Math.min(0.97, sMid + gap),
    Math.max(sMid + gap + 0.01, gMid - gap),
    Math.min(0.98, gMid + gap),
    1,
  ];

  const bottleX = useTransform(smooth, xInput, [
    "-28vw",
    "-28vw",
    "28vw",
    "28vw",
    "-28vw",
    "-28vw",
    "28vw",
    "28vw",
  ]);

  const bottleRotate = useTransform(smooth, xInput, [
    -4.5, -4.5, 3.5, 3.5, -3.5, -3.5, 3.5, 3.5,
  ]);

  const bottleScale = useTransform(smooth, xInput, [
    0.9, 0.9, 1.0, 1.0, 1.0, 1.0, 1.0, 0.96,
  ]);

  // Giro horizontal 3D (scaleX squeeze breve) en el punto medio de los 2 cruces de vino:
  // La botella nunca "desaparece": gira sobre sí misma en pleno vuelo y aparece la siguiente.
  const bottleSpinScaleX = useTransform(
    smooth,
    [
      0,
      Math.max(0.01, sMid - 0.032),
      sMid,
      Math.min(0.98, sMid + 0.032),
      Math.max(sMid + 0.033, gMid - 0.032),
      gMid,
      Math.min(0.99, gMid + 0.032),
      1,
    ],
    [1, 1, 0.14, 1, 1, 0.14, 1, 1]
  );

  // Opacidad nítida (0 o 1 en el mínimo del giro, cero doble-botella fantasma)
  const reservaOpacity = useTransform(smooth, [0, sMid - 0.002, sMid + 0.002, 1], [1, 1, 0, 0]);
  const singularOpacity = useTransform(
    smooth,
    [0, sMid - 0.002, sMid + 0.002, gMid - 0.002, gMid + 0.002, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const grafionOpacity = useTransform(smooth, [0, gMid - 0.002, gMid + 0.002, 1], [0, 0, 1, 1]);

  // Callouts visibles ÚNICAMENTE dentro de la meseta estable de cada vino (0 en los cruces)
  const reservaCalloutsOpacity = useTransform(
    smooth,
    [rMid + gap, rMid + gap + 0.025, sMid - gap - 0.02, sMid - gap],
    [0, 1, 1, 0]
  );
  const singularCalloutsOpacity = useTransform(
    smooth,
    [sMid + gap, sMid + gap + 0.025, gMid - gap - 0.02, gMid - gap],
    [0, 1, 1, 0]
  );
  const grafionCalloutsOpacity = useTransform(
    smooth,
    [gMid + gap, gMid + gap + 0.02, 0.985, 1],
    [0, 1, 1, 0]
  );

  const shadowScale = useTransform(smooth, [0, 0.5, 1], [0.95, 1.02, 0.96]);
  const shadowOpacity = useTransform(smooth, [0, 0.5, 1], [0.28, 0.34, 0.28]);

  // Micro-tilt decorativo con puntero fino (desktop)
  const pointerX = useMotionValue(0);
  const pointerTilt = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-2.0, 2.0]),
    { stiffness: 120, damping: 20 }
  );

  const handleStagePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    pointerX.set(normX);
  };

  const handleStagePointerLeave = () => {
    pointerX.set(0);
  };

  const activeHeroWine = WINE_VARIANTS[heroIndex];

  return (
    <div className="relative w-full">
      {/* ACTO 1 — HERO CARRUSEL ORBITAL AUTOCONTENIDO (fuera del sticky, cero colisiones al salir) */}
      <HeroBottleCarousel
        heroRevealed={heroRevealed}
        heroIndex={heroIndex}
        onSelectIndex={setHeroIndex}
        onManualInteract={handleManualHeroInteract}
      />

      {/* BANDA TIPOGRÁFICA EN LOOP CONTINUO GPU (se mueve sola todo el tiempo) */}
      <div
        aria-hidden="true"
        className="relative z-20 overflow-hidden border-y border-[#1A1715]/10 bg-white/45 backdrop-blur-[2px] py-3.5"
      >
        <div className="jomnuk-marquee-track flex w-max items-center font-mono text-[11px] uppercase tracking-[0.22em] text-[#4E4740]">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="flex shrink-0 items-center gap-8 pr-8 whitespace-nowrap"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${group}-${item}`}
                  className="inline-flex items-center gap-8"
                >
                  <span>{item}</span>
                  <span
                    style={{ backgroundColor: activeHeroWine.theme.accent }}
                    className="h-1 w-1 rounded-full opacity-75 transition-colors duration-500"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ESCENARIO SCROLLYTELLING DEDICADO: únicamente [#terroir, #reserva, #singular, #grafion] */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        className="relative w-full"
      >
        {/* CAPA STICKY DESKTOP (lg+): barrido continuo + giro 3D limpio al cambiar de vino */}
        <div className="hidden lg:flex sticky top-0 z-30 h-[100dvh] w-full items-center justify-center pointer-events-none">
          <motion.div
            style={{
              x: bottleX,
              rotate: bottleRotate,
              scale: bottleScale,
            }}
            className="relative flex items-center justify-center"
          >
            <motion.div
              style={{ rotate: pointerTilt, scaleX: bottleSpinScaleX }}
              className="relative flex items-center justify-center"
            >
              {/* Reserva 2024 (base del rig) */}
              <motion.div style={{ opacity: reservaOpacity }}>
                <BottleArtwork
                  variant="reserva"
                  className="h-[70dvh] max-h-[650px] w-auto"
                  shadowScale={shadowScale}
                  shadowOpacity={shadowOpacity}
                />
              </motion.div>

              {/* Singular 2023 (superpuesta con cambio instantáneo en el mínimo del giro) */}
              <motion.div
                style={{ opacity: singularOpacity }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <BottleArtwork
                  variant="singular"
                  className="h-[70dvh] max-h-[650px] w-auto"
                  shadowScale={shadowScale}
                  shadowOpacity={shadowOpacity}
                />
              </motion.div>

              {/* Grafión Dulce Natural */}
              <motion.div
                style={{ opacity: grafionOpacity }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <BottleArtwork
                  variant="grafion"
                  className="h-[70dvh] max-h-[650px] w-auto"
                  shadowScale={shadowScale}
                  shadowOpacity={shadowOpacity}
                />
              </motion.div>
            </motion.div>

            {/* Callouts Reserva (solo meseta Reserva, lado izquierdo de la botella) */}
            <motion.div
              style={{ opacity: reservaCalloutsOpacity }}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
            >
              {WINE_VARIANTS_MAP.reserva.anatomyCallouts.map((callout) => (
                <div
                  key={callout.id}
                  className={`absolute ${
                    callout.position === "top"
                      ? "top-[10%]"
                      : callout.position === "middle"
                      ? "top-[50%]"
                      : "bottom-[18%]"
                  } right-[76%] flex w-44 items-center justify-end gap-2.5 text-right`}
                >
                  <span className="rounded-sm border border-[#1A1715]/10 bg-[#F3EFE6]/92 px-2.5 py-1 text-[10px] leading-tight uppercase tracking-[0.12em] text-[#4E4740]">
                    {callout.title}
                  </span>
                  <span className="h-[1px] w-5 shrink-0 bg-[#6E1D2A]/60" />
                </div>
              ))}
            </motion.div>

            {/* Callouts Singular (solo meseta Singular, lado derecho de la botella) */}
            <motion.div
              style={{ opacity: singularCalloutsOpacity }}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
            >
              {WINE_VARIANTS_MAP.singular.anatomyCallouts.map((callout) => (
                <div
                  key={callout.id}
                  className={`absolute ${
                    callout.position === "top"
                      ? "top-[10%]"
                      : callout.position === "middle"
                      ? "top-[50%]"
                      : "bottom-[18%]"
                  } left-[76%] flex w-44 flex-row-reverse items-center justify-end gap-2.5 text-left`}
                >
                  <span className="rounded-sm border border-[#1A1715]/10 bg-[#F6ECE9]/92 px-2.5 py-1 text-[10px] leading-tight uppercase tracking-[0.12em] text-[#544346]">
                    {callout.title}
                  </span>
                  <span className="h-[1px] w-5 shrink-0 bg-[#A61C2E]/60" />
                </div>
              ))}
            </motion.div>

            {/* Callouts Grafión (solo meseta Grafión, lado izquierdo de la botella) */}
            <motion.div
              style={{ opacity: grafionCalloutsOpacity }}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
            >
              {WINE_VARIANTS_MAP.grafion.anatomyCallouts.map((callout) => (
                <div
                  key={callout.id}
                  className={`absolute ${
                    callout.position === "top"
                      ? "top-[10%]"
                      : callout.position === "middle"
                      ? "top-[50%]"
                      : "bottom-[18%]"
                  } right-[76%] flex w-44 items-center justify-end gap-2.5 text-right`}
                >
                  <span className="rounded-sm border border-[#1A1715]/10 bg-[#F7F3E3]/92 px-2.5 py-1 text-[10px] leading-tight uppercase tracking-[0.12em] text-[#524938]">
                    {callout.title}
                  </span>
                  <span className="h-[1px] w-5 shrink-0 bg-[#855D14]/60" />
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* FLUJO DE LAS 4 SECCIONES DEL STAGE */}
        <div className="relative lg:-mt-[100dvh]">
          {/* ACTO 2 — EL TERROIR */}
          <section
            id="terroir"
            ref={terroirRef}
            data-section-id="terroir"
            className="relative z-20 bg-[#F3EFE6] lg:bg-transparent px-5 sm:px-8 lg:px-12 py-16 lg:py-36"
          >
            <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

              <div className="lg:col-span-7 space-y-9">
                <div className="space-y-4">
                  <motion.h2
                    initial={{ opacity: 0.25, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                    className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.06] tracking-[-0.025em] text-[#1A1715] text-balance"
                  >
                    Madera de cerezo antigüense en el corazón de tres expresiones.
                  </motion.h2>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.05, margin: "0px 0px 80px 0px" }}
                    transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
                    className="h-[1.5px] w-12 origin-left bg-[#6E1D2A]"
                  />
                </div>

                <div className="space-y-4 text-base sm:text-[1.0625rem] leading-relaxed text-[#4E4740] max-w-[64ch]">
                  <p>
                    En <strong className="font-medium text-[#1A1715]">Los Antiguos</strong>,
                    a orillas del Lago Buenos Aires, la familia de{" "}
                    <strong className="font-medium text-[#1A1715]">
                      {JOMNUK_DATA.creators}
                    </strong>{" "}
                    trabaja chacras de cereza desde los años noventa. De esa
                    herencia frutícola nació la búsqueda de vinos propios que
                    llevaran la identidad real de la localidad más allá de los
                    dulces y licores tradicionales.
                  </p>
                  <p>
                    Cada temporada, el ramerío de la poda y los troncos de
                    cerezos de la chacra familiar viajan hasta{" "}
                    <strong className="font-medium text-[#1A1715]">
                      Finca Cuadro Benegas
                    </strong>{" "}
                    en San Rafael, Mendoza. Allí dan carácter a tres partidas
                    distintas:{" "}
                    <strong className="font-medium text-[#1A1715]">
                      Malbec Reserva 2024
                    </strong>
                    ,{" "}
                    <strong className="font-medium text-[#1A1715]">
                      Malbec Singular 2023
                    </strong>{" "}
                    y{" "}
                    <strong className="font-medium text-[#1A1715]">
                      Grafión Dulce Natural
                    </strong>
                    .
                  </p>
                </div>

                <EditorialImage
                  src="/images/terroir-los-antiguos.jpg"
                  alt="Paisaje del Lago Buenos Aires en Santa Cruz, Patagonia argentina, entorno del valle de Los Antiguos"
                  caption="Lago Buenos Aires, Santa Cruz — el microclima patagónico donde crecen los cerezos de la familia Jomñuk."
                  aspectClass="aspect-[16/10]"
                  priority
                />

                <dl className="divide-y divide-[#1A1715]/12 border-t border-b border-[#1A1715]/12">
                  {JOMNUK_DATA.provenanceLedger.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3.5"
                    >
                      <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#685F56] pt-0.5">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 text-sm sm:text-base font-medium text-[#1A1715] tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* ACTOS 3A, 3B, 3C — LA TRILOGÍA CON CONTENIDO BESPOKE POR VINO */}
          {WINE_VARIANTS.map((wine, index) => {
            const isLeftContent = index % 2 === 0;
            const sectionRef =
              wine.id === "reserva"
                ? reservaRef
                : wine.id === "singular"
                ? singularRef
                : grafionRef;

            return (
              <section
                key={wine.id}
                id={wine.sectionId}
                ref={sectionRef}
                data-section-id={wine.sectionId}
                className="relative z-20 lg:py-36"
              >
                {/* Escenario móvil cinético propio de esta variante (< lg) */}
                <MobileWineStage wine={wine} />

                {/* Lámina editorial (sólida redondeada en mobile, transparente en desktop) */}
                <div
                  style={{ backgroundColor: wine.theme.surface }}
                  className="rounded-t-[28px] lg:rounded-none lg:!bg-transparent border-t border-[#1A1715]/10 lg:border-t-0 shadow-[0_-14px_36px_rgba(26,23,21,0.06)] lg:shadow-none px-5 sm:px-8 lg:px-12 py-14 lg:py-8"
                >
                  <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {!isLeftContent && (
                      <div
                        className="hidden lg:block lg:col-span-5"
                        aria-hidden="true"
                      />
                    )}

                    <div className="lg:col-span-7 space-y-8">
                      <div className="space-y-4">
                        <motion.h2
                          initial={{ opacity: 0.25, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{
                            duration: 0.45,
                            ease: [0.23, 1, 0.32, 1],
                          }}
                          style={{ color: wine.theme.inkPrimary }}
                          className="font-serif text-3xl sm:text-5xl lg:text-[3.3rem] font-normal leading-[1.06] tracking-[-0.025em] text-balance"
                        >
                          {wine.sectionHeading}
                        </motion.h2>
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{
                            once: true,
                            amount: 0.05,
                            margin: "0px 0px 80px 0px",
                          }}
                          transition={{
                            duration: 0.55,
                            ease: [0.23, 1, 0.32, 1],
                          }}
                          style={{ backgroundColor: wine.theme.accent }}
                          className="h-[1.5px] w-12 origin-left"
                        />
                      </div>

                      <p
                        style={{ color: wine.theme.inkSecondary }}
                        className="text-base sm:text-[1.0625rem] leading-relaxed max-w-[62ch]"
                      >
                        {wine.sectionLead}
                      </p>

                      {/* Cinta de rasgos verificados */}
                      <div className="flex flex-wrap gap-2">
                        {wine.verifiedTags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              borderColor: `${wine.theme.accent}35`,
                              color: wine.theme.inkPrimary,
                              backgroundColor: `${wine.theme.canvas}B8`,
                            }}
                            className="rounded-full border px-3 py-1 text-xs font-medium tracking-wide"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* MÓDULO ÚNICO DE RESERVA 2024: Línea de tiempo de crianza en 4 pasos */}
                      {wine.id === "reserva" && (
                        <div className="space-y-4">
                          {wine.highlightQuote && (
                            <blockquote
                              style={{ borderColor: wine.theme.accent }}
                              className="border-l pl-5 max-w-[58ch]"
                            >
                              <p
                                style={{ color: wine.theme.inkPrimary }}
                                className="font-serif text-xl sm:text-2xl italic leading-snug"
                              >
                                &ldquo;{wine.highlightQuote.text}&rdquo;
                              </p>
                              <footer
                                style={{ color: wine.theme.inkMuted }}
                                className="mt-2 text-xs uppercase tracking-[0.14em]"
                              >
                                {wine.highlightQuote.source}
                              </footer>
                            </blockquote>
                          )}

                          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            {RESERVA_AGING_STEPS.map((item, sIdx) => {
                              const Icon = AGING_ICONS[sIdx];
                              return (
                                <li
                                  key={item.step}
                                  className="border-t border-[#1A1715]/14 pt-3.5"
                                >
                                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#6E1D2A]">
                                    <Icon
                                      size={15}
                                      weight="light"
                                      aria-hidden="true"
                                    />
                                    <span>{item.step}</span>
                                  </div>
                                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E4740]">
                                    {item.detail}
                                  </p>
                                </li>
                              );
                            })}
                          </ol>
                        </div>
                      )}

                      {/* MÓDULO ÚNICO DE SINGULAR 2023: Cita oficial + Comparativa Reserva vs Singular */}
                      {wine.id === "singular" && (
                        <div className="space-y-6">
                          {wine.highlightQuote && (
                            <blockquote
                              style={{ borderColor: wine.theme.accent }}
                              className="border-l pl-5 max-w-[58ch]"
                            >
                              <p
                                style={{ color: wine.theme.inkPrimary }}
                                className="font-serif text-xl sm:text-2xl italic leading-snug"
                              >
                                &ldquo;{wine.highlightQuote.text}&rdquo;
                              </p>
                              <footer
                                style={{ color: wine.theme.inkMuted }}
                                className="mt-2 text-xs uppercase tracking-[0.14em]"
                              >
                                {wine.highlightQuote.source}
                              </footer>
                            </blockquote>
                          )}

                          <div className="border-t border-[#1A1715]/14 pt-5">
                            <p className="font-serif text-xl text-[#1C1516]">
                              Singular 2023 frente a Reserva 2024
                            </p>
                            <div className="mt-3 divide-y divide-[#1A1715]/12 border-y border-[#1A1715]/12 text-sm">
                              {RED_COMPARISON_ROWS.map((row) => (
                                <div
                                  key={row.axis}
                                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 py-3"
                                >
                                  <span className="sm:col-span-3 text-xs uppercase tracking-[0.12em] text-[#6E5A5E]">
                                    {row.axis}
                                  </span>
                                  <span className="sm:col-span-5 font-medium text-[#A61C2E]">
                                    Singular: {row.singular}
                                  </span>
                                  <span className="sm:col-span-4 text-[#544346]">
                                    Reserva: {row.reserva}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* MÓDULO ÚNICO DE GRAFIÓN: Historia del nombre + Tres momentos de descorche */}
                      {wine.id === "grafion" && (
                        <div className="space-y-6">
                          <div
                            style={{ borderColor: wine.theme.accent }}
                            className="border-l pl-5 space-y-2 max-w-[60ch]"
                          >
                            <p
                              style={{ color: wine.theme.inkPrimary }}
                              className="font-serif text-2xl font-normal"
                            >
                              {GRAFION_STORY.title}
                            </p>
                            <p
                              style={{ color: wine.theme.inkSecondary }}
                              className="text-sm sm:text-base leading-relaxed"
                            >
                              {GRAFION_STORY.body}
                            </p>
                          </div>

                          <div className="border-t border-[#1A1715]/14 pt-5">
                            <p className="font-serif text-xl text-[#1D1912]">
                              Qué lo distingue en la colección
                            </p>
                            <ul className="mt-3 divide-y divide-[#1A1715]/12 border-y border-[#1A1715]/12">
                              {GRAFION_HIGHLIGHTS.map((item) => (
                                <li
                                  key={item.title}
                                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3.5"
                                >
                                  <span className="sm:col-span-4 text-xs font-medium uppercase tracking-[0.12em] text-[#855D14] pt-0.5">
                                    {item.title}
                                  </span>
                                  <span className="sm:col-span-8 text-sm text-[#524938] leading-relaxed">
                                    {item.detail}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* Ficha de identidad 100% verificada */}
                      <WineFactsStrip variant={wine.id} />

                      {/* Ficha interactiva (siempre en 1 sola fila en mobile) */}
                      <TastingNotesTabs variant={wine.id} />

                      {/* CTA contextual directo a WhatsApp por esta variante */}
                      <div className="pt-1">
                        <a
                          href={getWhatsAppUrl(wine.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            borderColor: `${wine.theme.accent}45`,
                            color: wine.theme.accent,
                          }}
                          className="hover-lift inline-flex items-center gap-2 min-h-[44px] rounded-full border bg-white/55 px-5 py-2 text-xs sm:text-sm font-medium tracking-wide active:scale-[0.97] transition-colors"
                        >
                          <WhatsappLogo
                            size={16}
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span>Consultar {wine.shortLabel} en La Boutique</span>
                          <ArrowUpRight
                            size={14}
                            weight="regular"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      {/* Fotografía de oficio en Reserva */}
                      {wine.id === "reserva" && (
                        <EditorialImage
                          src="/images/craft-cherry-wood.jpg"
                          alt="Chips de madera de cerezo tostados, rama podada y copa de Malbec tinto profundo sobre pizarra y duela de roble"
                          caption="Chips de cerezo patagónico y barrica de roble: el equilibrio entre fruta oscura, especia sutil y guarda."
                          aspectClass="aspect-[4/3]"
                        />
                      )}
                    </div>

                    {isLeftContent && (
                      <div
                        className="hidden lg:block lg:col-span-5"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* ACTO 4 — LA BOUTIQUE DEL VINO (fuera del sticky: cero fantasma detrás de las 3 botellas) */}
      <section
        id="boutique"
        ref={boutiqueRef}
        data-section-id="boutique"
        className="relative z-20 min-h-[100dvh] bg-[#191615] text-[#F3EFE6] px-5 sm:px-8 lg:px-12 pt-14 lg:pt-28 pb-[max(4.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Retrato interactivo de las 3 botellas Jomñuk */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative flex items-end justify-center w-full max-w-[420px] pt-2 pb-2">
              <button
                type="button"
                onClick={() => setBoutiqueInquiry("singular")}
                aria-label="Seleccionar Malbec Singular 2023 para consultar"
                className={`relative -mr-7 sm:-mr-9 cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 ${
                  boutiqueInquiry === "singular"
                    ? "-translate-y-4 scale-[0.95] z-20 opacity-100"
                    : "scale-[0.82] opacity-70 hover:opacity-95 z-10"
                }`}
              >
                <BottleArtwork
                  variant="singular"
                  floating={false}
                  showHalo={boutiqueInquiry === "singular"}
                  showFloorShadow={false}
                  className="h-[34dvh] sm:h-[42dvh] max-h-[380px] w-auto"
                />
              </button>

              <button
                type="button"
                onClick={() => setBoutiqueInquiry("reserva")}
                aria-label="Seleccionar Malbec Reserva 2024 para consultar"
                className={`relative cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 ${
                  boutiqueInquiry === "reserva" ||
                  boutiqueInquiry === "coleccion"
                    ? "-translate-y-3 scale-100 z-20 opacity-100"
                    : "scale-[0.88] opacity-70 hover:opacity-95 z-10"
                }`}
              >
                <BottleArtwork
                  variant="reserva"
                  floating={false}
                  showHalo={
                    boutiqueInquiry === "reserva" ||
                    boutiqueInquiry === "coleccion"
                  }
                  showFloorShadow={false}
                  className="h-[38dvh] sm:h-[48dvh] max-h-[430px] w-auto"
                />
              </button>

              <button
                type="button"
                onClick={() => setBoutiqueInquiry("grafion")}
                aria-label="Seleccionar Grafión Dulce Natural para consultar"
                className={`relative -ml-7 sm:-ml-9 cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 ${
                  boutiqueInquiry === "grafion"
                    ? "-translate-y-4 scale-[0.95] z-20 opacity-100"
                    : "scale-[0.82] opacity-70 hover:opacity-95 z-10"
                }`}
              >
                <BottleArtwork
                  variant="grafion"
                  floating={false}
                  showHalo={boutiqueInquiry === "grafion"}
                  showFloorShadow={false}
                  className="h-[34dvh] sm:h-[42dvh] max-h-[380px] w-auto"
                />
              </button>
            </div>

            <div className="mt-4 rounded-full border border-[#F3EFE6]/14 bg-[#F3EFE6]/6 px-4 py-1.5 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3EFE6]">
                {INQUIRY_LABELS[boutiqueInquiry]}
              </p>
            </div>
          </div>

          {/* Información verificada de La Boutique del Vino */}
          <div className="lg:col-span-7 space-y-9">
            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: "0px 0px 80px 0px" }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.06] tracking-[-0.025em] text-[#F3EFE6] text-balance"
              >
                Encontrá la colección en {JOMNUK_DATA.boutique.name}.
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.05, margin: "0px 0px 80px 0px" }}
                transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
                className="h-[1.5px] w-12 origin-left bg-[#C25866]"
              />
            </div>

            <blockquote className="border-l border-[#C25866] pl-5 sm:pl-6 max-w-[58ch]">
              <p className="font-serif text-xl sm:text-2xl italic leading-snug text-[#F3EFE6]/92">
                &ldquo;{JOMNUK_DATA.quote.text}&rdquo;
              </p>
              <footer className="mt-3 text-xs uppercase tracking-[0.14em] text-[#C8BFB2]">
                {JOMNUK_DATA.quote.author} · {JOMNUK_DATA.quote.source}
              </footer>
            </blockquote>

            <dl className="divide-y divide-[#F3EFE6]/12 border-t border-b border-[#F3EFE6]/12">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4">
                <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#C8BFB2] pt-0.5">
                  Dirección
                </dt>
                <dd className="sm:col-span-8 text-base text-[#F3EFE6]">
                  {JOMNUK_DATA.boutique.address}
                </dd>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4">
                <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#C8BFB2] pt-0.5">
                  Horarios
                </dt>
                <dd className="sm:col-span-8 space-y-1.5 text-base text-[#F3EFE6] tabular-nums">
                  {JOMNUK_DATA.boutique.hours.map((slot) => (
                    <div
                      key={slot.days}
                      className="flex flex-wrap items-baseline justify-between gap-x-4"
                    >
                      <span className="text-[#C8BFB2] text-sm">
                        {slot.days}
                      </span>
                      <span className="font-mono text-sm text-[#F3EFE6]">
                        {slot.time}
                      </span>
                    </div>
                  ))}
                </dd>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4">
                <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#C8BFB2] pt-0.5">
                  Contacto directo
                </dt>
                <dd className="sm:col-span-8 font-mono text-sm text-[#F3EFE6] tabular-nums">
                  {JOMNUK_DATA.boutique.whatsappDisplay} ·{" "}
                  {JOMNUK_DATA.boutique.instagramHandle}
                </dd>
              </div>
            </dl>

            <BoutiqueActions
              selectedInquiry={boutiqueInquiry}
              onSelectInquiry={setBoutiqueInquiry}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
