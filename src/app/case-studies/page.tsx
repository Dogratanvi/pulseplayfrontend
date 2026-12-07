import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CaseStudiesListingClient } from "@/components/case-studies/CaseStudiesListingClient";

export default function CaseStudiesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <CaseStudiesListingClient />
      </main>
      <Footer />
    </div>
  );
}

