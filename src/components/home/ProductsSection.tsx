"use client";

import { useEffect, useMemo, useRef } from "react";
import { useAllActiveProducts } from "@/apollo/actions";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import { resolveProductCardTags, resolveProductTagline } from "@/lib/products";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";
import {
  AnimatedSplitText,
  ImageReveal,
  InteractiveItalicText,
} from "./PremiumMotion";

interface ProductItem {
  key: string;
  title: string;
  tagline?: string;
  logo?: string;
  description: string;
  tags: string[];
  bgColor: string;
  image: string;
  imageFit?: "cover" | "contain";
  href: string;
}

const FALLBACK_BG_COLORS = [
  "#eae4ff",
  "#f7e9d6",
  "#dff1f2",
  "#f5e5ec",
  "#e9e7df",
];

const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    key: "thrico",
    title: "Thrico - Thriving Communities",
    tagline: "Community as a Service (CaaS)",
    description:
      "Gamified community infrastructure – social, commerce-ready platform – your audience, your data, your community.",
    tags: [
      "Gamification & Rewards",
      "Community Feed",
      "Events Management",
      "Jobs & Opportunities",
      "Forums & Discussions",
      "Stories & Moments",
      "+15",
    ],
    bgColor: "#eae4ff",
    image: "/images/home/d7afe.png",
    imageFit: "cover",
    href: "/products",
  },
  {
    key: "ai-agents",
    title: "AI Agents",
    description:
      "We build intelligent AI agents that think, act, and collaborate across sales, marketing, customer support, HR, finance etc.",
    tags: [
      "AI Sales Agents",
      "Marketing Automation",
      "Customer Support AI",
      "Lead Generation",
      "CRM Automation",
      "HR & Recruitment",
      "+5",
    ],
    bgColor: "#f7e9d6",
    image: "/images/home/06dd7.png",
    imageFit: "cover",
    href: "/products",
  },
  {
    key: "event-tech-pulse",
    title: "Event Tech Pulse",
    description:
      "Plan, manage, and deliver seamless events with one intelligent platform - from registrations and ticketing to scheduling and more..",
    tags: [
      "Registration System",
      "Exhibitor & Partner Management",
      "Speaker & Session Management",
      "Meeting Room",
    ],
    bgColor: "#dff1f2",
    image: "/images/home/ea11a.png",
    imageFit: "cover",
    href: "/products",
  },
  {
    key: "university-software",
    title: "University Software's",
    description:
      "We build purpose-driven platforms that simplify scholarship management and modernize university admissions.",
    tags: ["Scholarship Portal", "Custom CMS", "Admission Portal"],
    bgColor: "#f5e5ec",
    image: "/images/home/d7435.png",
    imageFit: "contain",
    href: "/products",
  },
  {
    key: "knowledge-management-portal",
    title: "Knowledge Management Portal",
    description:
      "Bring knowledge, documents, resources, and organizational expertise together in one intelligent hub — enabling seamless information discovery, stronger collaboration, and smarter decision-making.",
    tags: [
      "Document Management",
      "Smart Search",
      "Role-Based Access",
      "Team Collaboration",
      "AI-Powered Search",
      "Resource Library",
    ],
    bgColor: "#e9e7df",
    image: "/images/home/0cd36.png",
    imageFit: "cover",
    href: "/products",
  },
];

export function ProductsSection() {
  const { data } = useAllActiveProducts();
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const products = useMemo<ProductItem[]>(() => {
    const apiList = (data?.getAllActiveProduct ?? []).filter(
      (p) => p.status !== false && p.slug
    );
    if (apiList.length === 0) return FALLBACK_PRODUCTS;

    return apiList.map((p, idx) => {
      const tags = resolveProductCardTags(p, 6);

      return {
        key: p.id || p.slug || String(idx),
        title: p.productName?.trim() || "Product",
        tagline: resolveProductTagline(p) || undefined,
        logo: buildCdnUrl(p.logo) || undefined,
        description:
          p.shortDescription?.trim() ||
          p.heroSection?.paragraph?.trim() ||
          stripHtml(p.para) ||
          "",
        tags,
        bgColor:
          p.cardBgColor?.trim() ||
          FALLBACK_BG_COLORS[idx % FALLBACK_BG_COLORS.length],
        image:
          buildCdnUrl(
            p.heroSection?.image ||
            p.image?.mobile ||
            p.image?.dashBoard ||
            p.image?.laptop
          ) || FALLBACK_PRODUCTS[idx % FALLBACK_PRODUCTS.length].image,
        imageFit: "cover",
        href: `/products/${p.slug}`,
      };
    });
  }, [data]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;

    const updateCards = () => {
      rafId = 0;
      const cards = cardRefs.current;
      const vh = window.innerHeight || 900;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (!card) continue;

        const rect = card.getBoundingClientRect();

        // Exit animation at top of viewport
        const exitStart = vh * 0.22;
        const exitEnd = -rect.height * 0.65;
        let exitProgress = 0;
        if (rect.top < exitStart) {
          exitProgress = Math.min(
            Math.max((exitStart - rect.top) / Math.max(exitStart - exitEnd, 1), 0),
            1
          );
        }

        // Subtle entrance ease when entering from bottom
        const enterStart = vh * 1.05;
        const enterEnd = vh * 0.65;
        let enterProgress = 1;
        if (rect.top > enterEnd) {
          enterProgress = Math.min(
            Math.max((enterStart - rect.top) / Math.max(enterStart - enterEnd, 1), 0),
            1
          );
        }

        const rotateX = exitProgress * 18 - (1 - enterProgress) * 6;
        const scale = 1 - exitProgress * 0.1 - (1 - enterProgress) * 0.03;
        const opacity =
          Math.max(1 - exitProgress * 0.55, 0.35) * (0.5 + enterProgress * 0.5);

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [products]);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative w-full overflow-x-clip bg-white pb-[80px] pt-[50px] xl:pb-[120px]"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -left-[10%] top-[240px] h-[640px] w-[48%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.9) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          className="absolute -right-[10%] top-0 h-[620px] w-[45%] rounded-full opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.85) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
        <div
          className="absolute left-[28%] top-[460px] h-[540px] w-[48%] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(207,232,218,0.9) 0%, rgba(207,232,218,0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[30px] px-6 md:px-10">
        <Reveal
          variant="up"
          className="flex max-w-[900px] flex-col items-center gap-[15px] text-center"
        >
          <h2 id="products-heading" className="text-[#111111]">
            <AnimatedSplitText
              text="Delivering Products,"
              className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
            />
            <InteractiveItalicText
              className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
            >
              For an Intelligent World.
            </InteractiveItalicText>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            From Agentic AI-powered automation to connected digital experiences, we build intelligent products that simplify complexity, to unlock new possibilities for people, businesses and communities.From Agentic AI-powered automation to connected digital experiences, we build intelligent products that simplify complexity, to unlock new possibilities for people, businesses and communities.          </p>
        </Reveal>
        {/* Split-layout product cards matching Figma (text left, image right) */}
        <div className="flex w-full flex-col gap-[20px]">
          {products.map((product, idx) => (
            <article
              key={`${product.key}-${product.title}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                transformOrigin: "bottom center",
                backgroundColor: product.bgColor,
              }}
              className="group flex w-full flex-col items-stretch justify-between gap-4 overflow-hidden rounded-[24px] border border-[rgba(17,17,17,0.06)] p-[16px] shadow-[0_12px_36px_-12px_rgba(0,0,0,0.08)] will-change-[transform,opacity] sm:p-[20px] lg:flex-row"
            >
              {/* Left content column */}
              <div className="flex flex-1 flex-col justify-between gap-8 p-[12px] sm:p-[20px]">
                {product.logo ? (
                  <div className="inline-flex w-fit items-center rounded-[10px] border border-black/[0.06] bg-white px-4 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                    <img
                      src={product.logo}
                      alt={`${product.title} logo`}
                      className="h-9 w-auto max-w-[180px] object-contain object-left md:h-10"
                    />
                  </div>
                ) : (
                  <div aria-hidden="true" />
                )}

                <div className="flex flex-col items-start gap-[36px] md:gap-[48px]">
                  <div className="flex flex-col gap-[10px]">
                    <h3 className="text-[28px] font-bold leading-[1.2] tracking-[-1px] text-black md:text-[34px] md:tracking-[-1.5px]">
                      {product.title}
                      {product.tagline && (
                        <span className="text-[14px] font-normal tracking-normal text-black/65 md:text-[16px]">
                          {" "}- {product.tagline}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-[16px] font-normal leading-[26px] text-black md:text-[18px] md:leading-[30px]">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-[8px]">
                    {product.tags.map((tag, tIdx) => (
                      <span
                        key={`${tag}-${tIdx}`}
                        className="inline-flex items-center justify-center rounded-full bg-white px-[15px] py-[6px] text-[12px] font-medium leading-[16px] tracking-[0.5px] text-black transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ActionPill href={product.href}>Know More</ActionPill>
                </div>
              </div>

              {/* Right image column */}
              <div className="relative h-[300px] w-full overflow-hidden rounded-[16px] bg-white sm:h-[400px] lg:h-[612px] lg:flex-1">
                <ImageReveal
                  src={product.image}
                  alt={product.title}
                  className={`size-full transition-transform duration-700 ${product.imageFit === "contain"
                    ? "object-contain p-2"
                    : "object-cover"
                    }`}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
