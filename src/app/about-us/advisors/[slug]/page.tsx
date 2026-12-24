import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { AdvisorDetailClient } from "@/components/advisors/AdvisorDetailClient";
import { findFallbackAdvisorBySlug } from "@/lib/advisors";
import { stripHtml } from "@/lib/media";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fallback = findFallbackAdvisorBySlug(slug);
  if (fallback) {
    return {
      title: `${fallback.name} | Global Advisor | PulsePlay Digital`,
      description: stripHtml(fallback.about).slice(0, 160),
    };
  }
  return {
    title: "Advisor Profile | PulsePlay Digital",
    description:
      "Meet the global advisors and mentors steering PulsePlay Digital's strategy.",
  };
}

async function AdvisorDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <AdvisorDetailClient slug={slug} />;
}

export default function AdvisorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
          <AdvisorDetailContent params={params} />
        </Suspense>
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

