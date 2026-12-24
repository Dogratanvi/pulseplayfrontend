import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";
import { getServiceSeoMetadata } from "@/lib/seo";
import {
  fetchAllServicesServer,
  fetchServiceBySlugServer,
} from "@/lib/server-services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getServiceSeoMetadata(slug, `/services/${slug}`);
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [initialService, initialAllServices] = await Promise.all([
    fetchServiceBySlugServer(slug),
    fetchAllServicesServer(),
  ]);
  return (
    <ServiceDetailClient
      slug={slug}
      initialService={initialService}
      initialAllServices={initialAllServices}
    />
  );
}

export default function ServiceDetailPage({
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
          <ServiceDetailContent params={params} />
        </Suspense>
        <BuildForAiEraContactSection />
      </main>
      <Footer />
    </div>
  );
}
