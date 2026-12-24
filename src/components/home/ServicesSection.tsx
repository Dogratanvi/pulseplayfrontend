"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useAllClientsWeb, useAllServices } from "@/apollo/actions";
import type { ServiceItemData } from "@/apollo/queries";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import { matchClientsForServiceCard, sortMainServices } from "@/lib/services";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";
import {
  AnimatedSplitText,
  InteractiveItalicText,
  TiltCard,
} from "./PremiumMotion";

interface ServiceCardAvatar {
  src: string;
  alt: string;
  bgColor: string;
}

interface ServiceCardTag {
  label: string;
  href: string;
}

interface ServiceCardView {
  id: string;
  title: string;
  description: string;
  tags: ServiceCardTag[];
  gradient: string;
  colSpan?: string;
  href: string;
  avatars: ServiceCardAvatar[];
  caseStudiesLabel: string;
}

const CARD_GRADIENTS = [
  "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
  "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
  "from-[#f5f7f3] via-[#f1f5ec] to-[#eaf0e5]",
  "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
  "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
  "from-[#f7f5fb] via-[#f2eff9] to-[#ebe6f6]",
  "from-[#f4f8f7] via-[#edf4f2] to-[#e5efec]",
  "from-[#f4f7fb] via-[#eef3f9] to-[#e7eef7]",
];

const FALLBACK_AVATARS: ServiceCardAvatar[] = [
  { src: "/images/home/c68b8.png", alt: "", bgColor: "#ffffff" },
  { src: "/images/home/d493d.png", alt: "", bgColor: "#ffffff" },
  { src: "/images/home/e9409.png", alt: "", bgColor: "#ffffff" },
];

function toTagObjects(labels: string[], href = "/services"): ServiceCardTag[] {
  return labels.map((label) => ({ label, href }));
}

const FALLBACK_SERVICES: ServiceCardView[] = [
  {
    id: "website-design",
    title: "Website Design & Development",
    description:
      "We build AI search-optimized websites that help your brand rank, get discovered, and earn visibility across traditional search engines and emerging AI-powered discovery platforms.",
    tags: toTagObjects(["Shopify", "Wordpress", "WooCommerce", "+6"]),
    gradient: CARD_GRADIENTS[0],
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
  {
    id: "strategy-data",
    title: "Strategy & Data",
    description:
      "We combine strategic leadership, community expertise, and data intelligence to help businesses make smarter decisions, build stronger ecosystems, and accelerate sustainable growth.",
    tags: toTagObjects(["Fractional CMO", "Community As a Service", "+1"]),
    gradient: CARD_GRADIENTS[1],
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    description:
      "We blend strategic storytelling, creative writing, and search intelligence to create content that builds brand authority, engages audiences, and drives meaningful business outcomes.",
    tags: toTagObjects([
      "Content Writing Services",
      "Content Marketing Services",
      "Guest Posting",
      "SEO Copywriting",
    ]),
    gradient: CARD_GRADIENTS[2],
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
  {
    id: "seo-aeo-geo",
    title: "SEO / AEO / GEO",
    description:
      "Make your brand discoverable everywhere your audience searches — from traditional search engines to AI-powered answers and generative experiences.",
    tags: toTagObjects([
      "AI Visibility",
      "Visibility Audit",
      "GEO / AI SEO",
      "LLM Optimization",
      "+3",
    ]),
    gradient: CARD_GRADIENTS[3],
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
  {
    id: "creative-branding",
    title: "Creative & Branding",
    description:
      "We design brand narratives and creative stories that shape perception, spark conversations, and drive meaningful business outcomes.",
    tags: toTagObjects([
      "UI/UX",
      "Brand Books",
      "Pitch Decks",
      "Campaign Designs",
      "Product Packaging Design",
    ]),
    gradient: CARD_GRADIENTS[4],
    colSpan: "lg:col-span-2",
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
  {
    id: "ai-video-production",
    title: "AI / Video Production",
    description:
      "We blend human creativity with AI-powered production to create brand films, advertisements, and immersive video experiences that redefine how businesses tell their stories.",
    tags: toTagObjects(["AI Brand Films", "Corporate Films", "Brand Stories", "+1"]),
    gradient: CARD_GRADIENTS[5],
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "We create impactful social media strategies that strengthen brand identity, boost engagement, and turn online audiences into meaningful business growth.",
    tags: toTagObjects(["Social Media Retainer", "Social Content Creation", "+1"]),
    gradient: CARD_GRADIENTS[6],
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    description:
      "We create data-driven advertising campaigns across digital platforms, combining precise audience targeting, compelling creatives, and continuous optimization to maximize conversions and deliver measurable business growth.",
    tags: toTagObjects(["Chat GPT Ads", "Google Ads", "Youtube Ads", "+1"]),
    gradient: CARD_GRADIENTS[7],
    href: "/services",
    avatars: FALLBACK_AVATARS,
    caseStudiesLabel: "60+ Case Studies",
  },
];

export function ServicesSection() {
  const { data: servicesData } = useAllServices();
  const { data: clientsData } = useAllClientsWeb();

  const serviceCards = useMemo<ServiceCardView[]>(() => {
    const allServices = (servicesData?.getAllServices ?? []).filter(
      (s) => s.status !== false && s.slug
    );
    const mains = sortMainServices(
      allServices.filter((s) => !s.parentCategory?.id)
    );
    if (mains.length === 0) return FALLBACK_SERVICES;

    const subByParent = new Map<string, ServiceItemData[]>();
    allServices.forEach((svc) => {
      const pid = svc.parentCategory?.id;
      if (pid) {
        const list = subByParent.get(pid) ?? [];
        list.push(svc);
        subByParent.set(pid, list);
      }
    });

    const allClients = (clientsData?.getAllClientsWeb ?? []).filter(
      (c) => c.slug
    );

    return mains.map((svc, idx) => {
      const parentHref = `/services/${svc.slug}`;
      const children = subByParent.get(svc.id) ?? [];
      const childTagObjects: ServiceCardTag[] = children
        .filter((c) => c.servicesName?.trim() && c.slug)
        .map((c) => ({
          label: c.servicesName!.trim(),
          href: `/services/${svc.slug}/${c.slug}`,
        }));

      const childHrefByName = new Map<string, string>();
      children.forEach((c) => {
        if (c.servicesName?.trim() && c.slug) {
          childHrefByName.set(
            c.servicesName.trim().toLowerCase(),
            `/services/${svc.slug}/${c.slug}`
          );
        }
      });

      const capTags: ServiceCardTag[] = (svc.capabilities ?? [])
        .map((c) => c.label?.trim())
        .filter((l): l is string => Boolean(l))
        .map((label) => ({
          label,
          href: childHrefByName.get(label.toLowerCase()) ?? parentHref,
        }));

      const sourceTags = capTags.length > 0 ? capTags : childTagObjects;
      const visibleTags = sourceTags.slice(0, 4);
      const extraCount = sourceTags.length - visibleTags.length;
      const tags: ServiceCardTag[] =
        extraCount > 0
          ? [...visibleTags, { label: `+${extraCount}`, href: parentHref }]
          : visibleTags;

      const matchedClients = matchClientsForServiceCard(
        svc,
        children,
        allClients
      );
      const clientAvatars: ServiceCardAvatar[] = matchedClients
        .map((cl) => ({
          src: buildCdnUrl(cl.projectLogoTransparent || cl.projectLogo || ""),
          alt: cl.projectName?.trim() || "",
          bgColor: cl.clientColorTheme?.trim() || "#ffffff",
        }))
        .filter((a) => Boolean(a.src))
        .slice(0, 3);

      return {
        id: svc.id,
        title: svc.servicesName?.trim() || "Service",
        description:
          svc.heroDescription?.trim() ||
          svc.servicesHeading?.trim() ||
          stripHtml(svc.servicesPara1) ||
          svc.capabilitiesDescription?.trim() ||
          "",
        tags,
        gradient: CARD_GRADIENTS[idx % CARD_GRADIENTS.length],
        colSpan: mains.length === 8 && idx === 4 ? "lg:col-span-2" : undefined,
        href: `/services/${svc.slug}`,
        avatars: clientAvatars,
        caseStudiesLabel:
          matchedClients.length > 0
            ? `${matchedClients.length} ${
                matchedClients.length === 1 ? "Case Study" : "Case Studies"
              }`
            : "",
      };
    });
  }, [servicesData, clientsData]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-hidden bg-white pb-[80px] pt-[40px] xl:pb-[120px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[40px] px-6 md:px-10">
        <Reveal
          variant="up"
          className="flex max-w-[900px] flex-col items-center gap-[15px] text-center"
        >
          <h2 id="services-heading" className="text-[#111111]">
            <AnimatedSplitText
              text="Built to Solve,"
              className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
            />
            <InteractiveItalicText
              delay={0.2}
              className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
            >
              Designed to Scale.
            </InteractiveItalicText>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            We bring strategy, creativity, technology, and AI together to solve
            complex business challenges, create meaningful digital experiences,
            and build scalable solutions that drive lasting growth.
          </p>
        </Reveal>

        <div className="grid w-full grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((service, idx) => (
            <Reveal
              key={service.id}
              variant="up"
              delay={(idx % 3) * 80}
              className={`flex ${service.colSpan || ""}`}
            >
              <TiltCard
                className={`flex w-full flex-col justify-between rounded-[20px] border border-[rgba(17,17,17,0.06)] bg-gradient-to-br ${service.gradient} p-[28px] transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
              >
                <div className="flex flex-col gap-[12px]">
                  <Link href={service.href}>
                    <h3 className="text-[22px] font-semibold leading-[1.25] text-[#111111] transition-colors hover:opacity-75 md:text-[24px]">
                      {service.title}
                    </h3>
                  </Link>
                  {service.description && (
                    <p className="line-clamp-2 text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#5c5c5c]">
                      {service.description}
                    </p>
                  )}
                  {service.tags.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-[6px]">
                      {service.tags.map((tag, tIdx) => (
                        <Link
                          key={`${tag.label}-${tIdx}`}
                          href={tag.href}
                          className="rounded-full border border-[rgba(17,17,17,0.08)] bg-white/75 px-[10px] py-[4px] text-[12px] font-medium leading-[16px] text-[#333333] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 hover:bg-white hover:text-[#111111] hover:shadow-xs"
                        >
                          {tag.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[rgba(17,17,17,0.07)] pt-4">
                  <Link
                    href={service.href}
                    className="group/link inline-flex items-center gap-2 text-[14px] font-semibold text-[#111111] underline-offset-4 hover:underline"
                  >
                    <span>View Service</span>
                    <FaArrowRight className="size-3.5" />
                  </Link>
                  {service.caseStudiesLabel && (
                    <Link
                      href="/case-studies"
                      className="flex items-center gap-2 transition-opacity hover:opacity-80"
                    >
                      {service.avatars.length > 0 && (
                        <div className="flex -space-x-1.5">
                          {service.avatars.map((avatar, i) => {
                            const fallbackTints = ["#E8F2FF", "#FDEAF2", "#E9F7EF"];
                            const hasCustomBg =
                              avatar.bgColor &&
                              avatar.bgColor.trim().toLowerCase() !== "#ffffff" &&
                              avatar.bgColor.trim().toLowerCase() !== "#fff" &&
                              avatar.bgColor.trim().toLowerCase() !== "white";
                            return (
                              <span
                                key={`${avatar.src}-${i}`}
                                className="flex size-[26px] items-center justify-center overflow-hidden rounded-full border-[1.5px] border-white ring-1 ring-black/10 shadow-[0_2px_6px_-2px_rgba(17,17,17,0.18)]"
                                style={{
                                  zIndex: 3 - i,
                                  backgroundColor: hasCustomBg
                                    ? avatar.bgColor
                                    : fallbackTints[i % fallbackTints.length],
                                }}
                              >
                                <img
                                  src={avatar.src}
                                  alt={avatar.alt}
                                  className="size-full object-contain p-0.5"
                                />
                              </span>
                            );
                          })}
                        </div>
                      )}
                      <span className="text-[12px] font-medium leading-[18px] text-[#555555]">
                        {service.caseStudiesLabel}
                      </span>
                    </Link>
                  )}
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
