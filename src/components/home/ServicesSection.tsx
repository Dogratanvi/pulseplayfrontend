import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";
import { TiltCard } from "./PremiumMotion";

interface ServiceItem {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  colSpan?: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Website Design & Development",
    description:
      "We build AI search-optimized websites that help your brand rank, get discovered, and earn visibility across traditional search engines and emerging AI-powered discovery platforms.",
    tags: ["Shopify", "Wordpress", "WooCommerce", "+6"],
    gradient: "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
  },
  {
    title: "Strategy & Data",
    description:
      "We combine strategic leadership, community expertise, and data intelligence to help businesses make smarter decisions, build stronger ecosystems, and accelerate sustainable growth.",
    tags: ["Fractional CMO", "Community As a Service", "+1"],
    gradient: "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
  },
  {
    title: "Content Marketing",
    description:
      "We blend strategic storytelling, creative writing, and search intelligence to create content that builds brand authority, engages audiences, and drives meaningful business outcomes.",
    tags: [
      "Content Writing Services",
      "Content Marketing Services",
      "Guest Posting",
      "SEO Copywriting",
    ],
    gradient: "from-[#f5f7f3] via-[#f1f5ec] to-[#eaf0e5]",
  },
  {
    title: "SEO / AEO / GEO",
    description:
      "Make your brand discoverable everywhere your audience searches — from traditional search engines to AI-powered answers and generative experiences.",
    tags: [
      "AI Visibility",
      "Visibility Audit",
      "GEO / AI SEO",
      "LLM Optimization",
      "+3",
    ],
    gradient: "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
  },
  {
    title: "Creative & Branding",
    description:
      "We design brand narratives and creative stories that shape perception, spark conversations, and drive meaningful business outcomes.",
    tags: [
      "UI/UX",
      "Brand Books",
      "Pitch Decks",
      "Campaign Designs",
      "Product Packaging Design",
    ],
    gradient: "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
    colSpan: "lg:col-span-2",
  },
  {
    title: "AI / Video Production",
    description:
      "We blend human creativity with AI-powered production to create brand films, advertisements, and immersive video experiences that redefine how businesses tell their stories.",
    tags: ["AI Brand Films", "Corporate Films", "Brand Stories", "+1"],
    gradient: "from-[#f7f5fb] via-[#f2eff9] to-[#ebe6f6]",
  },
  {
    title: "Social Media Marketing",
    description:
      "We create impactful social media strategies that strengthen brand identity, boost engagement, and turn online audiences into meaningful business growth.",
    tags: ["Social Media Retainer", "Social Content Creation", "+1"],
    gradient: "from-[#f4f8f7] via-[#edf4f2] to-[#e5efec]",
  },
  {
    title: "Performance Marketing",
    description:
      "We create data-driven advertising campaigns across digital platforms, combining precise audience targeting, compelling creatives, and continuous optimization to maximize conversions and deliver measurable business growth.",
    tags: ["Chat GPT Ads", "Google Ads", "Youtube Ads", "+1"],
    gradient: "from-[#f4f7fb] via-[#eef3f9] to-[#e7eef7]",
  },
];

const AVATARS = [
  "/images/home/c68b8.png",
  "/images/home/d493d.png",
  "/images/home/e9409.png",
];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-hidden bg-white pb-[80px] pt-[40px] xl:pb-[120px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[40px] px-6">
        <Reveal variant="up" className="flex max-w-[900px] flex-col items-center gap-[15px] text-center">
          <h2 id="services-heading" className="text-[#111111]">
            <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
              Everything You Need,
            </span>
            <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
              Under one Roof.
            </span>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            Digital &amp; Performance Marketing Company in marketing your brand
            &amp; business to customers at scale across the digital &amp; social
            ecosystems
          </p>
        </Reveal>

        <div className="grid w-full grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal
              key={service.title}
              variant="up"
              delay={(idx % 3) * 80}
              className={`flex ${service.colSpan || ""}`}
            >
              <TiltCard
                className={`flex w-full flex-col justify-between rounded-[20px] border border-[rgba(17,17,17,0.06)] bg-gradient-to-br ${service.gradient} p-[28px] transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
              >
              <div className="flex flex-col gap-[12px]">
                <h3 className="text-[22px] font-semibold leading-[1.25] text-[#111111] md:text-[24px]">
                  {service.title}
                </h3>
                <p className="text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#5c5c5c]">
                  {service.description}
                </p>
                <div className="mt-1 flex flex-wrap gap-[6px]">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[rgba(17,17,17,0.08)] bg-white/75 px-[10px] py-[4px] text-[12px] font-medium leading-[16px] text-[#333333]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[rgba(17,17,17,0.07)] pt-4">
                <a
                  href="#contact"
                  className="text-[14px] font-semibold text-[#111111] underline-offset-4 hover:underline"
                >
                  View Service
                </a>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {AVATARS.map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt=""
                        aria-hidden="true"
                        className="size-[22px] rounded-full border border-white object-cover"
                        style={{ zIndex: 3 - i }}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] font-medium leading-[18px] text-[#555555]">
                    60+ Case Studies
                  </span>
                </div>
              </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" delay={120}>
          <ActionPill href="/services">Explore Services</ActionPill>
        </Reveal>
      </div>
    </section>
  );
}

