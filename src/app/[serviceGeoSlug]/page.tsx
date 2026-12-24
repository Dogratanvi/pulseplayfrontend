import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { LocationServiceClient } from "@/components/locations/LocationServiceClient";
import { GEO_SERVICES } from "@/lib/geoLocations";
import { buildSeoMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

function getRootSlug(slugPrefix: string): string {
  return slugPrefix.replace(/-in$/, "");
}

function findServiceByRootSlug(rootSlug: string) {
  const normalized = rootSlug.trim().toLowerCase();
  return GEO_SERVICES.find(
    (svc) => getRootSlug(svc.slugPrefix) === normalized
  );
}

export function generateStaticParams() {
  return GEO_SERVICES.map((svc) => ({
    serviceGeoSlug: getRootSlug(svc.slugPrefix),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceGeoSlug: string }>;
}): Promise<Metadata> {
  const { serviceGeoSlug } = await params;
  const service = findServiceByRootSlug(serviceGeoSlug);
  if (!service) {
    return buildSeoMetadata({
      fallbackTitle: SITE_NAME,
      canonical: `/${serviceGeoSlug}`,
    });
  }

  const pageTitle = `${service.titlePrefix} | ${SITE_NAME}`;
  const description = service.heroSummary("India", "India, Dubai & USA");

  return buildSeoMetadata({
    seo: {
      metaTitle: pageTitle,
      metaDescription: description,
      keyword: [
        service.titlePrefix,
        `${service.titlePrefix} in Delhi`,
        `${service.titlePrefix} in Mumbai`,
        `${service.titlePrefix} in Chandigarh`,
        `${service.titlePrefix} in Pune`,
        `${service.titlePrefix} in Himachal Pradesh`,
        "PulsePlay Digital",
      ],
    },
    fallbackTitle: pageTitle,
    fallbackDescription: description,
    canonical: `/${serviceGeoSlug}`,
  });
}

async function GeoServiceContent({
  params,
}: {
  params: Promise<{ serviceGeoSlug: string }>;
}) {
  const { serviceGeoSlug } = await params;
  const service = findServiceByRootSlug(serviceGeoSlug);
  if (!service) {
    notFound();
  }

  const faqs = service.faqs("India");

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.titlePrefix,
    description: service.heroSummary("India", "India, Dubai & USA"),
    url: `${SITE_URL}/${serviceGeoSlug}`,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LocationServiceClient serviceSlug={service.slug} />
    </>
  );
}

export default function GeoServicePage({
  params,
}: {
  params: Promise<{ serviceGeoSlug: string }>;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto flex min-h-[60vh] max-w-[1440px] items-center justify-center px-6">
              <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
            </div>
          }
        >
          <GeoServiceContent params={params} />
        </Suspense>
        <BuildForAiEraContactSection />
      </main>
      <Footer />
    </div>
  );
}

