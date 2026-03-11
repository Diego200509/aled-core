import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import MissionVision from "@/components/sections/MissionVision";
import TechCarousel from "@/components/sections/TechCarousel";
import ServicesPreview from "@/components/sections/ServicesPreview";
import ProjectsPreview from "@/components/sections/ProjectsPreview";
import WhyUs from "@/components/sections/WhyUs";
import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Aled Core — Soluciones de Software Empresarial",
  description:
    "Desarrollamos aplicaciones web, móviles y APIs de alto rendimiento para empresas que buscan crecer con tecnología sólida.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <MissionVision />
      <TechCarousel />
      <ServicesPreview />
      <ProjectsPreview />
      <WhyUs />
      <TeamSection />
      <ContactSection />
    </>
  );
}
