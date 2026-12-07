"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShieldCheck, FlaskConical, Gauge, Clock, Microscope } from "lucide-react";

interface AnimatedValProps {
  target: number;
  activeKey: string;
  durationMs?: number;
}

function AnimatedVal({ target, activeKey, durationMs = 750 }: AnimatedValProps) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let rafId = 0;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };

    setVal(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, activeKey, durationMs]);

  return <span className="tabular-nums">{val}</span>;
}

export function ClinicalValidation() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) setActiveIndex(0);
    else if (latest < 0.5) setActiveIndex(1);
    else if (latest < 0.75) setActiveIndex(2);
    else setActiveIndex(3);
  });

  const jumpToCard = (idx: number) => {
    setActiveIndex(idx);
    if (!scrollContainerRef.current) return;
    const rect = scrollContainerRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = scrollContainerRef.current.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      window.scrollTo({ top: top + (idx / 3.4) * scrollable + 8, behavior: "smooth" });
    }
  };

  const cards = [
    {
      id: "madurez",
      category: "Nivel de Madurez",
      status: "VALIDADO EN LABORATORIO",
      statusClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
      accentBar: "from-emerald-400 to-cyan-400",
      icon: FlaskConical,
      subtitle: "Prueba de Concepto Analítica",
      description:
        "Panel molecular de 3 blancos con doble normalizador endógeno validado in silico y mediante controles sintéticos y biofluidos humanos.",
      renderMetric: (key: string) => (
        <span className="inline-flex items-baseline gap-2">
          <span>TRL</span>
          <AnimatedVal target={3} activeKey={key} />
        </span>
      ),
      pillMetric: (key: string) => (
        <span>
          <AnimatedVal target={3} activeKey={key} /> blancos · doble normalizador
        </span>
      ),
    },
    {
      id: "sensibilidad",
      category: "Sensibilidad Analítica",
      status: "CALIBRACIÓN DE REFERENCIA",
      statusClass: "bg-blue-500/15 text-blue-300 border-blue-400/30",
      accentBar: "from-[#1832C7] via-[#0052FF] to-cyan-400",
      icon: Gauge,
      subtitle: "Límite de Detección (LoD) y Cuantificación (LoQ)",
      description:
        "Rango dinámico de 5 órdenes de magnitud (10¹ a 10⁵ copias/reacción) establecido en gold standard RT-qPCR como línea base para calibrar la cuantificación relativa en el sensor óptico.",
      renderMetric: (key: string) => (
        <span className="inline-flex items-baseline gap-1.5 flex-wrap">
          <AnimatedVal target={2} activeKey={key} />
          <span>–</span>
          <AnimatedVal target={20} activeKey={key} />
          <span className="text-2xl sm:text-3xl font-semibold text-neutral-300 ml-1">copias/µL</span>
        </span>
      ),
      pillMetric: (key: string) => (
        <span>
          <AnimatedVal target={5} activeKey={key} /> órdenes de magnitud · RT-qPCR
        </span>
      ),
    },
    {
      id: "estabilidad",
      category: "Estabilidad Pre-Analítica",
      status: "VALIDADO EN BIOFLUIDO",
      statusClass: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
      accentBar: "from-cyan-400 to-[#0052FF]",
      icon: Clock,
      subtitle: "Integridad de Muestra en Plasma y Suero",
      description:
        "Protocolo optimizado de enriquecimiento de microARN (~200 ng/µL de rendimiento estable) con resistencia comprobada a retrasos de procesamiento en frío y control de sesgo por hemólisis.",
      renderMetric: (key: string) => (
        <span className="inline-flex items-baseline gap-2">
          <AnimatedVal target={6} activeKey={key} />
          <span className="text-3xl sm:text-4xl font-semibold text-neutral-300">Horas</span>
        </span>
      ),
      pillMetric: (key: string) => (
        <span>
          ~<AnimatedVal target={200} activeKey={key} /> ng/µL rendimiento estable
        </span>
      ),
    },
    {
      id: "translacion",
      category: "Translación Clínica",
      status: "EN DESARROLLO · META ONCOSCAN 1",
      statusClass: "bg-amber-500/15 text-amber-300 border-amber-400/30",
      accentBar: "from-[#0052FF] via-purple-400 to-[#EF4444]",
      icon: Microscope,
      subtitle: "Validación Clínica y Protocolo ONCO-1",
      description:
        "Integración del ensayo en cartucho microfluídico de lectura óptica sin PCR (meta < 20 min) y protocolo clínico exploratorio en preparación sujeto a Comité de Ética (CEI).",
      renderMetric: () => <span>Cohorte Piloto</span>,
      pillMetric: (key: string) => (
        <span>
          Meta lectura &lt; <AnimatedVal target={20} activeKey={key} /> min · Sin PCR
        </span>
      ),
    },
  ];

  return (
    /* Outer pure black wrapper ensures rounded top corners show pure black instead of gray/white */
    <div className="bg-black w-full">
      <section
        id="clinical-validation"
        className="relative bg-[#F5F5F7] text-black rounded-t-[48px] sm:rounded-t-[64px] z-20 shadow-[0_-35px_90px_rgba(0,0,0,0.65)] border-t border-neutral-300/60"
      >
        {/* Scroll-Driven Stacked Cards Container */}
        <div ref={scrollContainerRef} className="relative h-[290vh]">
          <div className="sticky top-0 min-h-screen flex flex-col justify-between py-20 sm:py-24 px-6 sm:px-10 lg:px-16 xl:px-20 w-full max-w-[1480px] mx-auto">
            {/* Main 2-Column Stage: Left Header + Right Stacked Switching Cards */}
            <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
              {/* Left Column: Header & Subtitle */}
              <div className="lg:col-span-5 space-y-6 text-left">
                <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono font-bold tracking-[0.14em] text-neutral-600 uppercase">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>VALIDACIÓN EXPERIMENTAL · TRL 3 (PRUEBA DE CONCEPTO EN LABORATORIO)</span>
                </span>

                <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold tracking-[-0.04em] text-black leading-[1.03]">
                  Evidencia experimental y metas de desarrollo.
                </h2>

                <p className="text-base sm:text-lg xl:text-xl text-neutral-700 font-medium leading-relaxed">
                  Respaldado por caracterización bioinformática in silico y validación analítica en matriz biológica (plasma y suero) bajo estándares internacionales MIQE.
                </p>

                {/* Interactive Step Switcher Pills */}
                <div className="pt-3 flex flex-wrap gap-2.5">
                  {cards.map((c, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => jumpToCard(idx)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "bg-black text-white shadow-sm"
                            : "bg-black/[0.06] text-neutral-600 hover:bg-black/10 hover:text-black"
                        }`}
                      >
                        {c.category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Stacked Switching Dark Biotech Cards */}
              <div className="lg:col-span-7 relative h-[430px] sm:h-[460px] lg:h-[480px] flex items-center justify-center">
                {cards.map((card, idx) => {
                  const offset = idx - activeIndex;
                  const isActive = offset === 0;
                  const isPast = offset < 0;
                  const Icon = card.icon;

                  // Depth stack positioning
                  const yPos = isPast ? -40 : offset * 20;
                  const scaleVal = isPast ? 0.94 : Math.max(1 - offset * 0.05, 0.84);
                  const opacityVal = isPast ? 0 : isActive ? 1 : Math.max(0.55 - offset * 0.18, 0.15);
                  const zIndexVal = cards.length - Math.abs(offset);

                  return (
                    <motion.div
                      key={card.id}
                      initial={false}
                      animate={{
                        y: yPos,
                        scale: scaleVal,
                        opacity: opacityVal,
                      }}
                      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                      style={{ zIndex: isActive ? 30 : zIndexVal }}
                      onClick={() => !isActive && jumpToCard(idx)}
                      className={`absolute inset-x-0 rounded-[32px] bg-[#0B0F19] text-white border border-white/10 shadow-[0_28px_70px_rgba(6,9,17,0.32)] p-8 sm:p-11 lg:p-12 flex flex-col justify-between min-h-[390px] sm:min-h-[430px] overflow-hidden ${
                        isActive ? "pointer-events-auto" : "cursor-pointer"
                      }`}
                    >
                      {/* Top luminous accent gradient bar */}
                      <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${card.accentBar}`} />

                      {/* Card Header: Category + Status Pill */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-neutral-300">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0" />
                          <span>{card.category}</span>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase border ${card.statusClass}`}
                        >
                          {card.status}
                        </span>
                      </div>

                      {/* Main Animated Metric */}
                      <div className="my-6 space-y-2.5">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${card.id}-${isActive ? "active" : "idle"}`}
                            initial={{ opacity: 0.6, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35 }}
                            className="text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.03em] text-white leading-none font-mono"
                          >
                            {card.renderMetric(`${card.id}-${activeIndex}`)}
                          </motion.div>
                        </AnimatePresence>

                        <p className="text-base sm:text-lg font-semibold text-blue-300/95">
                          {card.subtitle}
                        </p>
                      </div>

                      {/* Description + Animated Micro-Telemetry Footer */}
                      <div className="space-y-4 border-t border-white/10 pt-5">
                        <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                          {card.description}
                        </p>
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-neutral-300">
                          <span className="w-2 h-2 rounded-full bg-cyan-400" />
                          {card.pillMetric(`${card.id}-${activeIndex}`)}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Institutional Regulatory Route & Compliance Bar (COFEPRIS & LFPDPPP only) */}
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between pt-6 border-t border-neutral-300/80 gap-4 text-xs sm:text-sm font-mono text-neutral-600">
              <span className="font-semibold tracking-wide">
                RUTA COFEPRIS · LFPDPPP
              </span>
              <a
                href="/protocolo-onco-1"
                className="inline-flex items-center gap-1.5 font-bold text-black hover:text-[#1832C7] transition-colors shrink-0"
              >
                <span>Ver Pre-registro Protocolo ONCO-1</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
