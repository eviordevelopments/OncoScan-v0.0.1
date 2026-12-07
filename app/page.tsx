import { Header } from "@/components/Header";
import { UnifiedHeroExperience } from "@/components/UnifiedHeroExperience";
import { ProblemStatementSection } from "@/components/ProblemStatementSection";
import { BloodVisionHeroAnimation } from "@/components/BloodVisionHeroAnimation";
import { MissionVisionSection } from "@/components/MissionVisionSection";
import { HardwareCloserLook } from "@/components/HardwareCloserLook";
import { ExplodedSystemsShowcase } from "@/components/ExplodedSystemsShowcase";
import { SeamlessDiagnosticExperience } from "@/components/SeamlessDiagnosticExperience";
import { OncoScanProfilesCarousel } from "@/components/OncoScanProfilesCarousel";
import { ClinicalValidation } from "@/components/ClinicalValidation";
import { CommunityImpactSection } from "@/components/CommunityImpactSection";
import { BusinessArchitectureSection } from "@/components/BusinessArchitectureSection";
import { FounderGovernanceSection } from "@/components/FounderGovernanceSection";
import { NewsSection } from "@/components/NewsSection";
import { PartnersCarouselSection } from "@/components/PartnersCarouselSection";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OncoScan — Detección Molecular de Cáncer & Microfluidos Edge AI",
  description:
    "Diagnóstico molecular temprano en tiempo real. Fusión de cartuchos microfluídicos, perfiles de microARN circulante e inferencia de Inteligencia Artificial perimetral en 8.4 ms.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FBFBFD] text-black selection:bg-cyan-500/20 selection:text-black flex flex-col">
      <Header />

      {/* Main OncoScan Experience */}
      <main className="flex-1 w-full">
        {/* Unified Hero + 3D MicroRNA Experience */}
        <UnifiedHeroExperience />

        {/* Epidemiological Reality in Mexico (INEGI, INCan, GLOBOCAN) */}
        <ProblemStatementSection />

        {/* Exact Ultrahuman Blood Vision 3D Spline Hero Animation */}
        <BloodVisionHeroAnimation />

        {/* Neuralink-style Minimalist Mission & Vision with Alternating Sides */}
        <MissionVisionSection />

        {/* Dark Hardware Section (Neuralink N1 style closer look) */}
        <HardwareCloserLook />

        {/* Neuralink "Surgical robot" style 3-Layer Exploded Systems Architecture */}
        <ExplodedSystemsShowcase />

        {/* Neuralink "A seamless BCI experience" style Video Section */}
        <SeamlessDiagnosticExperience />

        {/* Ultrahuman "PRO beyond measure" style Profiles & Targets Carousel */}
        <OncoScanProfilesCarousel />

        {/* Clinical Evidence & Validation Benchmarks */}
        <ClinicalValidation />

        {/* Real Community Impact & Field Traction (UMAPS Loza de los Padres) */}
        <CommunityImpactSection />

        {/* Business Architecture & Competitive Advantage (Fabless, Zero-CAPEX, Edge AI) */}
        <BusinessArchitectureSection />

        {/* Founder Technical Leadership & Transparent Bioethical Governance */}
        <FounderGovernanceSection />

        {/* News, Intel Impact Award, CIMAT Research & iTRASIG Collaboration */}
        <NewsSection />

        {/* Academic, Clinical & Validation Ecosystem */}
        <PartnersCarouselSection />
      </main>

      <Footer />
    </div>
  );
}
