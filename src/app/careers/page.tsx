import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { CareersClient } from "@/components/careers/CareersClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("functions", {
    canonical: "/careers",
    fallbackTitle: "Careers | PulsePlay Digital",
  });
}

export default function CareersPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <CareersClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

