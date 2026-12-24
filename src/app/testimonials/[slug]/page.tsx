import { Suspense } from "react";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { TestimonialDetailClient } from "@/components/testimonials/TestimonialDetailClient";

async function TestimonialDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TestimonialDetailClient slug={slug} />;
}

export default function TestimonialDetailPage({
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
            <div className="mx-auto flex min-h-[60vh] max-w-[960px] items-center justify-center px-6">
              <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
            </div>
          }
        >
          <TestimonialDetailContent params={params} />
        </Suspense>
      </main>
      <BuildForAiEraContactSection />
      <Footer />
    </div>
  );
}
