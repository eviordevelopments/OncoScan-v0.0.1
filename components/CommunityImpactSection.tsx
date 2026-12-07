"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, HeartPulse, MapPin, ShieldCheck, Users } from "lucide-react";
import { AnimatedNumber } from "./AnimatedNumber";

export function CommunityImpactSection() {
  const metrics = [
    {
      value: 26,
      decimals: 0,
      suffix: "",
      label: "Pacientes tamizados en jornada comunitaria",
      detail: "50% mujeres / 50% hombres · edad promedio 37.9 años.",
    },
    {
      value: 92.3,
      decimals: 1,
      suffix: "%",
      label: "Detección de riesgo metabólico por IMC elevado",
      detail: "50% obesidad y 42.3% sobrepeso en primer nivel.",
    },
    {
      value: 53.8,
      decimals: 1,
      suffix: "%",
      label: "Prevalencia de riesgo hipertensivo detectado",
      detail: "Identificación oportuna en primer contacto clínico.",
    },
    {
      value: 100,
      decimals: 0,
      suffix: "%",
      label: "Canalización a seguimiento institucional",
      detail: "Referencia efectiva de casos positivos a IMSS / ISSSTE.",
    },
  ];

  return (
    <section
      id="community-impact"
      className="relative py-28 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#060911] text-white z-20 overflow-hidden border-t border-white/10"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(24, 50, 199, 0.18) 0%, rgba(0, 0, 0, 0) 55%), radial-gradient(circle at 80% 75%, rgba(239, 68, 68, 0.10) 0%, rgba(0, 0, 0, 0) 55%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl mb-14 space-y-4"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1832C7]/25 border border-[#0052FF]/40 text-blue-300 font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#EF4444]" />
              TRACCIÓN EN CAMPO · 100% ANONIMIZADO
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              Cédula Oficial CENAPRECE · SSG
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
            Primera Cohorte de Salud Preventiva
          </h2>
        </motion.div>

        {/* 4 Real Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-3xl bg-white/[0.04] border border-white/10 p-7 flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <div>
                <span className="text-4xl sm:text-5xl font-extrabold font-mono text-white block mb-2 tabular-nums">
                  <AnimatedNumber
                    value={m.value}
                    decimals={m.decimals}
                    suffix={m.suffix}
                    durationMs={1400}
                  />
                </span>
                <h3 className="text-sm font-bold text-cyan-300 mb-3">
                  {m.label}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 border-t border-white/10 pt-3 leading-relaxed">
                {m.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Epidemiological Narrative + Link to Full Impacto Page */}
        <div className="rounded-3xl bg-white/[0.05] border border-white/15 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-emerald-300 font-semibold">
              <HeartPulse className="w-4 h-4" />
              <span>DE LA EPIDEMIOLOGÍA COMUNITARIA AL TAMIZAJE MOLECULAR</span>
            </div>
            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
              Esta base epidemiológica de enfermedades crónico-degenerativas e
              inflamación crónica sistémica demuestra la capacidad operativa real
              de despliegue en territorio y sienta las bases logísticas y clínicas
              para escalar el tamizaje molecular de{" "}
              <strong className="text-white">OncoScan</strong> directamente en
              clínicas de primer nivel.
            </p>
          </div>

          <Link
            href="/impacto"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#1832C7] hover:bg-[#0052FF] text-white text-sm font-bold transition-all shrink-0 shadow-lg"
          >
            <Users className="w-4 h-4" />
            <span>Explorar Reporte de Impacto</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
