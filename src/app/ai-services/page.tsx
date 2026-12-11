import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { AiServicesClient } from "@/components/ai-services/AiServicesClient";

export const metadata: Metadata = {
  title: "AI Services | PulsePlay Digital",
  description:
    "We build intelligent AI agents, automate complex workflows, and develop custom AI-powered software that helps businesses operate smarter, innovate faster, and achieve measurable growth.",
};

export default function AiServicesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiServicesClient />
      </main>
      <Footer />
    </div>
  );
}

