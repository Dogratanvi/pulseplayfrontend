import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { AiAgentsCopilotsClient } from "@/components/ai-services/AiAgentsCopilotsClient";

export const metadata: Metadata = {
  title: "AI Agents & Copilots | PulsePlay Digital",
  description:
    "White-label AI agents and copilots engineered to expand your agency's capabilities. Deliver intelligent automation, connected workflows, and scalable AI solutions under your brand.",
};

export default function AiAgentsCopilotsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiAgentsCopilotsClient />
      </main>
      <Footer />
    </div>
  );
}

