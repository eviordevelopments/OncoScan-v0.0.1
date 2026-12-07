"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck, X } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-neutral-200 bg-[#F5F5F7] text-neutral-600 text-sm sm:text-base font-mono py-16 px-4 sm:px-6 lg:px-8">
      {/* Soft Blue Gradient concentrated at the bottom of the Footer */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 z-0"
        style={{
          background:
            "linear-gradient(to top, rgba(24, 50, 199, 0.16) 0%, rgba(0, 82, 255, 0.08) 45%, rgba(245, 245, 247, 0) 100%)",
        }}
      />
      {/* Luminous Blue Accent Line at the Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] z-20 bg-gradient-to-r from-[#1832C7] via-[#38BDF8] to-[#0052FF] shadow-[0_-2px_20px_rgba(0,82,255,0.75)]"
      />
      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4">
            {/* NeuralHack Official Logotype - Direct, Crisp, High-res */}
            <div className="flex items-center">
              <a href="#" aria-label="NeuralHack Health Technologies" className="inline-block group">
                <Image
                  src="/NeuralHack-logotype.png"
                  alt="NeuralHack Health Technologies"
                  width={340}
                  height={80}
                  unoptimized
                  className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform group-hover:scale-[1.02]"
                  priority
                />
              </a>
            </div>

            <p className="text-sm sm:text-base text-neutral-500 font-sans leading-relaxed max-w-md">
              Desarrollamos tecnología médica de precisión aplicada a la salud preventiva. Investigación e ingeniería con corazón mexicano.
            </p>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-500">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Investigación Experimental · TRL 3</span>
            </div>
          </div>

          <div>
            <h4 className="text-black font-bold text-xs sm:text-sm mb-4 tracking-[0.14em] uppercase">PLATAFORMA</h4>
            <ul className="space-y-2.5 text-sm font-sans">
              {[
                { label: "Inicio", href: "/#hero-experience" },
                { label: "Panorama en México", href: "/#panorama-epidemiologico" },
                { label: "Misión y Visión", href: "/#mission-vision" },
                { label: "OncoScan 1", href: "/#hardware-closer-look-container" },
                { label: "Ingeniería de Precisión", href: "/#exploded-systems" },
                { label: "Experiencia Fluida", href: "/#experience" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-neutral-600 hover:text-[#1832C7] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 text-[#1832C7]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-black font-bold text-xs sm:text-sm mb-4 tracking-[0.14em] uppercase">CIENCIA E IMPACTO</h4>
            <ul className="space-y-2.5 text-sm font-sans">
              {[
                { label: "Perfiles y Segmentos", href: "/#perfiles-oncoscan" },
                { label: "Evidencia Experimental", href: "/#clinical-validation" },
                { label: "Primera Cohorte", href: "/#community-impact" },
                { label: "Escalabilidad y Regulación", href: "/#business-architecture" },
                { label: "Fundador y Propósito", href: "/#founder-governance" },
                { label: "Noticias y Alianzas", href: "/#noticias" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-neutral-600 hover:text-[#1832C7] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 text-[#1832C7]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-black font-bold text-xs sm:text-sm mb-4 tracking-[0.14em] uppercase">CONTACTO</h4>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <a
                  href="tel:+524623071972"
                  className="group inline-flex items-center gap-2 text-neutral-600 hover:text-[#1832C7] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1832C7] transition-colors shrink-0" />
                  <span className="whitespace-nowrap">+52 462 307 1972</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 text-[#1832C7] shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:a01353042@tec.mx"
                  className="group inline-flex items-center gap-2 text-neutral-600 hover:text-[#1832C7] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1832C7] transition-colors shrink-0" />
                  <span className="break-all">a01353042@tec.mx</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 text-[#1832C7] shrink-0" />
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-neutral-500 pt-1 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>Irapuato, Gto., México</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimer (Mandatory clinical disclaimer) */}
        <div className="p-5 rounded-2xl bg-white border border-neutral-200/80 text-xs sm:text-sm text-neutral-500 leading-relaxed font-sans shadow-sm">
          <p>
            <strong className="text-black font-mono">Aviso Clínico y Regulatorio:</strong> OncoScan 1 es un dispositivo médico de diagnóstico in vitro (IVD) actualmente en fase de investigación y desarrollo experimental (Nivel TRL 3 — Prueba de Concepto). Este sitio web tiene fines estrictamente informativos, académicos y demostrativos sobre el avance de nuestra investigación tecnológica. El dispositivo no cuenta aún con Registro Sanitario ante COFEPRIS, no se encuentra en comercialización ni está autorizado para diagnóstico clínico, toma de decisiones médicas o sustitución de estudios de laboratorio confirmatorios. Cualquier protocolo clínico futuro estará sujeto a aprobación previa de un Comité de Ética en Investigación (CEI) y a la normativa sanitaria vigente en México.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-neutral-200 text-neutral-500 text-xs sm:text-sm">
          <div>
            &copy; {currentYear} NeuralHack Health Technologies / OncoScan. Todos los derechos reservados.
          </div>
          <div>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex items-center gap-1.5 font-semibold text-neutral-700 hover:text-[#1832C7] transition-colors cursor-pointer underline underline-offset-4 decoration-neutral-300 hover:decoration-[#1832C7]"
            >
              <ShieldCheck className="w-4 h-4 text-[#1832C7]" />
              <span>Aviso de Privacidad</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating LFPDPPP Privacy Notice Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-sans"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPrivacyOpen(false)}
              className="absolute inset-0 bg-black/55 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[86vh] rounded-[28px] bg-white border border-neutral-200 shadow-2xl overflow-hidden flex flex-col text-neutral-800"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 px-7 py-5 border-b border-neutral-200 bg-[#FAFBFD]">
                <h3 id="privacy-modal-title" className="text-xl sm:text-2xl font-extrabold text-neutral-950 tracking-tight">
                  Aviso de Privacidad
                </h3>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Cerrar Aviso de Privacidad"
                  className="p-2 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-200/70 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-7 overflow-y-auto space-y-5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                <p>
                  En cumplimiento con los principios de la{" "}
                  <strong className="text-neutral-900">
                    Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)
                  </strong>
                  , su Reglamento y los Lineamientos del Aviso de Privacidad vigentes en los Estados Unidos Mexicanos, se informa que{" "}
                  <strong className="text-neutral-900">OncoScan / NeuralHack Health Technologies</strong>{" "}
                  es una iniciativa de investigación académica y desarrollo tecnológico que{" "}
                  <strong className="text-neutral-900">
                    no constituye una empresa legalmente constituida ni cuenta con un domicilio fiscal constituido
                  </strong>{" "}
                  (ubicada únicamente como referencia geográfica en{" "}
                  <strong className="text-neutral-900">Irapuato, Guanajuato, México</strong>), siendo responsable del resguardo y protección de los datos personales que usted proporcione de forma voluntaria.
                </p>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-neutral-950 text-sm">1. Datos personales y datos sensibles de salud</h4>
                  <p>
                    Este sitio web tiene fines estrictamente informativos y académicos, y <strong>no recaba datos clínicos diagnósticos</strong>. En caso de que usted solicite contacto institucional o participe voluntariamente en futuras jornadas preventivas o protocolos de investigación aprobados por un Comité de Ética en Investigación (CEI), cualquier dato personal sensible relacionado con su estado de salud será recabado únicamente mediante <strong>consentimiento informado expreso y por escrito</strong>.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-neutral-950 text-sm">2. Finalidades del tratamiento y disociación</h4>
                  <p>
                    Los datos recabados se utilizarán exclusivamente para: (i) atender solicitudes de información, vinculación académica o alianzas institucionales; (ii) gestionar comunicaciones de pre-registro a protocolos exploratorios; y (iii) elaborar estadísticas epidemiológicas y de impacto comunitario mediante <strong>procesos estrictos de anonimización y disociación por folios</strong>, garantizando que ninguna persona sea identificable en reportes públicos o publicaciones.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-neutral-950 text-sm">3. Transferencia y medidas de seguridad</h4>
                  <p>
                    Sus datos personales no serán comercializados, cedidos ni transferidos a terceros ajenos sin su autorización expresa, salvo las excepciones previstas en el artículo 37 de la LFPDPPP. Implementamos medidas de seguridad administrativas, técnicas y físicas (incluyendo control de acceso, cifrado y disociación de identidad) para proteger su información contra daño, pérdida, alteración o uso no autorizado.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-neutral-950 text-sm">4. Derechos ARCO y revocación del consentimiento</h4>
                  <p>
                    Usted tiene derecho a <strong>Acceder, Rectificar, Cancelar u Oponerse (Derechos ARCO)</strong> al tratamiento de sus datos personales, así como a revocar en cualquier momento el consentimiento que haya otorgado o limitar su uso y divulgación, enviando una solicitud a través de los canales oficiales de contacto de OncoScan, la cual será atendida en los plazos establecidos por la LFPDPPP.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-neutral-200/80 text-xs text-neutral-600">
                  <strong className="text-neutral-900">Actualizaciones:</strong> Cualquier modificación al presente Aviso de Privacidad será publicada en este mismo apartado del portal oficial de OncoScan.
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-7 py-4 border-t border-neutral-200 bg-[#FAFBFD] flex justify-end">
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#1832C7] hover:bg-[#0052FF] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
