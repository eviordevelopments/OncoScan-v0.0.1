"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Quote } from "lucide-react";

export function FounderGovernanceSection() {
  return (
    <section
      id="founder-governance"
      className="relative py-28 sm:py-36 px-4 sm:px-6 lg:px-8 bg-white text-black z-20 border-t border-neutral-200 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-[0.16em] text-[#1832C7] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#1832C7]" />
            FUNDADOR E INVESTIGADOR · 17 AÑOS
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] text-neutral-950 leading-[1.06]">
            El legado que inspira un propósito transformador
          </h2>
        </motion.div>

        {/* 2-Column Editorial Founder Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 5 Cols: Full-Bleed Editorial Portrait with Soft Translucent Bottom Gradient */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative rounded-[32px] min-h-[540px] sm:min-h-[600px] text-white overflow-hidden shadow-[0_24px_60px_rgba(6,9,17,0.16)] border border-neutral-200/60 flex flex-col justify-end"
          >
            {/* Full-Bleed Editorial Portrait Photo */}
            <Image
              src="/itrasig-oncoscan.jpg"
              alt="David Emiliano Castillo García — Fundador de OncoScan"
              fill
              unoptimized
              priority
              className="object-cover object-top"
            />

            {/* Soft Translucent Dark Gradient (never 100% opaque black) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(11, 15, 25, 0.84) 0%, rgba(11, 15, 25, 0.56) 32%, rgba(11, 15, 25, 0.14) 56%, rgba(11, 15, 25, 0) 75%)",
              }}
            />

            {/* Identity & LinkedIn CTA over Translucent Gradient */}
            <div className="relative z-10 p-7 sm:p-8 flex flex-col gap-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-blue-300 font-semibold drop-shadow-sm">
                  FUNDADOR E INVESTIGADOR · 17 AÑOS
                </p>
                <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-snug drop-shadow-sm">
                  David Emiliano Castillo García
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Fundador de OncoScan · Estudiante de preparatoria e Investigador
                </p>
              </div>

              <a
                href="https://www.linkedin.com/in/emiliano-castillo-040042336"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 rounded-full bg-[#1832C7]/90 hover:bg-[#0052FF] backdrop-blur-md text-white text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-[0_12px_28px_rgba(0,82,255,0.35)] border border-white/15"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                <span>Conectar en LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right 7 Cols: Editorial Story — ¿Por qué OncoScan? */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-[32px] bg-[#F5F5F7] border border-neutral-200/90 p-8 sm:p-12 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/90 text-xs font-mono font-bold uppercase tracking-[0.14em] text-neutral-900 shadow-xs">
                  ¿Por qué OncoScan?
                </span>
                <Quote className="w-8 h-8 text-[#1832C7]/25 shrink-0" />
              </div>

              <blockquote className="space-y-5 text-base sm:text-lg lg:text-[19px] text-neutral-800 font-normal leading-[1.7] tracking-[-0.01em]">
                <p>
                  &laquo;OncoScan nació de una experiencia personal que marcó mi
                  vida: ver de cerca el impacto de un diagnóstico oncológico
                  tardío en mi abuelita. Esa vivencia dejó un legado claro en mí:
                  la ciencia no debe quedarse encerrada en un laboratorio
                  mientras miles de vidas se pierden. A temprana edad comencé a
                  investigar sobre la causa raíz de esta problemática;
                  principalmente recaía en factores de riesgo en el estilo de
                  vida a causa de la falta de prevención, así que decidí usar mi
                  pasión por la ingeniería y la medicina para crear una
                  propuesta tecnológica diferente desde una vista humana. De
                  esta manera comienza mi legado transformador en mi comunidad
                  local.
                </p>
                <p>
                  A mis 17 años, como estudiante, emprendedor y futuro
                  ingeniero, médico e investigador, dedico mi trabajo a unir la
                  ciencia multidisciplinaria para llevar la detección oportuna a
                  cada comunidad de México, empezando desde casa. La tecnología
                  solo trasciende cuando impacta positivamente y devuelve
                  esperanza a las personas.&raquo;
                </p>
              </blockquote>
            </div>

            {/* Founder Signature Footer */}
            <div className="pt-6 border-t border-neutral-300/70 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight">
                  — David Emiliano Castillo García
                </p>
                <p className="text-xs font-mono text-neutral-500 mt-0.5">
                  Fundador de OncoScan · Irapuato, Guanajuato, México
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
