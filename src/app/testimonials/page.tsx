import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { TestimonialsListingClient } from "@/components/testimonials/TestimonialsListingClient";

export default function TestimonialsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <TestimonialsListingClient />
      </main>
      <Footer />
    </div>
  );
}
