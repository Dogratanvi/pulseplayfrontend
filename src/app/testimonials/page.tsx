import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { TestimonialsListingClient } from "@/components/testimonials/TestimonialsListingClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("testimonials", {
    canonical: "/testimonials",
    fallbackTitle: "Client Testimonials | PulsePlay Digital",
  });
}

export default function TestimonialsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <TestimonialsListingClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}
