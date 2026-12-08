import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CareersClient } from "@/components/careers/CareersClient";

export default function CareersPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <CareersClient />
      </main>
      <Footer />
    </div>
  );
}

