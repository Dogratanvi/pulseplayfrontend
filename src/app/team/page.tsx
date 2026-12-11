import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { TeamListingClient } from "@/components/team/TeamListingClient";

export default function TeamPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <TeamListingClient />
      </main>
      <Footer />
    </div>
  );
}

