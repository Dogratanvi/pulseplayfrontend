import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { PodcastClient } from "@/components/podcast/PodcastClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("podcast", {
    canonical: "/podcast",
    fallbackTitle: "Podcast | PulsePlay Digital",
    fallbackDescription:
      "Discover conversations with founders, creators, and industry leaders sharing their journeys, insights, and perspectives on business, technology, and the ideas shaping tomorrow.",
  });
}

export default function PodcastPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <PodcastClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

