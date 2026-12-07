"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { MicroRnaCanvas3D } from "./MicroRnaCanvas3D";
import { ArrowRight, Sparkles, Orbit, ChevronDown, Droplets, Crosshair, Zap } from "lucide-react";

export function UnifiedHeroExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  // Stage 0: Initial Hero content & HUD fade out smoothly as user begins scroll (0.0 to 0.12)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -35]);

  // Stage 1 to 4: Narrative chapters pinned firmly to the LEFT with bidirectional scrub
  const ch1Opacity = useTransform(scrollYProgress, [0.15, 0.24, 0.34, 0.42], [0, 1, 1, 0]);
  const ch1Y = useTransform(scrollYProgress, [0.15, 0.24, 0.34, 0.42], [30, 0, 0, -30]);

  const ch2Opacity = useTransform(scrollYProgress, [0.42, 0.50, 0.58, 0.65], [0, 1, 1, 0]);
  const ch2Y = useTransform(scrollYProgress, [0.42, 0.50, 0.58, 0.65], [30, 0, 0, -30]);

  const ch3Opacity = useTransform(scrollYProgress, [0.65, 0.72, 0.80, 0.87], [0, 1, 1, 0]);
  const ch3Y = useTransform(scrollYProgress, [0.65, 0.72, 0.80, 0.87], [30, 0, 0, -30]);

  const ch4Opacity = useTransform(scrollYProgress, [0.87, 0.93, 0.98, 1.0], [0, 1, 1, 0.9]);
  const ch4Y = useTransform(scrollYProgress, [0.87, 0.93, 0.98, 1.0], [30, 0, 0, 0]);

  const chapters = [
    {
      opacity: ch1Opacity,
      y: ch1Y,
      tag: "01 BIOMARCADOR CIRCULANTE",
      headline: "Firmas Moleculares.",
      copy: "Secuencias cortas de microARN en sangre que alertan cambios celulares tempranos antes de que aparezcan los síntomas y que sean visibles en estudios convencionales.",
    },
    {
      opacity: ch2Opacity,
      y: ch2Y,
      tag: "02 MICROFLUIDOS DE PRECISIÓN",
      headline: "Procesamiento en Chip.",
      copy: "Canales microfluídicos de flujo laminar que preparan y conducen la muestra automáticamente sin centrifugación ni reactivos complejos.",
    },
    {
      opacity: ch3Opacity,
      y: ch3Y,
      tag: "03 PUNTOS CUÁNTICOS Y ÓPTICA",
      headline: "Afinidad y Espectrofotometría.",
      copy: "Sondas de alta afinidad acopladas a puntos cuánticos emiten señales luminosas al capturar el biomarcador, leídas en tiempo real por sensores espectrofotométricos.",
    },
    {
      opacity: ch4Opacity,
      y: ch4Y,
      tag: "04 INTELIGENCIA PREVENTIVA",
      headline: "Lectura Clínica en Minutos.",
      copy: "Algoritmos integrados en el dispositivo interpretan el espectro óptico localmente, entregando resultados claros que guían el tratamiento posterior.",
    },
  ];

  return (
    <section
      id="hero-experience"
      ref={containerRef}
      className="relative h-[340vh] bg-gradient-to-b from-[#FBFBFD] via-[#F4F5F7] to-[#FAFBFD] text-black"
    >
      {/* Sticky Fullscreen 3D Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-6 sm:px-12 lg:px-20">
        {/* Subtle Architectural Dot Grid (eliminates empty-canvas feel) */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none z-0" />

        {/* 1. The 3D MicroRNA Canvas on the Right */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-95">
          <MicroRnaCanvas3D scrollProgress={scrollProgress} theme="light" />
        </div>

        {/* Ambient subtle light glow behind 3D render */}
        <div className="absolute top-[56%] left-[66%] -translate-x-1/2 -translate-y-1/2 w-[550px] h-[450px] bg-blue-100/35 rounded-full blur-[140px] pointer-events-none -z-10" />

        {/* Bottom-right Dynamic 3D Stage Status Indicator (clear of header) */}
        <div className="absolute bottom-3 right-6 sm:right-12 lg:right-16 xl:right-20 flex items-center justify-end text-xs sm:text-sm font-mono text-neutral-500 z-10 pointer-events-none">
          <div className="hidden sm:flex items-center gap-2 font-semibold text-slate-900 bg-white/60 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200/70">
            <Orbit className="w-3.5 h-3.5 text-[#1832C7] animate-spin-slow" />
            <span>
              {scrollProgress < 0.41
                ? "BIOMARCADOR microARN 3D"
                : scrollProgress < 0.64
                ? "MICROFLUIDOS EN CHIP 3D"
                : scrollProgress < 0.85
                ? "PUNTOS CUÁNTICOS Y ÓPTICA 3D"
                : "ESPECTRO ÓPTICO E IA 3D"}{" "}
              {(scrollProgress * 100).toFixed(0)}%
            </span>
          </div>
        </div>

        {/* 2. STAGE 0: VERTICALLY CENTERED HERO BLOCK (Apple × Ultrahuman × Neuralink) */}
        <div className="absolute inset-0 flex items-center pt-24 px-6 sm:px-12 lg:px-16 xl:px-20 z-10 pointer-events-none">
          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="max-w-2xl text-left pointer-events-auto space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm text-xs font-mono font-bold tracking-wider text-slate-900 uppercase">
              <span className="w-2 h-2 rounded-full bg-[#1832C7]" />
              <span>SISTEMA DE DIAGNÓSTICO MOLECULAR</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-extrabold tracking-[-0.035em] leading-[1.02] text-left">
              <span className="text-slate-950">Del laboratorio a tu hogar, </span>
              <span className="text-light-wave">
                claridad clínica sin esperas.
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-medium leading-relaxed max-w-xl text-left">
              La prevención antes que el diagnóstico. Detectar a tiempo lo cambia todo. Llevamos el análisis molecular del laboratorio a tu alcance. Con una muestra de sangre sencilla y minutos de lectura, identificamos señales tempranas de riesgo de cáncer hepático con respaldo inteligente y acompañamiento médico.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                href="#hardware-closer-look-container"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="relative overflow-hidden px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-xs sm:text-sm font-bold text-white bg-slate-950 hover:bg-[#1832C7] transition-colors duration-300 shadow-[0_12px_30px_rgba(2,6,23,0.18)] hover:shadow-[0_18px_40px_rgba(24,50,199,0.32)] flex items-center gap-2.5 group"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                <span className="relative z-10">Explorar OncoScan 1</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* 2B. TELEMETRY HUD FLOATING GLASSMORPHISM CARDS AROUND 3D HELIX */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="hidden lg:block absolute inset-0 z-10 pointer-events-none"
        >
          {/* Card 1: Proceso habitual y cómodo (Upper Right near helix) */}
          <div className="absolute top-[22%] right-[6%] xl:right-[8%] flex items-center gap-3">
            <div className="w-12 h-[1px] bg-gradient-to-r from-slate-400/70 to-transparent relative shrink-0">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#1832C7] ring-4 ring-[#1832C7]/15" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white/75 backdrop-blur-xl border border-slate-200/90 shadow-[0_12px_32px_rgba(6,9,17,0.06)] max-w-[270px]">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#1832C7] font-bold">
                <Droplets className="w-3.5 h-3.5 shrink-0" />
                <span>Proceso habitual y cómodo</span>
              </div>
              <p className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                Extracción rápida a domicilio o en clínica, sin procedimientos invasivos.
              </p>
            </div>
          </div>

          {/* Card 2: Alta sensibilidad clínica (Middle Right near helix) */}
          <div className="absolute top-[48%] right-[4%] xl:right-[6%] flex items-center gap-3">
            <div className="w-14 h-[1px] bg-gradient-to-r from-slate-400/70 to-transparent relative shrink-0">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#0052FF] ring-4 ring-[#0052FF]/15" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white/75 backdrop-blur-xl border border-slate-200/90 shadow-[0_12px_32px_rgba(6,9,17,0.06)] max-w-[270px]">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#0052FF] font-bold">
                <Crosshair className="w-3.5 h-3.5 shrink-0" />
                <span>Alta sensibilidad clínica</span>
              </div>
              <p className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                Analiza biomarcadores específicos del hígado con precisión de laboratorio molecular.
              </p>
            </div>
          </div>

          {/* Card 3: Respuesta el mismo día (Lower Right near helix) */}
          <div className="absolute bottom-[14%] right-[8%] xl:right-[11%] flex items-center gap-3">
            <div className="w-12 h-[1px] bg-gradient-to-r from-slate-400/70 to-transparent relative shrink-0">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#EF4444] ring-4 ring-[#EF4444]/15" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white/75 backdrop-blur-xl border border-slate-200/90 shadow-[0_12px_32px_rgba(6,9,17,0.06)] max-w-[270px]">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#EF4444] font-bold">
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Respuesta el mismo día</span>
              </div>
              <p className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                Evaluación automática en menos de 15 minutos y seguimiento médico personalizado.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 3. STAGE 1 to 4: NARRATIVE CHAPTERS */}
        <div className="relative z-10 w-full h-full pointer-events-none">
          {chapters.map((ch, idx) => (
            <motion.div
              key={idx}
              style={{ opacity: ch.opacity, y: ch.y }}
              className="absolute left-6 sm:left-12 lg:left-16 xl:left-20 top-1/2 -translate-y-1/2 max-w-md lg:max-w-lg pointer-events-auto"
            >
              <div className="p-6 sm:p-8 rounded-3xl bg-white/60 backdrop-blur-2xl border border-white/80 shadow-[0_16px_40px_rgba(0,0,0,0.05)] space-y-4 text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral-200 bg-white/85 text-xs font-mono text-[#1832C7] font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-red-500" />
                  {ch.tag}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-slate-950 leading-[1.1]">
                  {ch.headline}
                </h2>
                <p className="text-sm sm:text-base lg:text-lg text-neutral-600 font-medium leading-relaxed">
                  {ch.copy}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom subtle indicator */}
        <div className="absolute bottom-3 left-6 sm:left-12 lg:left-16 xl:left-20 text-[11px] font-mono font-medium text-neutral-400 pointer-events-none flex items-center gap-1.5">
          <span>DESLIZA PARA NAVEGAR LA EXPERIENCIA CONTINUA</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
