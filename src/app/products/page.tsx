import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { ProductsListingClient } from "@/components/products/ProductsListingClient";

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <ProductsListingClient />
      </main>
      <Footer />
    </div>
  );
}

