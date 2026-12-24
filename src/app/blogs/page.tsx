import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { BlogsListingClient } from "@/components/blogs/BlogsListingClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("blog", {
    canonical: "/blogs",
    fallbackTitle: "Blogs & Insights | PulsePlay Digital",
  });
}

export default function BlogsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <BlogsListingClient />
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

