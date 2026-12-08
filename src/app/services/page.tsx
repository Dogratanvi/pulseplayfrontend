import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { ServicesLandingClient } from "@/components/services/ServicesLandingClient";

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <ServicesLandingClient />
      </main>
      <Footer />
    </div>
  );
}

