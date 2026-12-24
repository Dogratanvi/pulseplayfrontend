import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { EventsListingClient } from "@/components/events/EventsListingClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("events", {
    canonical: "/events",
    fallbackTitle: "Events | PulsePlay Digital",
  });
}

export default function EventsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <EventsListingClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

