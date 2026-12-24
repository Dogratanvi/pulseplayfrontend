import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { AiPageClient } from "@/components/ai/AiPageClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("ai", {
    canonical: "/ai",
    fallbackTitle: "AI Solutions & Agentic Engineering | PulsePlay Digital",
  });
}

export default function AiPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiPageClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

