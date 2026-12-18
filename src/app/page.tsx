import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";
import { KpiSection } from "@/components/home/KpiSection";
import { ImagineSection } from "@/components/home/ImagineSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { AiCapabilitySection } from "@/components/home/AiCapabilitySection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { TestimonialsAndInsights } from "@/components/home/TestimonialsAndInsights";
import { TeamSection } from "@/components/home/TeamSection";
import { ContactAndFaqSection } from "@/components/home/ContactAndFaqSection";
import { SectionShadowDivider } from "@/components/home/SectionShadowDivider";
import { Footer } from "@/components/home/Footer";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("home", {
    canonical: "/",
    fallbackTitle:
      "PulsePlay Digital | Full-Stack Performance Marketing, Creative, Branding & Technology Company",
  });
}

const HOME_GRAPH_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
      "@id": "https://pulseplaydigital.com/#organization",
      name: "PulsePlay Digital",
      url: "https://pulseplaydigital.com",
      logo: "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/PULSEPLAY_DIGITAL_LOGO.png",
      image:
        "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/PULSEPLAY_DIGITAL_LOGO.png",
      description:
        "PulsePlay Digital is a full-stack performance marketing, creative branding, digital marketing, AI solutions, and technology company.",
      telephone: "+919175100108",
      priceRange: "$$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sushma Cottage, Ram Nagar",
        addressLocality: "Dharamshala",
        postalCode: "176215",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 32.217137,
        longitude: 76.3246517,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:30",
        },
      ],
      knowsAbout: [
        "Digital Transformation",
        "Artificial Intelligence & Machine Learning",
        "Full-Stack Web & Mobile App Development",
        "Brand Strategy & Creative Design",
        "Performance Marketing & SEO",
        "Cloud Architecture & DevOps",
        "UI/UX Experience Design",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "PulsePlay Digital Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital Transformation & Technology Consulting",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Web & Mobile Application Engineering",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Brand Strategy, Identity & UI/UX Design",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Performance Marketing, SEO & Digital Capital Growth",
            },
          },
        ],
      },
      sameAs: [
        "https://www.facebook.com/pulseplaydigital",
        "https://twitter.com/PulsePlayD",
        "https://www.instagram.com/pulseplaydigital/",
        "https://www.youtube.com/channel/UC-Zqx8qL5Er9GMXWj0KXKqA",
        "https://www.linkedin.com/company/pulseplaydigital/",
        "https://pulseplaydigital.com",
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOME_GRAPH_JSON_LD),
        }}
      />
      <Header />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <ClientsMarquee />
        <KpiSection />
        <ImagineSection />
        <ProductsSection />
        <AiCapabilitySection />
        <ServicesSection />
        <SectionShadowDivider />
        <CaseStudiesSection />
        <SectionShadowDivider />
        <TestimonialsAndInsights />
        <TeamSection />
        <ContactAndFaqSection />
      </main>
      <Footer />
    </div>
  );
}
