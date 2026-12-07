"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Calendar, Sparkles, X } from "lucide-react";

interface NewsItem {
  id: string;
  date: string;
  category: string;
  headline: string;
  brief: string;
  image: string;
  gallery: string[];
  details: string[];
  highlights: string[];
}

const NEWS_ITEMS: NewsItem[] = [
  {
    id: "intel-impact-2025",
    date: "FEBRERO 2026",
    category: "INTEL · RECONOCIMIENTO",
    headline: "OncoScan AI: Top 10 Nacional en «Acelerando México con IA» por Intel",
    brief:
      "Reconocimiento nacional de Intel Corporation entre los proyectos de salud con inteligencia artificial más prometedores de México.",
    image: "/news/intel-impact-1.jpg",
    gallery: ["/news/intel-impact-1.jpg", "/news/intel-impact-2.jpg"],
    details: [
      "Intel Corporation distinguió a OncoScan AI dentro del Top 10 Nacional del programa «Acelerando México con IA» (Intel Impact Award 2026) en Guadalajara, Jalisco.",
      "El proyecto fue reconocido por aplicar aprendizaje profundo (arquitectura ResNet-34) y visión por computadora para acelerar la evaluación temprana de riesgo oncológico en entornos de primer nivel.",
    ],
    highlights: ["Top 10 Nacional", "Intel Impact Award", "Guadalajara, Jal."],
  },
  {
    id: "cimat-supercomputing",
    date: "ENERO 2026",
    category: "CIMAT · INVESTIGACIÓN",
    headline: "OncoScan Binary v1.0: Supercómputo en el CIMAT Guanajuato",
    brief:
      "Entrenamiento y validación acelerada por CUDA en el clúster multinodo del Centro de Investigación en Matemáticas (CIMAT).",
    image: "/news/cimat-cluster.jpg",
    gallery: ["/news/cimat-cluster.jpg", "/news/cimat-lab.jpg"],
    details: [
      "OncoScan Binary v1.0 fue entrenado y optimizado en el Laboratorio de Supercómputo del CIMAT Guanajuato entre agosto de 2025 y enero de 2026 mediante GPUs NVIDIA y procesamiento acelerado por CUDA.",
      "Esta colaboración científica permitió concluir la prueba de concepto computacional y sentar las bases de inferencia ligera en dispositivos portátiles para clínicas rurales sin conectividad constante.",
    ],
    highlights: ["Clúster Multinodo CIMAT", "CUDA / GPUs NVIDIA", "Edge AI Clínico"],
  },
  {
    id: "itrasig-collaboration",
    date: "2026",
    category: "iTRASIG · COLABORACIÓN",
    headline: "Colaboración con iTRASIG: Validación Experimental de microARN",
    brief:
      "Trabajo conjunto en laboratorio para la caracterización analítica y validación de firmas moleculares en biofluidos humanos.",
    image: "/itrasig-oncoscan.jpg",
    gallery: ["/itrasig-oncoscan.jpg"],
    details: [
      "En colaboración con iTRASIG, OncoScan impulsa la fase de validación experimental en matriz biológica (plasma y suero humano) bajo estándares internacionales MIQE.",
      "Esta alianza fortalece la prueba de concepto analítica (TRL 3), evaluando estabilidad pre-analítica y calibración de referencia para el sensor óptico de puntos cuánticos.",
    ],
    highlights: ["Validación TRL 3", "Estándares MIQE", "Plasma y Suero"],
  },
  {
    id: "oncoscan-convergence",
    date: "2026",
    category: "ONCOSCAN · HEALTHTECH",
    headline: "OncoScan: Convergencia de IA y Biotecnología contra el Diagnóstico Tardío",
    brief:
      "Evolución desde modelos de visión artificial hacia una plataforma compacta de análisis molecular en el punto de atención.",
    image: "/news/oncoscan-ai.png",
    gallery: ["/news/oncoscan-ai.png"],
    details: [
      "Nacido como una iniciativa de detección temprana asistida por IA en imágenes médicas, OncoScan evolucionó para integrar cartuchos microfluídicos, espectrofotometría óptica de puntos cuánticos y cómputo embebido.",
      "Su objetivo es erradicar la barrera del diagnóstico tardío en México, llevando pruebas preventivas confiables y sin fricción desde el laboratorio hasta clínicas y hogares.",
    ],
    highlights: ["Punto de Atención", "Microfluidos + Óptica", "Detección Temprana"],
  },
];

export function NewsSection() {
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);

  return (
    <section
      id="noticias"
      className="relative py-28 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FBFBFD] text-black z-20 border-t border-neutral-200 overflow-visible"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header (Replicated Evior Tech Hub editorial layout in Light Mode) */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 sm:mb-20 gap-8 border-b border-neutral-200 pb-10">
          <div>
            <span className="text-xs font-mono text-[#1832C7] font-bold mb-4 inline-flex items-center gap-2 tracking-[0.18em] uppercase">
              <span className="w-2 h-2 bg-[#1832C7] rounded-full animate-pulse" />
              NOTICIAS Y HITOS
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-neutral-950 leading-[1.06]">
              Noticias y{" "}
              <span className="bg-gradient-to-r from-[#1832C7] via-[#0052FF] to-[#06B6D4] bg-clip-text text-transparent">
                Colaboraciones
              </span>
            </h2>
          </div>

          <div className="md:max-w-md space-y-2">
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
              Reconocimientos, investigación en supercómputo y alianzas
              científicas que respaldan el desarrollo de OncoScan en México.
            </p>
            <p className="text-xs font-mono text-neutral-400">
              Haz clic en cualquier noticia para abrir el detalle completo.
            </p>
          </div>
        </div>

        {/* News Items List (Brief Rows -> Opens Floating Modal on Click) */}
        <div className="flex flex-col">
          {NEWS_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-40px" }}
              onClick={() => setSelectedItem(item)}
              className="group relative grid grid-cols-1 lg:grid-cols-[170px_1fr_340px] gap-6 lg:gap-8 py-10 sm:py-12 border-b border-neutral-200 items-center hover:bg-white transition-all duration-300 rounded-3xl px-4 sm:px-6 lg:px-8 cursor-pointer"
            >
              {/* Date Column */}
              <div>
                <span className="font-mono text-xs font-semibold text-neutral-400 tracking-wider uppercase">
                  {item.date}
                </span>
              </div>

              {/* Brief Content Column */}
              <div className="space-y-3 pr-0 lg:pr-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[10px] font-mono font-bold tracking-[0.14em] text-[#1832C7] uppercase bg-[#1832C7]/[0.08] border border-[#1832C7]/15 px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-neutral-950 group-hover:text-[#1832C7] transition-colors leading-snug tracking-tight">
                  {item.headline}
                </h3>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed line-clamp-2">
                  {item.brief}
                </p>

                <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 group-hover:text-[#1832C7] transition-colors">
                  <span>Leer noticia completa</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Photo Thumbnail Column */}
              <div className="relative h-52 sm:h-56 lg:h-48 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-xs">
                <Image
                  src={item.image}
                  alt={item.headline}
                  fill
                  unoptimized
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Floating Overlay Modal on Click */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 flex items-center justify-center z-[100] p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/55 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl max-h-[88vh] bg-white border border-neutral-200 rounded-[28px] shadow-2xl overflow-hidden flex flex-col z-10"
            >
              <div className="relative h-60 sm:h-72 shrink-0 bg-neutral-100">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.headline}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Cerrar noticia"
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 hover:bg-white text-neutral-900 shadow-md transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-7 sm:p-9 overflow-y-auto space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#1832C7] uppercase">
                    <Sparkles className="w-3.5 h-3.5" />
                    {selectedItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-neutral-500">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedItem.date}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 leading-snug tracking-tight">
                  {selectedItem.headline}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {selectedItem.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F5F5F7] border border-neutral-200 text-[11px] font-mono font-semibold text-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-3.5 text-sm sm:text-base text-neutral-700 leading-relaxed pt-1">
                  {selectedItem.details.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {selectedItem.gallery.length > 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
                    {selectedItem.gallery.map((imgSrc, i) => (
                      <div
                        key={i}
                        className="relative h-40 rounded-2xl overflow-hidden border border-neutral-200"
                      >
                        <Image
                          src={imgSrc}
                          alt={`${selectedItem.headline} ${i + 1}`}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
