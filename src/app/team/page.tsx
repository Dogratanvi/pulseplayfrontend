import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { TeamListingClient } from "@/components/team/TeamListingClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("team", {
    canonical: "/team",
    fallbackTitle: "Our Team | PulsePlay Digital",
  });
}

export default function TeamPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <TeamListingClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

