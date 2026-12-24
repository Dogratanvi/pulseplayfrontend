import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { ProductsListingClient } from "@/components/products/ProductsListingClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("products", {
    canonical: "/products",
    fallbackTitle: "Products | PulsePlay Digital",
  });
}

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <ProductsListingClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

