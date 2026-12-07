import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BlogsListingClient } from "@/components/blogs/BlogsListingClient";

export default function BlogsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <BlogsListingClient />
      </main>
      <Footer />
    </div>
  );
}

