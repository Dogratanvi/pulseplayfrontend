"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useProductBySlug } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { DEFAULT_FAQS, FaqSection } from "@/components/shared/FaqSection";
import { buildCdnUrl, extractYouTubeId, stripHtml } from "@/lib/media";

const BLOOD_GROUP_PATTERN = /^(A|B|AB|O)[+-]$/i;

function splitHeroHeading(title: string): { line1: string; line2: string } {
  const trimmed = title.trim();
  if (!trimmed) return { line1: "", line2: "" };

  // Split on " - " or " | " or ": " if present
  const sepMatch = trimmed.match(/^(.+?)\s*[-|:]\s*(.+)$/);
  if (sepMatch) {
    return { line1: sepMatch[1].trim(), line2: sepMatch[2].trim() };
  }

  const words = trimmed.split(/\s+/);
  if (words.length >= 3) {
    return {
      line1: words.slice(0, -1).join(" "),
      line2: words[words.length - 1],
    };
  }

  return { line1: trimmed, line2: "" };
}

export function ProductDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useProductBySlug(slug);
  const product = data?.getProductBySlug ?? null;

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const cards = useMemo(
    () =>
      (product?.cardsSection?.list ?? []).filter(
        (c) => c.title?.trim() || c.description?.trim()
      ),
    [product]
  );

  const videos = useMemo(
    () => (product?.videos ?? []).filter((v) => v?.url?.trim()),
    [product]
  );

  const faqItems = useMemo(() => {
    const raw = (product?.faqSection?.list ?? []).filter(
      (f) => f.question?.trim() || f.answer?.trim()
    );
    return raw.length > 0 ? raw : DEFAULT_FAQS;
  }, [product]);

  // Sync left sticky tab highlight with scrolled card
  useEffect(() => {
    if (cards.length <= 1) return;
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveCardIndex(idx);
            }
          });
        },
        { rootMargin: "-25% 0px -58% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [cards]);

  const scrollToCard = (idx: number) => {
    setActiveCardIndex(idx);
    cardRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  if (loading && !product) {
    return (
      <div className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden bg-white">
        <AmbientPastelBg />
        <span className="relative z-10 size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="relative flex min-h-[60vh] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-white px-6 text-center">
        <AmbientPastelBg />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h1 className="text-[32px] font-bold text-[#111111]">
            Product Not Found
          </h1>
          <p className="max-w-[440px] text-[15px] text-[#6f6f6f]">
            We couldn&apos;t find the product you&apos;re looking for.
          </p>
          <ActionPill href="/products">Back to Products</ActionPill>
        </div>
      </div>
    );
  }

  const shortBadge =
    product.productName?.split(/[-|:]/)[0]?.trim() || product.productName;
  const rawHeroTitle =
    product.heroSection?.title?.trim() || product.productName || "";
  const { line1: heroLine1, line2: heroLine2 } = splitHeroHeading(rawHeroTitle);
  const heroParagraph =
    product.heroSection?.paragraph?.trim() || stripHtml(product.para);
  const heroImage = buildCdnUrl(
    product.heroSection?.image ||
      product.image?.dashBoard ||
      product.image?.laptop ||
      product.image?.mobile
  );

  const activeVideo = videos[activeVideoIndex] ?? videos[0] ?? null;
  const activeVideoUrl = activeVideo?.url?.trim() || "";
  const activeYtId = activeVideoUrl ? extractYouTubeId(activeVideoUrl) : null;
  const activeUploadedVideoSrc =
    activeVideoUrl && !activeYtId ? buildCdnUrl(activeVideoUrl) : "";
  const activeVideoPoster =
    buildCdnUrl(activeVideo?.thumbnail) || heroImage || "";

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

  const ctaHref = product.ctaLink?.trim() || "/contact";
  const ctaLabel = product.ctaText?.trim() || "Book a Demo";

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Centered Hero Section with Video / YouTube / Image Showcase */}
      <section className="relative z-10 mx-auto flex max-w-[1160px] flex-col items-center px-6 pb-16 pt-10 text-center md:pb-20 md:pt-14">
        {shortBadge && (
          <span className="mb-4 inline-flex items-center rounded-full border border-black/[0.06] bg-white/95 px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-[#333333] uppercase shadow-[0_3px_12px_rgba(0,0,0,0.06)] backdrop-blur-sm">
            {shortBadge}
          </span>
        )}

        <h1 className="max-w-[840px] text-[#111111]">
          <span className="block text-[36px] font-bold leading-[1.14] tracking-[-0.02em] md:text-[50px] xl:text-[58px] xl:leading-[1.12]">
            {heroLine1}
          </span>
          {heroLine2 && (
            <span className="font-serif-italic mt-1 block text-[38px] font-normal leading-[1.15] md:text-[52px] xl:text-[58px] xl:leading-[1.15]">
              {heroLine2}
            </span>
          )}
        </h1>

        {heroParagraph && (
          <p className="mt-4 max-w-[660px] text-[14.5px] font-normal leading-[24px] text-[#6f6f6f] md:text-[15.5px] md:leading-[26px]">
            {heroParagraph}
          </p>
        )}

        <div className="mt-6">
          {/^https?:\/\//i.test(ctaHref) ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className="relative inline-flex h-[44px] items-center justify-center overflow-hidden rounded-full px-7 text-[14px] font-semibold text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02]"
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
            <ActionPill
              href={ctaHref}
              className="h-[44px] px-7 text-[14px] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
            >
              {ctaLabel}
            </ActionPill>
          )}
        </div>

        {/* Hero Media Showcase: Uploaded Video, YouTube Video, or Hero Image */}
        {(activeYtId || activeUploadedVideoSrc || heroImage) && (
          <div className="mt-10 w-full max-w-[900px]">
            <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-[20px] border border-black/[0.07] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
              {activeYtId ? (
                <iframe
                  key={activeYtId}
                  src={`https://www.youtube.com/embed/${activeYtId}?rel=0`}
                  title={activeVideo?.title || rawHeroTitle || "Product video"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="size-full border-0"
                />
              ) : activeUploadedVideoSrc ? (
                <video
                  key={activeUploadedVideoSrc}
                  src={activeUploadedVideoSrc}
                  poster={activeVideoPoster || undefined}
                  controls
                  playsInline
                  className="size-full bg-black object-cover"
                />
              ) : (
                <img
                  src={heroImage}
                  alt={rawHeroTitle || "Product preview"}
                  className="size-full object-cover"
                />
              )}
            </div>

            {/* Video selector pills if multiple videos are uploaded */}
            {videos.length > 1 && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {videos.map((vid, idx) => (
                  <button
                    key={`${vid.url}-${idx}`}
                    type="button"
                    onClick={() => setActiveVideoIndex(idx)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                      idx === activeVideoIndex
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-black/[0.08] bg-white text-[#494c52] hover:border-black/25 hover:text-[#111111]"
                    }`}
                  >
                    {vid.title?.trim() || `Video ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 2. Sticky Left Tabs + Stacked White Cards Section (matching Screenshots 1 & 2) */}
      {showCards && (
        <section className="relative z-10 mx-auto max-w-[1120px] px-6 pb-20 pt-4 md:pb-24">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[200px_1fr] lg:gap-12">
            {/* Left Sticky Tab Navigation */}
            <aside className="lg:sticky lg:top-[110px]">
              <nav
                aria-label="Product sections"
                className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
              >
                {cards.map((card, idx) => {
                  const label = card.title?.trim() || `Section ${idx + 1}`;
                  const active = idx === activeCardIndex;
                  return (
                    <button
                      key={`${label}-${idx}`}
                      type="button"
                      onClick={() => scrollToCard(idx)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-left text-[13.5px] transition-all lg:rounded-none lg:border-l-2 lg:px-4 lg:py-2.5 lg:whitespace-normal ${
                        active
                          ? "bg-[#111111] font-semibold text-white lg:border-[#111111] lg:bg-transparent lg:text-[#111111]"
                          : "border border-black/10 bg-white/80 font-medium text-[#6f6f6f] hover:text-[#111111] lg:border-0 lg:border-l lg:border-black/[0.08] lg:bg-transparent"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Stacked White Cards */}
            <div className="flex flex-col gap-4">
              {cards.map((card, idx) => {
                const cardTags = (card.tags ?? [])
                  .map((t) => t?.trim())
                  .filter((t): t is string => Boolean(t));
                const maxVisible = idx === 0 ? 10 : 5;
                const visibleCardTags = cardTags.slice(0, maxVisible);
                const extraTagCount = cardTags.length - visibleCardTags.length;
                const cardHref = card.link?.trim() || "/contact";
                const isActive = idx === activeCardIndex;

                return (
                  <div
                    key={`${card.title}-${idx}`}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`rounded-[16px] border bg-white/95 px-7 py-6 backdrop-blur-sm transition-all duration-300 md:px-8 md:py-7 ${
                      isActive
                        ? "border-black/[0.11] shadow-[0_10px_28px_rgba(0,0,0,0.045)]"
                        : "border-black/[0.06] shadow-[0_2px_10px_rgba(0,0,0,0.018)] hover:border-black/[0.11]"
                    }`}
                  >
                    {card.title && (
                      <h2 className="text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111218] md:text-[21px]">
                        {card.title}
                      </h2>
                    )}

                    {card.description && (
                      <p className="mt-2 text-[13.5px] leading-[22px] text-[#6f6f6f] md:text-[14px]">
                        {card.description}
                      </p>
                    )}

                    {visibleCardTags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {visibleCardTags.map((tag, tIdx) => (
                          <span
                            key={`${tag}-${tIdx}`}
                            className="rounded-full border border-black/[0.06] bg-[#f8f8fa] px-3 py-1 text-[11px] font-medium text-[#3a3c42]"
                          >
                            {tag}
                          </span>
                        ))}
                        {extraTagCount > 0 && (
                          <span className="rounded-full border border-black/[0.06] bg-[#f8f8fa] px-2.5 py-1 text-[11px] font-medium text-[#3a3c42]">
                            +{extraTagCount}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-4 pt-0.5">
                      {/^https?:\/\//i.test(cardHref) ? (
                        <a
                          href={cardHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#111218] underline underline-offset-4 transition-opacity hover:opacity-75"
                        >
                          Know More
                        </a>
                      ) : (
                        <Link
                          href={cardHref}
                          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#111218] underline underline-offset-4 transition-opacity hover:opacity-75"
                        >
                          Know More
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Optional Infrastructure Section */}
      {showInfra && (
        <section
          id="infrastructure"
          className="relative z-10 mx-auto max-w-[1120px] px-6 py-16"
        >
          <div className="mx-auto mb-12 flex max-w-[760px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              {product.infrastructureSection?.heading && (
                <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px] xl:text-[46px]">
                  {product.infrastructureSection.heading}
                </span>
              )}
              {product.infrastructureSection?.subHeading && (
                <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
                  {product.infrastructureSection.subHeading}
                </span>
              )}
            </h2>
            {product.infrastructureSection?.description && (
              <p className="max-w-[640px] text-[15px] leading-[26px] text-[#6f6f6f] md:text-[16px]">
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
        <section className="relative z-10 mx-auto max-w-[1120px] px-6 py-16">
          <div className="mx-auto mb-10 flex max-w-[760px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px] xl:text-[46px]">
                Key Capabilities &amp;
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
                Platform Highlights.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {keyFeatures.map((feat, idx) => (
              <div
                key={`${feat.title}-${idx}`}
                className="rounded-[16px] border border-black/[0.06] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
              >
                <h3 className="text-[18px] font-bold text-[#111218]">
                  {feat.title}
                </h3>
                {feat.paragraph && (
                  <p className="mt-2 text-[14px] leading-[22px] text-[#6f6f6f]">
                    {stripHtml(feat.paragraph)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Trusted Partners Section (matching Screenshot 3) */}
      {showPartners && (
        <section className="relative z-10 mx-auto max-w-[1120px] px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px] xl:text-[46px]">
                {product.trustedPartnersSection?.heading?.trim() ||
                  "Trusted by Communities,"}
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
                {product.trustedPartnersSection?.subHeading?.trim() ||
                  "Built for Connection."}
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
                  className="max-h-[48px] max-w-[130px] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="text-center text-[14px] font-bold text-[#111218]">
                  {partner.projectName}
                </span>
              );

              const cardClasses =
                "group flex h-[96px] w-[155px] items-center justify-center overflow-hidden rounded-[14px] border border-black/[0.07] bg-white p-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] sm:w-[175px]";

              return partner.slug ? (
                <Link
                  key={partner.id || idx}
                  href={`/case-studies/${partner.slug}`}
                  className={cardClasses}
                >
                  {cardContent}
                </Link>
              ) : (
                <div key={partner.id || idx} className={cardClasses}>
                  {cardContent}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Teams Behind Section with Portrait Overlay Cards (matching Screenshot 3) */}
      {experts.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1120px] px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px] xl:text-[46px]">
                {product.teamSectionHeading?.trim() || "The teams behind"}
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
                {product.teamSectionSubHeading?.trim() ||
                  `Building ${shortBadge}`}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {experts.map((member) => {
              const photo = buildCdnUrl(
                member.memberAvatar || member.memberCover
              );
              const designation =
                member.memberDesignation &&
                !BLOOD_GROUP_PATTERN.test(member.memberDesignation.trim())
                  ? member.memberDesignation.trim()
                  : "";

              const cardInner = (
                <div className="group relative aspect-[3/3.8] w-[210px] overflow-hidden rounded-[16px] bg-[#f2f2f2] shadow-[0_10px_28px_rgba(0,0,0,0.08)] sm:w-[240px]">
                  {photo ? (
                    <img
                      src={photo}
                      alt={member.memberName || "Team member"}
                      className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center bg-[#e5e7eb] text-[28px] font-bold text-[#6f6f6f]">
                      {member.memberName?.charAt(0) || "P"}
                    </div>
                  )}

                  {/* Bottom dark gradient overlay with white name & role */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                    <h3 className="text-[14.5px] font-semibold leading-[1.25] text-white">
                      {member.memberName}
                    </h3>
                    {designation && (
                      <p className="mt-0.5 text-[11.5px] leading-[16px] text-white/80">
                        {designation}
                      </p>
                    )}
                  </div>
                </div>
              );

              return member.slug ? (
                <Link key={member.id} href={`/team/${member.slug}`}>
                  {cardInner}
                </Link>
              ) : (
                <div key={member.id}>{cardInner}</div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. FAQ Section (matching Screenshot 3) */}
      {showFaq && (
        <FaqSection
          borderTop
          heading={product.faqSection?.heading?.trim() || undefined}
          subHeading={product.faqSection?.subHeading?.trim() || undefined}
          description={product.faqSection?.description?.trim() || undefined}
          items={faqItems}
        />
      )}
    </div>
  );
}
