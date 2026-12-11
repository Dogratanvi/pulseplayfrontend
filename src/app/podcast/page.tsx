import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { PodcastClient } from "@/components/podcast/PodcastClient";

export const metadata: Metadata = {
  title: "Podcast | PulsePlay Digital",
  description:
    "Discover conversations with founders, creators, and industry leaders sharing their journeys, insights, and perspectives on business, technology, and the ideas shaping tomorrow.",
};

export default function PodcastPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <PodcastClient />
      </main>
      <Footer />
    </div>
  );
}

