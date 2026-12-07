"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BiomarkerItem } from "./types";
import { TextScrub } from "./TextScrub";

export function BiomarkerMatrix() {
  const [selectedBiomarker, setSelectedBiomarker] = useState<string>("mir-21");

  const biomarkers: BiomarkerItem[] = [
    {
      id: "mir-21",
      name: "hsa-miR-21-5p",
      role: "Firma Oncológica Primaria",
      targetCancer: "Neoplasias Sólidas y Hematológicas (Leucemias)",
      expressionProfile:
        "Evaluación de expresión diferencial mediante captura aptamérica directa en exosomas y plasma.",
      studyPhase: "En estudio (In Silico + Pre-registro ONCO-1)",
      detectionThreshold: "< 1 fM (Meta LoD)",
      status: "Primario",
      color: "#1832C7",
    },
    {
      id: "mir-155",
      name: "hsa-miR-155-5p",
      role: "Firma Exploratoria Inmunológica",
      targetCancer: "Neoplasias Hematológicas y Epiteliales",
      expressionProfile:
        "Candidato de co-expresión inflamatoria y remodelación estromal en estudio.",
      studyPhase: "Panel Exploratorio (Caracterización)",
      detectionThreshold: "< 1 fM (Meta LoD)",
      status: "Exploratorio",
      color: "#0052FF",
    },
    {
      id: "mir-34a",
      name: "hsa-miR-34a-5p",
      role: "Firma Exploratoria Supresora",
      targetCancer: "Eje Supresor Tumoral p53",
      expressionProfile:
        "Evaluación comparativa de regulación negativa asociada a proliferación celular.",
      studyPhase: "Panel Exploratorio (Caracterización)",
      detectionThreshold: "< 1 fM (Meta LoD)",
      status: "Exploratorio",
      color: "#EF4444",
    },
    {
      id: "mir-126",
      name: "hsa-miR-126-3p",
      role: "Firma Exploratoria Vascular",
      targetCancer: "Señalización Endotelial y Angiogénesis",
      expressionProfile:
        "Biomarcador candidato de microambiente vascular en análisis diferencial.",
      studyPhase: "Panel Exploratorio (Caracterización)",
      detectionThreshold: "< 1 fM (Meta LoD)",
      status: "Exploratorio",
      color: "#10B981",
    },
  ];

  const current =
    biomarkers.find((b) => b.id === selectedBiomarker) || biomarkers[0];

  return (
    <section
      id="biomarkers"
      className="relative py-32 px-4 sm:px-6 lg:px-8 bg-white text-black rounded-t-[40px] sm:rounded-t-[64px] -mt-12 sm:-mt-20 z-20 shadow-[0_-25px_60px_rgba(0,0,0,0.06)] border-t border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-16 space-y-5"
        >
          <span className="text-xs sm:text-sm font-mono tracking-widest text-[#1832C7] uppercase font-bold">
            PANEL OBJETIVO DE CAPTURA APTAMÉRICA
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] text-black">
            Firmas de microARN en Estudio.
          </h2>
          <div className="pt-2">
            <TextScrub
              text="hsa-miR-21-5p como firma oncológica primaria en estudio para neoplasias sólidas y hematológicas (leucemias), acoplada al límite de detección analítico esperado del sensor óptico/cuántico."
              className="text-lg sm:text-2xl text-neutral-700 font-medium leading-relaxed"
              theme="light"
            />
          </div>
        </motion.div>

        {/* Grid & Sensor LoD Target Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Biomarkers List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {biomarkers.map((b) => {
              const active = b.id === selectedBiomarker;
              return (
                <motion.div
                  key={b.id}
                  whileHover={{ y: -3 }}
                  onClick={() => setSelectedBiomarker(b.id)}
                  className={`cursor-pointer p-6 rounded-3xl border transition-all duration-200 ${
                    active
                      ? "bg-[#FAFBFD] border-black shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
                      : "bg-[#F7F8FA] border-neutral-200/90 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-base font-extrabold text-black flex items-center gap-2.5">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: b.color }}
                      />
                      {b.name}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        b.status === "Primario"
                          ? "bg-[#1832C7]/10 text-[#1832C7]"
                          : "bg-neutral-200/70 text-neutral-600"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-neutral-800 mb-1.5">
                    {b.targetCancer}
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                    {b.expressionProfile}
                  </p>
                  <div className="text-xs font-mono font-medium text-neutral-500 flex justify-between pt-3 border-t border-neutral-200/60">
                    <span>LoD Esperado:</span>
                    <span className="text-black font-bold">
                      {b.detectionThreshold}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Optical/Quantum Sensor Analytical Target Card */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl border border-neutral-200 bg-[#FAFBFD] shadow-[0_16px_45px_rgba(0,0,0,0.05)] flex flex-col items-center text-center">
            <span className="text-xs sm:text-sm font-mono text-neutral-600 uppercase tracking-wider mb-6 font-bold">
              SENSOR ÓPTICO / CUÁNTICO · BENCHMARK ANALÍTICO
            </span>

            <div className="relative w-52 h-52 flex items-center justify-center mb-6">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 120 120"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="#E5E7EB"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke={current.color}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={314}
                  strokeDashoffset={current.status === "Primario" ? 36 : 72}
                  fill="none"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center px-3">
                <span className="text-3xl sm:text-4xl font-mono font-extrabold text-black tracking-tight">
                  &lt; 1 fM
                </span>
                <span className="text-[11px] font-mono text-neutral-500 uppercase font-bold mt-1">
                  LoD Esperado
                </span>
              </div>
            </div>

            <div className="w-full text-left space-y-2 border-t border-neutral-200 pt-5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-500">Objetivo:</span>
                <span className="text-black font-bold">{current.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Rol:</span>
                <span className="text-black font-semibold">{current.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Etapa:</span>
                <span className="text-[#1832C7] font-bold">
                  {current.studyPhase}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
