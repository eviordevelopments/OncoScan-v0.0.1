"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { X, ArrowRight, ChevronDown, HeartPulse } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOnDarkBg, setIsOnDarkBg] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [impactToggleOpen, setImpactToggleOpen] = useState(false);
  const headerWrapperRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 30);
  });

  // Automatically detect if the section behind the transparent header is dark or light
  useEffect(() => {
    let rafId = 0;

    const getRgbLuminance = (colorStr: string): { lum: number; alpha: number } | null => {
      const match = colorStr.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?\s*\)/i);
      if (!match) return null;
      const r = Number(match[1]);
      const g = Number(match[2]);
      const b = Number(match[3]);
      const alpha = match[4] !== undefined ? Number(match[4]) : 1;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return { lum, alpha };
    };

    const detectBackground = () => {
      const x = Math.floor(window.innerWidth / 2);
      const y = 48;
      const elements = document.elementsFromPoint(x, y);
      const wrapper = headerWrapperRef.current;

      for (const el of elements) {
        if (wrapper && (el === wrapper || wrapper.contains(el))) continue;
        if (el.tagName === "CANVAS" || el.tagName === "SVG") continue;

        const style = window.getComputedStyle(el);

        // 1. Check solid background-color
        const bgParsed = getRgbLuminance(style.backgroundColor);
        if (bgParsed && bgParsed.alpha > 0.25) {
          setIsOnDarkBg(bgParsed.lum < 0.45);
          return;
        }

        // 2. Check CSS gradient background-image (e.g. Tailwind bg-gradient-to-*)
        if (style.backgroundImage && style.backgroundImage.includes("gradient")) {
          const gradParsed = getRgbLuminance(style.backgroundImage);
          if (gradParsed && gradParsed.alpha > 0.25) {
            setIsOnDarkBg(gradParsed.lum < 0.45);
            return;
          }
        }
      }

      setIsOnDarkBg(false);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        detectBackground();
      });
    };

    detectBackground();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  const isMainPage = pathname === "/" || pathname?.startsWith("/oncoscan");

  // Keep only "Impacto" (with its slide-down toggle "Prevención y detección") in the nav
  const navLinks = [
    { label: "Impacto", href: "/impacto", hasImpactToggle: true },
  ];

  return (
    <div ref={headerWrapperRef} className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      {/* 1. TOP BANNER (OncoScan Palette: Obsidian Black, Royal Blue & Crimson Red) */}
      {bannerVisible && (
        <motion.aside
          initial={false}
          animate={{
            height: isScrolled ? 0 : "auto",
            opacity: isScrolled ? 0 : 1,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden bg-[#060911]/95 backdrop-blur-xl text-white border-b border-white/10 text-xs sm:text-sm font-mono tracking-tight pointer-events-auto"
        >
          <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF4444] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-to-r from-[#0052FF] to-[#EF4444]"></span>
              </span>
              <span className="font-bold uppercase tracking-wider bg-blue-500/15 px-2.5 py-0.5 rounded-md border border-blue-400/30 text-[11px] sm:text-xs text-blue-300">
                ONCOSCAN GEN-1
              </span>
              <span className="text-white/95 font-medium hidden md:inline">
                Detección molecular temprana mediante microfluidos y microARN.
              </span>
              <span className="text-neutral-400 font-normal hidden sm:inline">
                Protocolo Clínico ONCO-1 Abierto.
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/protocolo-onco-1"
                className="group inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1832C7] hover:bg-[#0052FF] text-white font-semibold border border-white/15 transition-all text-xs shadow-sm"
              >
                <span>Pre-registro Estudio Clínico</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                onClick={() => setBannerVisible(false)}
                aria-label="Cerrar anuncio"
                className="text-neutral-400 hover:text-white p-1 transition-colors rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.aside>
      )}

      {/* 2. FLOATING ULTRAHUMAN CAPSULE HEADER (Light Glass Default) */}
      <div className="w-full px-3.5 sm:px-6 transition-all duration-300 pointer-events-none">
        <motion.header
          initial={false}
          animate={{
            marginTop: bannerVisible && !isScrolled ? 14 : 16,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto w-full max-w-[1200px] h-[58px] sm:h-[64px] rounded-full backdrop-blur-md backdrop-saturate-150 px-4 sm:px-8 pointer-events-auto flex items-center transition-all duration-300 ${
            isOnDarkBg
              ? "bg-white/10 hover:bg-white/15 text-white border border-white/15 ring-1 ring-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.28)]"
              : "bg-white/10 hover:bg-white/20 text-black border border-white/25 ring-1 ring-black/[0.03] shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
          }`}
        >
          {/* 3-Column Grid: 1fr | auto | 1fr -> Mathematical Dead Center Isologo */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full">
            {/* Left Column: 2-line Hamburger Menu + Impacto Toggle */}
            <div className="flex items-center gap-4 sm:gap-7 justify-self-start">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
                className={`p-2 -ml-1.5 transition-colors rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                  isOnDarkBg
                    ? "text-white hover:text-white hover:bg-white/10"
                    : "text-neutral-900 hover:text-black hover:bg-black/5"
                }`}
              >
                {mobileMenuOpen ? (
                  <X className={`w-5 h-5 ${isOnDarkBg ? "text-white" : "text-neutral-900"}`} />
                ) : (
                  <div className="w-[17px] h-[9px] flex flex-col justify-between" aria-hidden="true">
                    <span className={`w-full h-[1.5px] rounded-full transition-colors duration-300 ${isOnDarkBg ? "bg-white" : "bg-neutral-900"}`} />
                    <span className={`w-full h-[1.5px] rounded-full transition-colors duration-300 ${isOnDarkBg ? "bg-white" : "bg-neutral-900"}`} />
                  </div>
                )}
              </button>

              {/* Desktop Nav Links — Only Impacto */}
              <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
                {navLinks.map((link) => (
                  <div
                    key={link.href}
                    className="relative py-2 -my-2"
                    onMouseEnter={() => setImpactToggleOpen(true)}
                    onMouseLeave={() => setImpactToggleOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setImpactToggleOpen(!impactToggleOpen)}
                      className={`inline-flex items-center gap-1 relative text-[13px] tracking-[-0.26px] transition-colors whitespace-nowrap py-1 cursor-pointer focus:outline-none font-semibold ${
                        isOnDarkBg
                          ? "text-white/90 hover:text-white"
                          : "text-neutral-900 hover:text-[#1832C7]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          impactToggleOpen
                            ? isOnDarkBg
                              ? "rotate-180 text-[#38BDF8]"
                              : "rotate-180 text-[#0052FF]"
                            : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {impactToggleOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 top-full mt-2 w-64 rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_36px_rgba(6,9,17,0.12)] p-1.5 text-black z-50 overflow-hidden"
                        >
                          <Link
                            href="/impacto"
                            onClick={() => setImpactToggleOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1832C7]/[0.06] transition-colors group"
                          >
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1832C7] to-[#0052FF] text-white flex items-center justify-center shrink-0">
                              <HeartPulse className="w-4 h-4" />
                            </span>
                            <div className="text-left">
                              <span className="block text-[13px] font-semibold text-[#060911] group-hover:text-[#1832C7] transition-colors">
                                Prevención y detección
                              </span>
                              <span className="block text-[11px] text-neutral-500">
                                Cohorte Guanajuato · 20 Nov
                              </span>
                            </div>
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>
            </div>

            {/* Center Column: ONCOSCAN Title (Blue & Red) at Hero -> Morphs to Isologo on scroll */}
            <div className="flex items-center justify-center justify-self-center px-2">
              <Link
                href="/"
                className="flex items-center justify-center group focus:outline-none h-[34px] sm:h-[38px]"
                aria-label="OncoScan Inicio"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMainPage && !isScrolled ? (
                    <motion.span
                      key="oncoscan-wordmark"
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="text-lg sm:text-xl font-light tracking-[0.22em] uppercase leading-none select-none flex items-center"
                    >
                      <span className="text-[#1832C7]">ONCO</span>
                      <span className="text-[#EF4444]">SCAN</span>
                    </motion.span>
                  ) : (
                    <motion.div
                      key="oncoscan-isologo"
                      initial={{ opacity: 0, y: 6, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.92 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="h-[34px] sm:h-[38px] w-auto flex items-center justify-center group-hover:scale-105 transition-transform"
                    >
                      <Image
                        src="/oncoscan.png"
                        alt="OncoScan Isologo"
                        width={194}
                        height={176}
                        className="h-full w-auto object-contain"
                        unoptimized
                        priority
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            </div>

            {/* Right Column: MX Pill + Solicitar Kit CTA */}
            <div className="flex items-center justify-end gap-3 sm:gap-4 justify-self-end">
              <div
                className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold transition-colors duration-300 ${
                  isOnDarkBg
                    ? "bg-white/10 border border-white/20 text-white"
                    : "bg-black/[0.05] border border-black/10 text-neutral-800"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isOnDarkBg ? "bg-[#38BDF8]" : "bg-[#1832C7]"}`} />
                <span>MX</span>
              </div>

              <Link
                href={isMainPage ? "#hardware-closer-look-container" : "/#hardware-closer-look-container"}
                className="px-5 py-2 sm:px-6 sm:py-2 rounded-full text-xs sm:text-[13px] active:scale-[0.98] transition-all duration-200 shrink-0 whitespace-nowrap bg-[#1832C7] hover:bg-[#0052FF] text-white font-semibold shadow-sm"
              >
                Explorar OncoScan 1
              </Link>
            </div>
          </div>
        </motion.header>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`pointer-events-auto mx-4 sm:mx-auto mt-3 rounded-3xl backdrop-blur-2xl p-6 shadow-2xl space-y-4 max-w-md w-full transition-colors duration-300 ${
              isOnDarkBg
                ? "bg-[#0B0F1A]/85 border border-white/15 ring-1 ring-white/10 text-white"
                : "bg-white/75 border border-white/50 ring-1 ring-black/5 text-black"
            }`}
          >
            <div className={`flex items-center justify-between pb-3 border-b ${isOnDarkBg ? "border-white/10" : "border-black/10"}`}>
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <Image
                  src="/oncoscan.png"
                  alt="OncoScan"
                  width={28}
                  height={25}
                  className="h-6 w-auto object-contain"
                />
                <span className="font-bold text-sm tracking-tight">OncoScan</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className={`p-1 rounded-full transition-colors ${
                  isOnDarkBg
                    ? "text-neutral-400 hover:text-white hover:bg-white/10"
                    : "text-neutral-600 hover:text-black hover:bg-black/5"
                }`}
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setImpactToggleOpen(!impactToggleOpen)}
                  className={`w-full flex items-center justify-between text-sm font-medium py-2.5 px-3.5 rounded-xl transition-colors ${
                    isOnDarkBg
                      ? "text-white/90 hover:text-white hover:bg-white/10"
                      : "text-neutral-800 hover:text-black hover:bg-black/5"
                  }`}
                >
                  <span>Impacto</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      impactToggleOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {impactToggleOpen && (
                  <Link
                    href="/impacto"
                    onClick={() => {
                      setImpactToggleOpen(false);
                      setMobileMenuOpen(false);
                    }}
                    className={`block ml-4 py-2 px-3.5 rounded-xl text-xs font-semibold ${
                      isOnDarkBg
                        ? "bg-blue-500/20 text-blue-300"
                        : "bg-[#1832C7]/10 text-[#1832C7]"
                    }`}
                  >
                    ↳ Prevención y detección (Cohorte Guanajuato)
                  </Link>
                )}
              </div>
            </div>

            <div className={`pt-3 border-t ${isOnDarkBg ? "border-white/10" : "border-black/10"}`}>
              <Link
                href={isMainPage ? "#hardware-closer-look-container" : "/#hardware-closer-look-container"}
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#1832C7] hover:bg-[#0052FF] transition-colors shadow-sm"
              >
                Explorar OncoScan 1
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
