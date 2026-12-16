import { Suspense } from "react";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { AiServiceDetailClient } from "@/components/ai/AiServiceDetailClient";

async function AiServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <AiServiceDetailClient slug={slug} />;
}

export default function AiServiceDetailPage({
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
            <div className="mx-auto flex min-h-[60vh] max-w-[1120px] items-center justify-center px-6">
              <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
            </div>
          }
        >
          <AiServiceDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

