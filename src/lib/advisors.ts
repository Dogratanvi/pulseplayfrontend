import type { AdviserItemData } from "@/apollo/queries";

/**
 * Fallback data synced directly from https://pulseplaydigital.com/about-us/advisors.
 * Used when the local GraphQL backend returns an empty active adviser list.
 */
export const FALLBACK_ADVISORS: AdviserItemData[] = [
  {
    id: "fallback-sauvik-banerjjee",
    name: "Sauvik Banerjjee",
    slug: "sauvik-banerjjee",
    designation: "CEO Products, Technology & Digital Services at Rezolve",
    about:
      "<p>Sauvik Banerjjee or as he is affectionately referred to as 'Dada' (elder brother) has 22 years of building internet platforms, internet businesses and internet technologies across 4 continents and over 500 internet platforms launched across enterprise companies, SME’s, MSME’s and over 100 eCommerce platforms launched across UKI, Europe, US, South East Asia.</p><p>Sauvik has built from scratch India's two most loved digital platforms - Reliance JIO to TataCLiQ, from building Tata Digital to Tata Neu which are purely home made in India.</p><p>Sauvik has passion for A&amp;I, neural networks and technology evangelisation. Sauvik is obsessed with behavioural data and futurism of technology.</p><p>Sauvik is mentor to many start-ups, brands and businesses, home grown built by home grown individuals and engineers of India.</p>",
    avatar: "/20230510-q39xr-sauvik-banerjjee-ogimage",
    videoUrl: "https://youtu.be/ct5QnUhlShg",
    status: true,
    social: {
      linkedin: "https://www.linkedin.com/in/sauvik-banerjjee-492b65a/",
    },
  },
];

export function findFallbackAdvisorBySlug(slug: string): AdviserItemData | null {
  const normalized = slug.trim().toLowerCase();
  return (
    FALLBACK_ADVISORS.find((a) => a.slug.toLowerCase() === normalized) ?? null
  );
}

