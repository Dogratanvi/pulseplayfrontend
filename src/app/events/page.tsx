import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { EventsListingClient } from "@/components/events/EventsListingClient";

export default function EventsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <EventsListingClient />
      </main>
      <Footer />
    </div>
  );
}

