"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useProductBySlug } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl, stripHtml } from "@/lib/media";

const CARD_PASTEL_BG = [
  "#F3F0FF",
  "#EEF4FA",
  "#F0F6EC",
  "#FBF2E9",
  "#FCECEE",
  "#F2F6D8",
];

const BLOOD_GROUP_PATTERN = /^(A|B|AB|O)[+-]$/i;

const DEFAULT_FAQS = [
  {
    question: "What services does PulsePlay Digital offer?",
    answer:
      "PulsePlay Digital offers a range of digital services, including AI solutions, SEO, creative and branding, UI/UX design, website and software development, digital marketing, content production and technology consulting.",
  },
  {
    question: "How can AI help transform my business?",
    answer:
      "Agentic AI and workflow automation streamline repetitive operations, personalize customer journeys, and connect internal tools so your teams can focus on high-value strategy and creative growth.",
  },
  {
    question: "Do you develop custom websites and software?",
    answer:
      "Yes. We build AI search-optimized websites, headless CMS platforms, e-commerce storefronts, mobile apps, and bespoke enterprise software tailored to your stack and growth goals.",
  },
  {
    question: "What digital products does PulsePlay Digital offer?",
    answer:
      "Our product suite includes Thrico (gamified community infrastructure), AI Agents, Event Tech Pulse (event management tech), University Software's, and our Knowledge Management Portal.",
  },
  {
    question: "How do I get started with a project?",
    answer:
      "Use the contact form on our home page or book a 30-minute strategy call. We'll review your goals, audit your current digital and AI readiness, and propose a clear roadmap.",
  },
];

function formatWebsiteHref(url: string): string {
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function ProductDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useProductBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  const product = data?.getProductBySlug ?? null;

  const faqItems = useMemo(() => {
    const raw = (product?.faqSection?.list ?? []).filter(
      (f) => f.question?.trim() || f.answer?.trim()
    );
    return raw.length > 0 ? raw : DEFAULT_FAQS;
  }, [product]);

  if (loading && !product) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1280px] items-center justify-center px-6">
        <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[32px] font-bold text-[#111111]">
          Product Not Found
        </h1>
        <p className="mt-3 text-[15px] text-[#6f6f6f]">
          We couldn&apos;t find the product you&apos;re looking for.
        </p>
        <div className="mt-6">
          <ActionPill href="/products">Back to Products</ActionPill>
        </div>
      </div>
    );
  }

  const heroTitle = product.heroSection?.title?.trim() || product.productName;
  const heroParagraph =
    product.heroSection?.paragraph?.trim() || stripHtml(product.para);
  const heroImage = buildCdnUrl(
    product.heroSection?.image ||
      product.image?.dashBoard ||
      product.image?.laptop ||
      product.image?.mobile
  );

  const cards = (product.cardsSection?.list ?? []).filter(
    (c) => c.title?.trim() || c.description?.trim()
  );
  const showCards = product.cardsSection?.enabled !== false && cards.length > 0;

  const infraList = (product.infrastructureSection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showInfra =
    Boolean(product.infrastructureSection?.enabled) && infraList.length > 0;

  const partners = (product.trustedPartnersSection?.partners ?? []).filter(
    Boolean
  );
  const showPartners =
    Boolean(product.trustedPartnersSection?.enabled) && partners.length > 0;

  const experts = (product.experts ?? []).filter((e) => e.memberName?.trim());
  const keyFeatures = (product.keyFeatures ?? []).filter(
    (f) => f.title?.trim() || f.paragraph?.trim()
  );
  const showFaq = product.faqSection?.enabled !== false && faqItems.length > 0;

  const ctaHref = product.ctaLink?.trim() || "/#contact";
  const ctaLabel = product.ctaText?.trim() || "Book a Demo";

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Blog & Figma */}
      <AmbientPastelBg />

      {/* Hero Section matching Figma Product Detail */}
      <section className="relative z-10 mx-auto max-w-[1280px] px-6 pb-16 pt-10 md:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
          {/* Left column */}
          <div className="flex flex-col items-start">
            <Link
              href="/products"
              className="rounded-full border border-[#e2dcd0] bg-white/85 px-[15px] py-[6px] text-[11px] font-semibold tracking-[0.9px] text-[#111218] uppercase backdrop-blur-sm transition hover:border-black/25"
            >
              Products
            </Link>

            <h1 className="mt-5 text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1c1d1f] md:text-[48px]">
              {heroTitle}
            </h1>

            {heroParagraph && (
              <p className="mt-4 max-w-[600px] text-[16px] leading-[28px] text-[#494c52] md:text-[18px] md:leading-[30px]">
                {heroParagraph}
              </p>
            )}

            {(product.platform || product.builtFor || product.website) && (
              <div className="mt-7 w-full border-t border-black/[0.08]">
                {product.platform && (
                  <div className="grid grid-cols-[110px_1fr] items-baseline gap-4 border-b border-black/[0.08] py-3.5 text-[14px]">
                    <span className="text-[#858792]">Platform</span>
                    <span className="font-medium text-[#1c1d1f]">
                      {product.platform}
                    </span>
                  </div>
                )}
                {product.builtFor && (
                  <div className="grid grid-cols-[110px_1fr] items-baseline gap-4 border-b border-black/[0.08] py-3.5 text-[14px]">
                    <span className="text-[#858792]">Built For</span>
                    <span className="font-medium leading-[22px] text-[#1c1d1f]">
                      {product.builtFor}
                    </span>
                  </div>
                )}
                {product.website && (
                  <div className="grid grid-cols-[110px_1fr] items-baseline gap-4 border-b border-black/[0.08] py-3.5 text-[14px]">
                    <span className="text-[#858792]">Website</span>
                    <a
                      href={formatWebsiteHref(product.website)}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate font-medium text-[#1c1d1f] underline-offset-4 hover:underline"
                    >
                      {product.website}
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="mt-7">
              {/^https?:\/\//i.test(ctaHref) ? (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="relative inline-flex h-[48px] items-center justify-center overflow-hidden rounded-full px-[28px] text-[16px] font-semibold leading-[24px] tracking-[0.5px] text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]"
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    {ctaLabel}
                  </span>
                </a>
              ) : (
                <ActionPill href={ctaHref} className="px-[28px]">
                  {ctaLabel}
                </ActionPill>
              )}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[20px] border border-[#e2dcd0] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.07)]">
              {heroImage ? (
                <img
                  src={heroImage}
                  alt={heroTitle || "Product preview"}
                  className="size-full object-cover"
                />
              ) : (
                <div
                  className="flex size-full items-center justify-center p-8 text-center"
                  style={{
                    backgroundColor: product.cardBgColor || "#eae4ff",
                  }}
                >
                  <span className="text-[28px] font-bold text-[#111218]">
                    {product.productName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cards Grid Section (e.g. Powering Communities Across Industries / Everything You Need to Run Successful Events) */}
      {showCards && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
          <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              {product.cardsSection?.heading && (
                <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                  {product.cardsSection.heading}
                </span>
              )}
              {product.cardsSection?.subHeading && (
                <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                  {product.cardsSection.subHeading}
                </span>
              )}
            </h2>
            {product.cardsSection?.description && (
              <p className="max-w-[660px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                {product.cardsSection.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, idx) => {
              const allSameDefaultBg = cards.every(
                (c) =>
                  !c.bgColor?.trim() ||
                  c.bgColor.trim().toUpperCase() === "#F3F0FF"
              );
              const cardBg = allSameDefaultBg
                ? CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length]
                : card.bgColor?.trim() ||
                  CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length];
              const cardTags = (card.tags ?? [])
                .map((t) => t?.trim())
                .filter((t): t is string => Boolean(t));
              const visibleCardTags = cardTags.slice(0, 4);
              const extraTagCount = cardTags.length - visibleCardTags.length;
              const cardHref = card.link?.trim() || "/#contact";

              return (
                <div
                  key={`${card.title}-${idx}`}
                  style={{ backgroundColor: cardBg }}
                  className="flex flex-col justify-between rounded-[18px] border border-black/[0.04] p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)]"
                >
                  <div>
                    {card.title && (
                      <h3 className="text-[20px] font-bold leading-[1.3] text-[#111218]">
                        {card.title}
                      </h3>
                    )}
                    {card.description && (
                      <p className="mt-2.5 text-[14px] leading-[22px] text-[#494c52]">
                        {card.description}
                      </p>
                    )}

                    {visibleCardTags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {visibleCardTags.map((tag, tIdx) => (
                          <span
                            key={`${tag}-${tIdx}`}
                            className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111218] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            {tag}
                          </span>
                        ))}
                        {extraTagCount > 0 && (
                          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#111218] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                            +{extraTagCount}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-1">
                    {/^https?:\/\//i.test(cardHref) ? (
                      <a
                        href={cardHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111218] underline-offset-4 hover:underline"
                      >
                        Know More
                      </a>
                    ) : (
                      <Link
                        href={cardHref}
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111218] underline-offset-4 hover:underline"
                      >
                        Know More
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Conditional Section 1: Infrastructure / Feature Rows (e.g. Gamified Community Infrastructure) */}
      {showInfra && (
        <section
          id="infrastructure"
          className="relative z-10 mx-auto max-w-[1280px] px-6 py-16"
        >
          <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              {product.infrastructureSection?.heading && (
                <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                  {product.infrastructureSection.heading}
                </span>
              )}
              {product.infrastructureSection?.subHeading && (
                <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                  {product.infrastructureSection.subHeading}
                </span>
              )}
            </h2>
            {product.infrastructureSection?.description && (
              <p className="max-w-[660px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                {product.infrastructureSection.description}
              </p>
            )}
          </div>

          <div className="border-t border-black/[0.08]">
            {infraList.map((item, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const itemTags = (item.tags ?? [])
                .map((t) => t?.trim())
                .filter((t): t is string => Boolean(t));

              return (
                <div
                  key={`${item.title}-${idx}`}
                  className="grid grid-cols-1 items-start gap-6 border-b border-black/[0.08] py-8 md:grid-cols-[72px_1fr_1.15fr]"
                >
                  <span className="font-serif-italic text-[22px] leading-none text-[#494c52]">
                    {num}
                  </span>

                  <div>
                    {item.title && (
                      <h3 className="text-[18px] font-bold text-[#111218]">
                        {item.title}
                      </h3>
                    )}
                    {item.description && (
                      <p className="mt-2 max-w-[420px] text-[14px] leading-[22px] text-[#6f6f6f]">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {itemTags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 pt-0.5">
                      {itemTags.map((tag, tIdx) => (
                        <span
                          key={`${tag}-${tIdx}`}
                          className="text-[12px] font-medium text-[#494c52]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Key Features fallback if neither cardsSection nor infrastructureSection is enabled */}
      {!showCards && !showInfra && keyFeatures.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
          <div className="mx-auto mb-10 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Key Capabilities &amp;
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Platform Highlights.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {keyFeatures.map((feat, idx) => (
              <div
                key={`${feat.title}-${idx}`}
                style={{
                  backgroundColor: CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length],
                }}
                className="rounded-[18px] border border-black/[0.04] p-6"
              >
                <h3 className="text-[20px] font-bold text-[#111218]">
                  {feat.title}
                </h3>
                {feat.paragraph && (
                  <p className="mt-2.5 text-[14px] leading-[22px] text-[#494c52]">
                    {stripHtml(feat.paragraph)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Conditional Section 2: Trusted Partners (from Work module) */}
      {showPartners && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                {product.trustedPartnersSection?.heading?.trim() ||
                  "Trusted By Brands,"}
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                {product.trustedPartnersSection?.subHeading?.trim() ||
                  "Chosen for Performance."}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {partners.map((partner, idx) => {
              const logoSrc = buildCdnUrl(
                partner.projectLogoTransparent ||
                  partner.projectLogo ||
                  partner.sliderImage
              );
              const cardContent = logoSrc ? (
                <img
                  src={logoSrc}
                  alt={partner.projectName || "Trusted brand"}
                  className="max-h-[58px] max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="text-center text-[14px] font-bold text-[#111218]">
                  {partner.projectName}
                </span>
              );

              const cardStyle = {
                backgroundColor: partner.clientColorTheme || "#ffffff",
              };
              const cardClasses =
                "group flex h-[104px] w-[160px] items-center justify-center overflow-hidden rounded-[16px] border border-black/[0.06] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] sm:w-[190px]";

              return partner.slug ? (
                <Link
                  key={partner.id || idx}
                  href={`/case-studies/${partner.slug}`}
                  style={cardStyle}
                  className={cardClasses}
                >
                  {cardContent}
                </Link>
              ) : (
                <div
                  key={partner.id || idx}
                  style={cardStyle}
                  className={cardClasses}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Teams Behind Section */}
      {experts.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                {product.teamSectionHeading?.trim() || "The teams behind"}
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                {product.teamSectionSubHeading?.trim() ||
                  `Building ${product.productName}`}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {experts.map((member) => {
              const photo = buildCdnUrl(
                member.memberAvatar || member.memberCover
              );
              return (
                <div
                  key={member.id}
                  className="flex w-[160px] flex-col sm:w-[210px] lg:w-[228px]"
                >
                  <div className="aspect-[4/4.6] w-full overflow-hidden rounded-[16px] bg-[#f2f2f2]">
                    {photo ? (
                      <img
                        src={photo}
                        alt={member.memberName || "Team member"}
                        className="size-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-[24px] font-bold text-[#6f6f6f]">
                        {member.memberName?.charAt(0) || "P"}
                      </div>
                    )}
                  </div>
                  <h3 className="mt-3 text-[15px] font-bold text-[#111218]">
                    {member.memberName}
                  </h3>
                  {member.memberDesignation &&
                    !BLOOD_GROUP_PATTERN.test(
                      member.memberDesignation.trim()
                    ) && (
                      <p className="mt-0.5 text-[12px] text-[#858792]">
                        {member.memberDesignation}
                      </p>
                    )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* FAQ Section matching Figma & Blog/Careers pages */}
      {showFaq && (
        <section className="relative z-10 w-full border-t border-black/[0.06] bg-white py-[80px]">
          <div className="mx-auto flex max-w-[820px] flex-col items-center gap-[40px] px-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <h2 className="text-[#111111]">
                <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                  {product.faqSection?.heading?.trim() ||
                    "Everything You Need to Know,"}
                </span>
                <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                  {product.faqSection?.subHeading?.trim() ||
                    "All in One Place."}
                </span>
              </h2>
              <p className="max-w-[620px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                {product.faqSection?.description?.trim() ||
                  "Everything you need to know about our services, products, AI capabilities, and how we turn ambitious ideas into meaningful outcomes."}
              </p>
            </div>

            <div className="flex w-full flex-col">
              {faqItems.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <div
                    key={`${num}-${faq.question}`}
                    className={`rounded-[14px] transition-colors ${
                      isOpen
                        ? "bg-[#f6f6f6] px-6 py-5"
                        : "border-b border-black/[0.08] px-4 py-5"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-center gap-6">
                        <span className="font-serif-italic text-[14px] text-[#b0b0b0]">
                          {num}
                        </span>
                        <span className="text-[16px] font-medium text-[#111111] md:text-[18px]">
                          {faq.question}
                        </span>
                      </div>
                      <span
                        className={`flex size-[28px] shrink-0 items-center justify-center rounded-full text-[16px] ${
                          isOpen
                            ? "bg-[#111111] text-white"
                            : "bg-[#f0f0f0] text-[#111111]"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && faq.answer && (
                      <p className="mt-3 pl-10 text-[15px] leading-[24px] text-[#6f6f6f]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

