import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { SubServiceDetailClient } from "@/components/services/SubServiceDetailClient";
import { getServiceSeoMetadata } from "@/lib/seo";
import {
  fetchAllServicesServer,
  fetchServiceBySlugServer,
} from "@/lib/server-services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}): Promise<Metadata> {
  const { slug, subSlug } = await params;
  return getServiceSeoMetadata(subSlug, `/services/${slug}/${subSlug}`);
}

async function SubServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}) {
  const { slug, subSlug } = await params;
  const [initialService, initialAllServices] = await Promise.all([
    fetchServiceBySlugServer(subSlug),
    fetchAllServicesServer(),
  ]);
  return (
    <SubServiceDetailClient
      key={`${slug}/${subSlug}`}
      parentSlug={slug}
      subSlug={subSlug}
      initialService={initialService}
      initialAllServices={initialAllServices}
    />
  );
}

export default function SubServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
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
          <SubServiceDetailContent params={params} />
        </Suspense>
        <BuildForAiEraContactSection />
      </main>
      <Footer />
    </div>
  );
}
