import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { AiPageClient } from "@/components/ai/AiPageClient";

export default function AiPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <AiPageClient />
      </main>
      <Footer />
    </div>
  );
}

