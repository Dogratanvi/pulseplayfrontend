import { Header } from "@/components/home/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";
import { KpiSection } from "@/components/home/KpiSection";
import { ImagineSection } from "@/components/home/ImagineSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { AiCapabilitySection } from "@/components/home/AiCapabilitySection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { TestimonialsAndInsights } from "@/components/home/TestimonialsAndInsights";
import { TeamSection } from "@/components/home/TeamSection";
import { ContactAndFaqSection } from "@/components/home/ContactAndFaqSection";
import { Footer } from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <ClientsMarquee />
        <KpiSection />
        <ImagineSection />
        <ProductsSection />
        <AiCapabilitySection />
        <ServicesSection />
        <CaseStudiesSection />
        <TestimonialsAndInsights />
        <TeamSection />
        <ContactAndFaqSection />
      </main>
      <Footer />
    </div>
  );
}
