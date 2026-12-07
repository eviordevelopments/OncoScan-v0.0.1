"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ExternalLink, Activity, AlertTriangle, ShieldAlert, TrendingUp } from "lucide-react";

interface FormattedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatThousands?: boolean;
  durationMs?: number;
}

function FormattedCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  formatThousands = false,
  durationMs = 1500,
}: FormattedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start: number | null = null;
    let rafId = 0;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCurrent(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, durationMs]);

  const formatted = formatThousands
    ? Math.round(current).toLocaleString("en-US")
    : current.toFixed(decimals);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface SourceHoverLinkProps {
  label: string;
  href: string;
}

function SourceHoverLink({ label, href }: SourceHoverLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono tracking-tight bg-white/[0.06] text-neutral-400 border border-white/10 opacity-75 group-hover:opacity-100 group-hover:text-white group-hover:border-blue-400/50 group-hover:bg-[#1832C7]/25 transition-all duration-300"
    >
      <span>{label}</span>
      <ExternalLink className="w-3 h-3 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function ProblemStatementSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const mortalityBars = [
    { year: "2019", h: 28, label: "88.6k" },
    { year: "2020", h: 42, label: "" },
    { year: "2021", h: 56, label: "" },
    { year: "2022", h: 70, label: "" },
    { year: "2023", h: 85, label: "" },
    { year: "Actual", h: 100, label: "91.5k+" },
  ];

  return (
    <section
      ref={sectionRef}
      id="panorama-epidemiologico"
      className="relative w-full bg-[#09090B] text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Subtle Ambient Biotech Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[360px] rounded-full bg-[#EF4444]/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[480px] h-[340px] rounded-full bg-[#1832C7]/[0.1] blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
            <span>PANORAMA EPIDEMIOLÓGICO · MÉXICO</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.05]">
            <span className="text-white">El cáncer avanza en silencio; </span>
            <span className="bg-gradient-to-r from-neutral-300 via-neutral-400 to-neutral-500 bg-clip-text text-transparent">
              esperar a los síntomas disminuye la calidad y esperanza de vida.
            </span>
          </h2>
        </motion.div>

        {/* Asymmetric High-Impact Bento Grid (4 Cards of Different Sizes) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
          {/* CARD 1 (Wide 7 cols): ~70% Diagnóstico Tardío */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="group md:col-span-7 relative rounded-3xl bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent border border-white/10 hover:border-[#EF4444]/40 p-6 sm:p-8 flex flex-col justify-between gap-7 transition-all duration-300 overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-red-400 font-semibold">
                <AlertTriangle className="w-3.5 h-3.5" />
                Diagnóstico Tardío
              </span>
              <SourceHoverLink
                label="INCan · Secretaría de Salud"
                href="https://incan.salud.gob.mx/"
              />
            </div>

            <div className="space-y-2">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] text-white leading-none">
                <FormattedCounter value={70} prefix="~" suffix="%" />
              </div>
              <p className="text-sm sm:text-base text-neutral-300 font-medium max-w-lg">
                De los casos oncológicos en México se detectan en <span className="text-white font-semibold">Estadios III y IV</span>, cuando el tratamiento es más invasivo y menos efectivo.
              </p>
            </div>

            {/* Animated Stacked Stage Distribution Bar */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                <span className="text-blue-400 font-semibold">~30% Estadios I–II</span>
                <span className="text-red-400 font-semibold">~70% Estadios III–IV</span>
              </div>
              <div className="h-3.5 w-full rounded-full bg-white/[0.06] overflow-hidden flex p-0.5 gap-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "30%" } : { width: 0 }}
                  transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#1832C7] to-[#38BDF8]"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "70%" } : { width: 0 }}
                  transition={{ duration: 1.25, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#DC2626] to-[#EF4444] shadow-[0_0_18px_rgba(239,68,68,0.45)]"
                />
              </div>
            </div>
          </motion.article>

          {/* CARD 2 (Compact 5 cols): +91,500 Defunciones Anuales */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="group md:col-span-5 relative rounded-3xl bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent border border-white/10 hover:border-white/25 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                <TrendingUp className="w-3.5 h-3.5 text-[#EF4444]" />
                3.ª Causa Nacional
              </span>
              <SourceHoverLink
                label="INEGI · Mortalidad"
                href="https://www.inegi.org.mx/temas/mortalidad/"
              />
            </div>

            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] text-white leading-none">
                <FormattedCounter value={91500} prefix="+" formatThousands durationMs={1650} />
              </div>
              <p className="text-sm text-neutral-400 font-medium leading-snug">
                Defunciones anuales por tumores malignos en México, con tendencia creciente en adultos en edad productiva.
              </p>
            </div>

            {/* Animated Ascending Mortality Trend Bars */}
            <div className="pt-2">
              <div className="grid grid-cols-6 gap-2.5 items-end">
                {mortalityBars.map((bar, i) => {
                  const isLast = i === mortalityBars.length - 1;
                  return (
                    <div key={bar.year} className="flex flex-col items-center gap-1.5">
                      <span
                        className={`text-[10px] font-mono h-3.5 leading-none ${
                          isLast ? "text-red-400 font-bold" : "text-neutral-500"
                        }`}
                      >
                        {bar.label}
                      </span>
                      <div className="w-full h-20 flex items-end bg-white/[0.04] rounded-xl p-1 overflow-hidden">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={isInView ? { height: `${bar.h}%` } : { height: 0 }}
                          transition={{ duration: 0.9, delay: 0.2 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                          className={`w-full rounded-lg ${
                            isLast
                              ? "bg-gradient-to-t from-[#DC2626] to-[#EF4444] shadow-[0_0_16px_rgba(239,68,68,0.5)]"
                              : i >= 3
                              ? "bg-gradient-to-t from-red-500/30 to-red-400/50"
                              : "bg-white/20 group-hover:bg-white/30 transition-colors"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[10px] font-mono ${
                          isLast ? "text-white font-semibold" : "text-neutral-500"
                        }`}
                      >
                        {bar.year}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.article>

          {/* CARD 3 (Compact 5 cols): <15% Tamizaje Preventivo & Centralización */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="group md:col-span-5 relative rounded-3xl bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent border border-white/10 hover:border-blue-400/40 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-blue-400 font-semibold">
                <ShieldAlert className="w-3.5 h-3.5" />
                Brecha de Acceso
              </span>
              <SourceHoverLink
                label="Secretaría de Salud"
                href="https://www.gob.mx/salud"
              />
            </div>

            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] text-white leading-none">
                <FormattedCounter value={15} prefix="<" suffix="%" />
              </div>
              <p className="text-sm text-neutral-400 font-medium leading-snug">
                De adultos se realiza tamizajes preventivos antes de presentar síntomas físicos.
              </p>
            </div>

            {/* Dual Mini Progress Bars: Prevention vs Centralization */}
            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-neutral-400">Tamizaje preventivo sin síntomas</span>
                  <span className="text-blue-400 font-bold">&lt;15%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "15%" } : { width: 0 }}
                    transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-[#38BDF8]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-neutral-400">Infraestructura en solo 3 estados (CDMX, JAL, NL)</span>
                  <span className="text-red-400 font-bold">&gt;60%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "62%" } : { width: 0 }}
                    transition={{ duration: 1.15, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#1832C7] to-[#EF4444]"
                  />
                </div>
              </div>
            </div>
          </motion.article>

          {/* CARD 4 (Wide 7 cols): 3.5x Supervivencia Estadio I vs Estadio IV */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="group md:col-span-7 relative rounded-3xl bg-gradient-to-br from-[#1832C7]/15 via-white/[0.03] to-transparent border border-white/10 hover:border-[#0052FF]/50 p-6 sm:p-8 flex flex-col justify-between gap-7 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                <Activity className="w-3.5 h-3.5" />
                Cáncer Hepático y Neoplasias Silenciosas
              </span>
              <SourceHoverLink
                label="OMS · IARC (GLOBOCAN)"
                href="https://www.who.int/es/news-room/fact-sheets/detail/cancer"
              />
            </div>

            <div className="space-y-2">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent leading-none">
                <FormattedCounter value={3.5} decimals={1} suffix="×" />
              </div>
              <p className="text-sm sm:text-base text-neutral-300 font-medium max-w-lg">
                Mayor probabilidad de supervivencia a 5 años al detectar en <span className="text-white font-semibold">Estadio I</span> frente a <span className="text-red-400 font-semibold">Estadio IV</span>.
              </p>
            </div>

            {/* Animated Comparative Survival Bars */}
            <div className="space-y-3 pt-1">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-neutral-200 font-semibold">Estadio I (Localizado · Temprano)</span>
                  <span className="text-cyan-300 font-bold">70% – 80%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "78%" } : { width: 0 }}
                    transition={{ duration: 1.25, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#1832C7] via-[#0052FF] to-[#06B6D4] shadow-[0_0_20px_rgba(6,182,212,0.45)]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-neutral-400">Estadio IV (Tardío · Con síntomas)</span>
                  <span className="text-red-400 font-bold">&lt;15% – 20%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "18%" } : { width: 0 }}
                    transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#991B1B] to-[#EF4444]"
                  />
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Transition Callout Strip -> Connects National Gap to Local Guanajuato Field Evidence */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="rounded-3xl bg-gradient-to-r from-[#1832C7]/20 via-white/[0.04] to-[#EF4444]/15 border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-blue-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
              <span>EVIDENCIA EN CAMPO · LEÓN, GUANAJUATO</span>
            </div>
            <p className="text-base sm:text-lg text-neutral-200 font-medium leading-relaxed">
              &ldquo;En nuestra primera jornada preventiva en León, Gto., <span className="text-white font-bold">más del 90% de los participantes</span> presentaba factores de riesgo silenciosos sin seguimiento clínico.&rdquo;
            </p>
          </div>

          <Link
            href="/impacto"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#09090B] hover:bg-blue-50 font-bold text-xs sm:text-sm shrink-0 transition-all duration-200 hover:scale-[1.02] group"
          >
            <span>Explorar cohorte Guanajuato</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
