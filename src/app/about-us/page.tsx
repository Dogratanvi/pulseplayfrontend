import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { AboutUsClient } from "@/components/about/AboutUsClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("about us", {
    canonical: "/about-us",
    fallbackTitle: "About Us | PulsePlay Digital",
    fallbackDescription:
      "We imagine what's next and build what moves you forward. Discover PulsePlay Digital's values, functions, SAMRAF Digital Framework, and journey.",
  });
}

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AboutUsClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

