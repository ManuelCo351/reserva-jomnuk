"use client";

import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown } from "@phosphor-icons/react";
import { JOMNUK_DATA } from "@/data/jomnuk";
import { BottleArtwork } from "./BottleArtwork";
import { EditorialImage } from "./EditorialImage";
import { TastingNotesTabs } from "./TastingNotesTabs";
import { BoutiqueActions } from "./BoutiqueActions";

interface BottleShowcaseExperienceProps {
  heroRevealed?: boolean;
}

const MARQUEE_ITEMS = [
  "Malbec Reserva 2024",
  "Chips de Cerezo Patagónico",
  "Los Antiguos · Santa Cruz",
  "46°33′S · 71°37′W",
  "Finca Cuadro Benegas",
  "Partida Chica de Autor",
] as const;

export function BottleShowcaseExperience({
  heroRevealed = true,
}: BottleShowcaseExperienceProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const mobileWindow2Ref = useRef<HTMLDivElement>(null);

  // Progreso maestro de los 4 actos
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Física de vidrio con peso real: inercia suave sin rebotes artificiales
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  // Coreografía Desktop (lg+): 100% GPU (transform y opacity) en carril lateral libre
  const bottleX = useTransform(
    smooth,
    [0, 0.03, 0.14, 0.44, 0.54, 0.74, 0.84, 1],
    ["0vw", "0vw", "-27vw", "-27vw", "27vw", "27vw", "-25vw", "-25vw"]
  );
  const bottleY = useTransform(
    smooth,
    [0, 0.16, 0.32, 0.62, 0.86, 1],
    ["0vh", "2vh", "-1vh", "1vh", "4vh", "6.5vh"]
  );
  const bottleScale = useTransform(
    smooth,
    [0, 0.04, 0.15, 0.44, 0.56, 0.74, 0.85, 1],
    [1.0, 0.98, 0.9, 0.92, 1.03, 1.02, 0.91, 0.88]
  );
  const bottleRotate = useTransform(
    smooth,
    [0, 0.03, 0.14, 0.44, 0.54, 0.74, 0.84, 1],
    [0, -1, -5.5, -5, 4.2, 3.8, 0, 0]
  );

  // Coreografía Mobile/Tablet (< lg): botella siempre nítida (opacity 1),
  // centrada y viva en el Hero y en las 2 Ventanas de Revelación entre láminas sólidas
  const mobileBottleY = useTransform(
    smooth,
    [0, 0.16, 0.45, 0.56, 0.8, 1],
    ["-5vh", "-2vh", "2vh", "3vh", "-1vh", "0vh"]
  );
  const mobileBottleScale = useTransform(
    smooth,
    [0, 0.14, 0.44, 0.55, 0.78, 0.88, 1],
    [0.9, 0.88, 1.12, 1.18, 0.96, 0.94, 0.92]
  );
  const mobileBottleRotate = useTransform(
    smooth,
    [0, 0.14, 0.36, 0.52, 0.72, 0.86, 1],
    [0, -3, -7, 6, -3, 0, 0]
  );
  const { scrollYProgress: mobileWindow2Progress } = useScroll({
    target: mobileWindow2Ref,
    offset: ["start end", "start center"],
  });
  const mobileCellarOpacity = useTransform(
    mobileWindow2Progress,
    [0, 0.7],
    [0, 1]
  );

  // Sombra física del suelo reactiva al desplazamiento
  const shadowScale = useTransform(
    smooth,
    [0, 0.32, 0.64, 0.88, 1],
    [1, 0.84, 0.92, 1.06, 1.06]
  );
  const shadowOpacity = useTransform(
    smooth,
    [0, 0.32, 0.64, 0.88, 1],
    [0.3, 0.18, 0.22, 0.44, 0.44]
  );

  // Parallax sutil del wordmark monumental detrás de la botella
  const wordmarkY = useTransform(smooth, [0, 0.24], ["0%", "-18%"]);
  const wordmarkOpacity = useTransform(smooth, [0, 0.22], [1, 0.18]);

  // Banda tipográfica cinética vinculada directamente al scroll
  const marqueeX = useTransform(smooth, [0, 1], ["0%", "-26%"]);

  // Callouts de anatomía visibles solo durante el Acto 3 en desktop
  const calloutsOpacity = useTransform(
    smooth,
    [0.51, 0.56, 0.72, 0.77],
    [0, 1, 1, 0]
  );

  // Micro-tilt decorativo con puntero fino (desktop, sin React state)
  const pointerX = useMotionValue(0);
  const pointerTilt = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-2.2, 2.2]),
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

  return (
    <div
      ref={stageRef}
      onPointerMove={handleStagePointerMove}
      onPointerLeave={handleStagePointerLeave}
      className="relative w-full"
    >
      {/* CAPA STICKY DESKTOP (lg+): z-30 para flotar siempre sobre los fondos en su carril libre */}
      <div className="hidden lg:flex sticky top-0 z-30 h-[100dvh] w-full items-center justify-center pointer-events-none">
        <motion.div
          style={{
            x: bottleX,
            y: bottleY,
            scale: bottleScale,
            rotate: bottleRotate,
          }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            initial={{ y: 42, scale: 0.92, opacity: 0 }}
            animate={
              heroRevealed
                ? { y: 0, scale: 1, opacity: 1 }
                : { y: 42, scale: 0.92, opacity: 0 }
            }
            transition={{
              duration: 1.05,
              delay: 0.24,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <motion.div style={{ rotate: pointerTilt }}>
              <BottleArtwork
                className="h-[72dvh] max-h-[670px] w-auto"
                shadowScale={shadowScale}
                shadowOpacity={shadowOpacity}
              />
            </motion.div>
          </motion.div>

          {/* Callouts de anatomía sincronizados con el Acto 3 */}
          <motion.div
            style={{ opacity: calloutsOpacity }}
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
          >
            <div className="absolute top-[9%] right-[76%] flex items-center gap-3 w-52 justify-end text-right">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#4E4740] bg-[#F3EFE6]/90 px-2.5 py-1 rounded-sm border border-[#1A1715]/10">
                Lacre borgoña artesanal
              </span>
              <span className="h-[1px] w-7 bg-[#6E1D2A]/60 shrink-0" />
            </div>

            <div className="absolute top-[52%] right-[82%] flex items-center gap-3 w-56 justify-end text-right">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#4E4740] bg-[#F3EFE6]/90 px-2.5 py-1 rounded-sm border border-[#1A1715]/10">
                Etiqueta Reserva 2024
              </span>
              <span className="h-[1px] w-7 bg-[#6E1D2A]/60 shrink-0" />
            </div>

            <div className="absolute bottom-[18%] right-[78%] flex items-center gap-3 w-56 justify-end text-right">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#4E4740] bg-[#F3EFE6]/90 px-2.5 py-1 rounded-sm border border-[#1A1715]/10">
                Madera de cerezo patagónico
              </span>
              <span className="h-[1px] w-7 bg-[#6E1D2A]/60 shrink-0" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* CAPA STICKY MOBILE/TABLET (< lg): Botella siempre nítida (z-10) detrás de las láminas sólidas (z-20)
          y protagonista en el Hero + 2 Ventanas de Revelación abiertas */}
      <div className="flex lg:hidden sticky top-0 z-10 h-[100dvh] w-full items-center justify-center pointer-events-none overflow-hidden">
        {/* Telón de cava oscura que aparece antes de la Ventana 2 */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: mobileCellarOpacity }}
          className="absolute inset-0 bg-[#191615]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(110,29,42,0.24)_0%,rgba(25,22,21,0)_64%)]" />
        </motion.div>

        <motion.div
          style={{
            y: mobileBottleY,
            scale: mobileBottleScale,
            rotate: mobileBottleRotate,
          }}
          className="relative z-10 flex items-center justify-center"
        >
          <motion.div
            initial={{ y: 42, scale: 0.92, opacity: 0 }}
            animate={
              heroRevealed
                ? { y: 0, scale: 1, opacity: 1 }
                : { y: 42, scale: 0.92, opacity: 0 }
            }
            transition={{
              duration: 1.05,
              delay: 0.24,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <BottleArtwork
              className="h-[46dvh] min-h-[290px] max-h-[420px] w-auto"
              shadowScale={shadowScale}
              shadowOpacity={shadowOpacity}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* FLUJO NARRATIVO DE LOS 4 ACTOS */}
      <div className="relative -mt-[100dvh]">
        {/* ACTO 1 — APERTURA (100dvh) */}
        <section
          id="inicio"
          className="relative flex min-h-[100dvh] flex-col justify-between px-5 sm:px-8 lg:px-12 pt-24 pb-8 sm:pb-10"
        >
          {/* Coordenada de origen discreta en la esquina superior */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1400px] items-center justify-between text-xs text-[#685F56]">
            <span className="font-mono tracking-[0.12em] tabular-nums">
              {JOMNUK_DATA.coordinates}
            </span>
            <span className="font-mono tracking-[0.12em] tabular-nums">
              AÑADA {JOMNUK_DATA.vintage}
            </span>
          </div>

          {/* Escena central: Wordmark monumental detrás de la botella (armándose al abrir el telón) */}
          <div className="relative z-[5] mx-auto my-auto flex w-full max-w-[1400px] flex-col items-center justify-center py-4">
            <motion.div
              style={{ y: wordmarkY, opacity: wordmarkOpacity }}
              aria-hidden="true"
              className="pointer-events-none select-none text-center overflow-hidden"
            >
              <span className="inline-flex font-serif text-[clamp(4.2rem,16vw,13.5rem)] font-medium leading-[0.86] tracking-[-0.035em] text-[#1A1715]/92">
                {JOMNUK_DATA.wordmark.split("").map((letter, idx) => (
                  <motion.span
                    key={`${letter}-${idx}`}
                    initial={{ y: "65%", opacity: 0 }}
                    animate={
                      heroRevealed
                        ? { y: "0%", opacity: 1 }
                        : { y: "65%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.85,
                      delay: 0.08 + idx * 0.072,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            </motion.div>
          </div>

          {/* Pie editorial del Hero con velo protector en mobile/tablet */}
          <div className="relative z-20 mx-auto w-full max-w-[1400px] bg-gradient-to-t from-[#F3EFE6] via-[#F3EFE6]/92 to-transparent pt-10 lg:bg-none lg:pt-0">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={heroRevealed ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.52,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="h-[1px] w-full origin-left bg-[#1A1715]/14"
            />
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={
                heroRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
              }
              transition={{
                duration: 0.72,
                delay: 0.58,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="grid grid-cols-1 md:grid-cols-12 items-end gap-5 pt-5"
            >
              <div className="md:col-span-6">
                <h1 className="font-serif text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1A1715]">
                  {JOMNUK_DATA.fullName}
                </h1>
                <p className="mt-1 text-sm sm:text-base text-[#4E4740]">
                  {JOMNUK_DATA.subtitle}
                </p>
              </div>

              <div className="md:col-span-6 flex items-center justify-between md:justify-end gap-6">
                <p className="text-xs sm:text-sm text-[#4E4740] max-w-[34ch] md:text-right">
                  {JOMNUK_DATA.labelTagline}
                </p>
                <a
                  href="#terroir"
                  aria-label="Desplazar hacia la historia del terroir"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1A1715]/18 text-[#1A1715] active:scale-[0.95] hover:border-[#6E1D2A] hover:text-[#6E1D2A] transition-colors"
                >
                  <ArrowDown
                    size={18}
                    weight="light"
                    aria-hidden="true"
                    className="jomnuk-arrow-nudge"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* BANDA TIPOGRÁFICA CINÉTICA VINCULADA AL SCROLL */}
        <div
          aria-hidden="true"
          className="relative z-20 overflow-hidden border-y border-[#1A1715]/10 bg-[#EAE4D7]/75 py-3.5"
        >
          <motion.div
            style={{ x: marqueeX }}
            className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-[#4E4740]"
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#6E1D2A]/60" />
              </span>
            ))}
          </motion.div>
        </div>

        {/* ACTO 2 — EL TERROIR (Lámina editorial sólida en < lg, transparente en lg+) */}
        <section
          id="terroir"
          className="relative z-20 min-h-[100dvh] bg-[#F3EFE6] lg:bg-transparent rounded-t-[28px] lg:rounded-none border-t border-[#1A1715]/10 lg:border-t-0 shadow-[0_-18px_48px_rgba(26,23,21,0.09)] lg:shadow-none px-5 sm:px-8 lg:px-12 py-20 lg:py-36"
        >
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Carril izquierdo reservado en desktop para la botella sticky */}
            <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

            {/* Relato editorial */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-5">
                <div className="overflow-hidden">
                  <motion.h2
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.05] tracking-[-0.025em] text-[#1A1715] text-balance"
                  >
                    Madera de cerezo antigüense en el corazón de un Malbec de guarda.
                  </motion.h2>
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
                  className="h-[1.5px] w-12 origin-left bg-[#6E1D2A]"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="space-y-5 text-base sm:text-[1.0625rem] leading-relaxed text-[#4E4740] max-w-[64ch]"
              >
                <p>
                  En <strong className="font-medium text-[#1A1715]">Los Antiguos</strong>,
                  a orillas del Lago Buenos Aires, la familia de{" "}
                  <strong className="font-medium text-[#1A1715]">
                    {JOMNUK_DATA.creators}
                  </strong>{" "}
                  trabaja chacras de cereza desde los años noventa. De esa
                  herencia frutícola nació la búsqueda de un vino propio que
                  llevara el carácter real de la localidad más allá de los
                  dulces y licores tradicionales.
                </p>
                <p>
                  Cada temporada, el ramerío de la poda y los troncos de cerezos
                  de la chacra familiar viajan hasta{" "}
                  <strong className="font-medium text-[#1A1715]">
                    Finca Cuadro Benegas
                  </strong>{" "}
                  en San Rafael, Mendoza. Allí, el Malbec se macera con chips de
                  madera de cerezo patagónico y descansa entre{" "}
                  <span className="tabular-nums font-medium text-[#1A1715]">
                    8 y 10 meses
                  </span>{" "}
                  en barrica de roble para dar forma a la edición Reserva 2024.
                </p>
              </motion.div>

              {/* Fotografía real de Lago Buenos Aires / Santa Cruz con clip-path reveal + parallax */}
              <EditorialImage
                src="/images/terroir-los-antiguos.jpg"
                alt="Paisaje del Lago Buenos Aires en Santa Cruz, Patagonia argentina, entorno del valle de Los Antiguos"
                caption="Lago Buenos Aires, Santa Cruz — el microclima patagónico donde crecen los cerezos de la familia Jomñuk."
                aspectClass="aspect-[16/10]"
              />

              {/* Cuadro de trazabilidad con entrada escalonada */}
              <dl className="divide-y divide-[#1A1715]/12 border-t border-b border-[#1A1715]/12">
                {JOMNUK_DATA.provenanceLedger.map((row, idx) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4"
                  >
                    <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#685F56] pt-0.5">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-base font-medium text-[#1A1715] tabular-nums">
                      {row.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* VENTANA DE REVELACIÓN 1 (< lg): Pausa panorámica transparente para ver la botella en zoom macro */}
        <div
          aria-hidden="true"
          className="lg:hidden relative z-10 flex h-[56dvh] flex-col justify-between px-5 sm:px-8 py-6 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="self-start"
          >
            <span className="inline-block rounded-full border border-[#1A1715]/12 bg-[#F3EFE6]/90 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#4E4740]">
              Lacre borgoña · Reserva 2024
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="self-end"
          >
            <span className="inline-block rounded-full border border-[#1A1715]/12 bg-[#F3EFE6]/90 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#4E4740]">
              Chips de cerezo patagónico
            </span>
          </motion.div>
        </div>

        {/* ACTO 3 — ANATOMÍA Y CATA (Lámina editorial sólida en < lg) */}
        <section
          id="cata"
          className="relative z-20 min-h-[100dvh] bg-[#EAE4D7] lg:bg-[#EAE4D7]/55 rounded-t-[28px] lg:rounded-none border-t border-[#1A1715]/10 shadow-[0_-18px_48px_rgba(26,23,21,0.09)] lg:shadow-none px-5 sm:px-8 lg:px-12 py-20 lg:py-36"
        >
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Columna izquierda: Título, Anatomía escalonada mobile, Ficha interactiva y foto de oficio */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-5">
                <div className="overflow-hidden">
                  <motion.h2
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.05] tracking-[-0.025em] text-[#1A1715] text-balance"
                  >
                    Anatomía y cata de una partida chica.
                  </motion.h2>
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
                  className="h-[1.5px] w-12 origin-left bg-[#6E1D2A]"
                />
              </div>

              {/* Detalles de anatomía en Mobile/Tablet (< lg) */}
              <ul className="lg:hidden space-y-4 border-y border-[#1A1715]/12 py-6">
                {JOMNUK_DATA.anatomyCallouts.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.07,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="flex items-start gap-3 text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E1D2A]"
                    />
                    <div>
                      <p className="font-medium text-[#1A1715]">{item.title}</p>
                      <p className="mt-0.5 text-[#4E4740] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>

              {/* Ficha interactiva con layoutId + AnimatePresence */}
              <TastingNotesTabs />

              {/* Fotografía táctil de chips de cerezo, duela de roble y copa de Malbec */}
              <EditorialImage
                src="/images/craft-cherry-wood.jpg"
                alt="Chips de madera de cerezo tostados, rama podada y copa de Malbec tinto profundo sobre pizarra y duela de roble"
                caption="Chips de cerezo patagónico y barrica de roble: el equilibrio entre fruta oscura, especia sutil y guarda."
                aspectClass="aspect-[4/3]"
              />
            </div>

            {/* Carril derecho reservado en desktop para la botella sticky + callouts */}
            <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
          </div>
        </section>

        {/* VENTANA DE REVELACIÓN 2 (< lg): Cava oscura con la botella asentándose en vertical */}
        <div
          ref={mobileWindow2Ref}
          aria-hidden="true"
          className="lg:hidden relative z-10 flex h-[50dvh] flex-col justify-between px-5 sm:px-8 py-6 pointer-events-none"
        >
          <span className="self-start rounded-full border border-[#F3EFE6]/15 bg-[#191615]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8BFB2]">
            {JOMNUK_DATA.coordinates} · LOS ANTIGUOS
          </span>
          <span className="self-end rounded-full border border-[#F3EFE6]/15 bg-[#191615]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3EFE6]">
            {JOMNUK_DATA.boutique.name}
          </span>
        </div>

        {/* ACTO 4 — OFICIO Y CIERRE · LA BOUTIQUE DEL VINO */}
        <section
          id="boutique"
          className="relative z-20 min-h-[100dvh] bg-[#191615] rounded-t-[28px] lg:rounded-none border-t border-[#F3EFE6]/12 lg:border-t-0 shadow-[0_-20px_54px_rgba(0,0,0,0.45)] lg:shadow-none text-[#F3EFE6] px-5 sm:px-8 lg:px-12 pt-20 lg:pt-36 pb-[max(5rem,env(safe-area-inset-bottom))]"
        >
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Carril izquierdo reservado en desktop para la botella asentándose */}
            <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

            {/* Información verificada de La Boutique del Vino */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-5">
                <div className="overflow-hidden">
                  <motion.h2
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.06] tracking-[-0.025em] text-[#F3EFE6] text-balance"
                  >
                    Encontralo en {JOMNUK_DATA.boutique.name}.
                  </motion.h2>
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
                  className="h-[1.5px] w-12 origin-left bg-[#C25866]"
                />
              </div>

              {/* Cita textual verificada de Gastón Jomñuk */}
              <motion.blockquote
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="border-l border-[#C25866] pl-5 sm:pl-6 max-w-[58ch]"
              >
                <p className="font-serif text-xl sm:text-2xl italic leading-snug text-[#F3EFE6]/92">
                  &ldquo;{JOMNUK_DATA.quote.text}&rdquo;
                </p>
                <footer className="mt-3 text-xs uppercase tracking-[0.14em] text-[#C8BFB2]">
                  {JOMNUK_DATA.quote.author} · {JOMNUK_DATA.quote.source}
                </footer>
              </motion.blockquote>

              {/* Placa de dirección y horarios verificados con entrada escalonada */}
              <dl className="divide-y divide-[#F3EFE6]/12 border-t border-b border-[#F3EFE6]/12">
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4"
                >
                  <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#C8BFB2] pt-0.5">
                    Dirección
                  </dt>
                  <dd className="sm:col-span-8 text-base text-[#F3EFE6]">
                    {JOMNUK_DATA.boutique.address}
                  </dd>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.07,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4"
                >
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
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.13,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4"
                >
                  <dt className="sm:col-span-4 text-xs uppercase tracking-[0.14em] text-[#C8BFB2] pt-0.5">
                    Contacto directo
                  </dt>
                  <dd className="sm:col-span-8 font-mono text-sm text-[#F3EFE6] tabular-nums">
                    {JOMNUK_DATA.boutique.whatsappDisplay} ·{" "}
                    {JOMNUK_DATA.boutique.instagramHandle}
                  </dd>
                </motion.div>
              </dl>

              {/* CTAs interactivos */}
              <BoutiqueActions />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
