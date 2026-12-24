import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { EventDetailClient } from "@/components/events/EventDetailClient";
import { getEventSeoMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getEventSeoMetadata(slug);
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <EventDetailClient slug={slug} />;
}

export default function EventDetailPage({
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
            <div className="mx-auto flex min-h-[60vh] max-w-[1060px] items-center justify-center px-6">
              <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
            </div>
          }
        >
          <EventDetailContent params={params} />
        </Suspense>
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}

