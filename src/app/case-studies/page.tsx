import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { CaseStudiesListingClient } from "@/components/case-studies/CaseStudiesListingClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("case-studies", {
    canonical: "/case-studies",
    fallbackTitle: "Case Studies | PulsePlay Digital",
  });
}

export default function CaseStudiesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <CaseStudiesListingClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

