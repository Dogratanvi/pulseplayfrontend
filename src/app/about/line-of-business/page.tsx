import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { LineOfBusinessClient } from "@/components/about/LineOfBusinessClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("line of business", {
    canonical: "/about/line-of-business",
    fallbackTitle: "Lines of Business — Ventures & Platforms | PulsePlay Digital",
    fallbackDescription:
      "Explore the diverse portfolio of digital brands, creative studios, media platforms, and growth initiatives built under PulsePlay Digital — including Thrico, PulsePlay Films, Himalayas Digital, Pulse100x, PulsePlay Academy, and Thriving Communities.",
  });
}

export default function LineOfBusinessPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <LineOfBusinessClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

