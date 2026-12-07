"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cpu, Factory, FileCheck2, FlaskConical, HeartHandshake, Lock, Repeat, Scale, ShieldCheck } from "lucide-react";

export function BusinessArchitectureSection() {
  const pillars = [
    {
      icon: <Cpu className="w-6 h-6 text-[#1832C7]" />,
      tag: "TECNOLOGÍA PROPIETARIA",
      title: "Tecnología Médica Disruptiva",
      description:
        "Combinamos múltiples ciencias para entregar un sistema único capaz de realizar procesos clínicos que tardarían meses de manera rápida y automática. Eliminamos la necesidad de infraestructura costosa, procesos logísticos y reactivos complejos de laboratorio central, reduciendo tiempos y costos por equipo.",
      spanClass: "md:col-span-6",
      featured: false,
    },
    {
      icon: <FlaskConical className="w-6 h-6 text-[#0052FF]" />,
      tag: "TALENTO Y DESARROLLO · I+D 100% MEXICANO",
      title: "Ciencia e ingeniería desarrolladas en México",
      description:
        "Investigación y desarrollo concebidos en México con rigor experimental validado bajo estándares internacionales, optimizados para las necesidades reales del sistema de salud latinoamericano.",
      spanClass: "md:col-span-6",
      featured: false,
    },
    {
      icon: <Factory className="w-6 h-6 text-cyan-600" />,
      tag: "MANUFACTURA Y CADENA DE SUMINISTRO · MODELO FABLESS REGIONAL",
      title: "Producción ligera sin fábricas propias",
      description:
        "Concentramos nuestro capital en investigación y protección de propiedad intelectual en proceso, proyectando el escalamiento mediante manufactura subcontratada (fabless) y proveeduría especializada en el corredor industrial del Bajío y Occidente.",
      spanClass: "md:col-span-6",
      featured: false,
    },
    {
      icon: <Repeat className="w-6 h-6 text-indigo-600" />,
      tag: "MODELO COMERCIAL · ACCESO RECURRENTE Y MULTISEGMENTO",
      title: "Ecosistema digital de salud 2P predictiva y preventiva",
      description:
        "Esquema de suscripción integrado en una plataforma digital para pacientes, familias y cuidadores, junto con reportes clínicos para consultorios, centros de salud, aseguradoras y empresas.",
      spanClass: "md:col-span-6",
      featured: false,
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-[#EF4444]" />,
      tag: "ENFOQUE HUMANO · CERTEZA Y ACOMPAÑAMIENTO",
      title: "Tecnología pensada para las personas y sus familias",
      description:
        "Entendemos lo difícil que es pasar por una situación de salud que pone en riesgo la vida y la economía de tus seres queridos. Nuestra experiencia elimina la fricción y los procesos burocráticos y administrativos, reduce la inversión y la incertidumbre, y brinda mayor esperanza y certeza para el paciente y su familia.",
      spanClass: "md:col-span-12",
      featured: true,
    },
  ];

  const regulatoryRoadmap = [
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#1832C7]" />,
      title: "COFEPRIS · Registro Sanitario IVD",
      description:
        "Ruta regulatoria trazada desde el diseño para clasificación como dispositivo médico de diagnóstico in vitro y cumplimiento sanitario nacional.",
    },
    {
      icon: <FileCheck2 className="w-4 h-4 text-[#0052FF]" />,
      title: "NOM-241-SSA1-2025 · Buenas Prácticas",
      description:
        "Documentación de ingeniería y control de procesos estructurados para futura manufactura bajo normativa mexicana vigente.",
    },
    {
      icon: <Scale className="w-4 h-4 text-cyan-600" />,
      title: "ISO 13485 & ISO 14971 · Calidad y Riesgo",
      description:
        "Desarrollo del sistema bajo principios internacionales de gestión de calidad médica y mitigación de riesgos desde etapa temprana.",
    },
    {
      icon: <Lock className="w-4 h-4 text-emerald-600" />,
      title: "LFPDPPP · Datos Sensibles de Salud",
      description:
        "Arquitectura de privacidad y consentimiento informado diseñada conforme a la legislación vigente de protección de datos biomédicos en México.",
    },
  ];

  return (
    <section
      id="business-architecture"
      className="relative py-28 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#F5F5F7] text-black z-20 border-t border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl mb-14 space-y-4"
        >
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold tracking-wider text-[#1832C7] uppercase">
            <ShieldCheck className="w-4 h-4" />
            ARQUITECTURA DE NEGOCIO · ESCALABILIDAD
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-black leading-tight">
            Ciencia mexicana diseñada para escalar.
          </h2>
          <p className="text-base sm:text-xl text-neutral-600 leading-relaxed">
            Un modelo ligero en activos que une biotecnología de vanguardia con
            manufactura regional estratégica y acceso recurrente para todo el
            ecosistema de salud.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {pillars.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`${p.spanClass} rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between ${
                p.featured
                  ? "bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#0B0F19] text-white border border-white/10 shadow-[0_20px_50px_rgba(6,9,17,0.18)]"
                  : "bg-white text-black border border-neutral-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.06)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span
                    className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                      p.featured ? "text-blue-300" : "text-neutral-500"
                    }`}
                  >
                    {p.tag}
                  </span>
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                      p.featured
                        ? "bg-white/10 border border-white/15"
                        : "bg-[#F5F5F7]"
                    }`}
                  >
                    {p.icon}
                  </div>
                </div>
                <h3
                  className={`text-xl sm:text-2xl font-extrabold mb-3 tracking-tight ${
                    p.featured ? "text-white" : "text-black"
                  }`}
                >
                  {p.title}
                </h3>
                <p
                  className={`text-sm sm:text-[15px] leading-relaxed ${
                    p.featured ? "text-neutral-300 max-w-4xl" : "text-neutral-600"
                  }`}
                >
                  {p.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact Minimalist Regulatory & Quality Roadmap Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/80 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs sm:text-sm font-bold tracking-tight text-neutral-900">
                Hoja de Ruta Regulatoria y de Calidad
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1832C7]/10 border border-[#1832C7]/20 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#1832C7]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1832C7]" />
                EN ALINEACIÓN · PRÓXIMOS HITOS
              </span>
            </div>

            {/* Institutional Alignment Logos: COFEPRIS, OMS & UN ODS 3 */}
            <div className="flex flex-wrap items-center gap-3.5">
              <div className="h-20 px-5 rounded-2xl bg-white border border-neutral-200/90 flex items-center justify-center shadow-xs">
                <Image
                  src="/logo-cofepris.png"
                  alt="COFEPRIS — Comisión Federal para la Protección contra Riesgos Sanitarios"
                  width={180}
                  height={56}
                  unoptimized
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div className="h-20 px-5 rounded-2xl bg-white border border-neutral-200/90 flex items-center justify-center shadow-xs">
                <Image
                  src="/logo-oms.webp"
                  alt="Organización Mundial de la Salud (OMS)"
                  width={180}
                  height={56}
                  unoptimized
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div className="h-20 px-3 rounded-2xl bg-white border border-neutral-200/90 flex items-center justify-center shadow-xs">
                <Image
                  src="/S_SDG_Icons_Inverted_Transparent_WEB-03.png"
                  alt="ODS 3 — Salud y Bienestar (ONU)"
                  width={76}
                  height={76}
                  unoptimized
                  className="h-[72px] w-[72px] object-contain"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {regulatoryRoadmap.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/80 border border-neutral-200/90 p-5 space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#F5F5F7] flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <h4 className="text-xs font-extrabold text-neutral-950 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
