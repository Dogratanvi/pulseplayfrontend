import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { AdvisorsListingClient } from "@/components/advisors/AdvisorsListingClient";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("advisor", {
    canonical: "/about-us/advisors",
    fallbackTitle: "PulsePlay Digital | Global Advisors & Mentors",
    fallbackDescription:
      "PulsePlay Digital global advisors & mentors to advise team on strategies for global expansion, digital & tech - services and offerings to clients.",
  });
}

export default function AdvisorsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto flex min-h-[60vh] max-w-[1440px] items-center justify-center px-6 md:px-10">
              <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
            </div>
          }
        >
          <AdvisorsListingClient />
        </Suspense>
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

