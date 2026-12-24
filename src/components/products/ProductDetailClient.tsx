"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useProductBySlug } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { DEFAULT_FAQS, FaqSection } from "@/components/shared/FaqSection";
import { TrustedBrandsSlider } from "@/components/shared/TrustedBrandsSlider";
import { Team3DCard } from "@/components/team/TeamListingClient";
import { buildCdnUrl, extractYouTubeId, stripHtml } from "@/lib/media";

function splitHeroHeading(title: string): { line1: string; line2: string } {
  const trimmed = title.trim();
  if (!trimmed) return { line1: "", line2: "" };

  // 1. Explicit newline separator
  const newlineParts = trimmed
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (newlineParts.length >= 2) {
    return {
      line1: newlineParts[0],
      line2: newlineParts.slice(1).join(" "),
    };
  }

  // 2. Explicit punctuation separator (-, |, :)
  const sepMatch = trimmed.match(/^(.+?)\s*[-|:]\s*(.+)$/);
  if (sepMatch) {
    return { line1: sepMatch[1].trim(), line2: sepMatch[2].trim() };
  }

  // 3. Comma split matching service headings
  const commaIdx = trimmed.indexOf(",");
  if (commaIdx > 6 && commaIdx < trimmed.length - 4) {
    return {
      line1: trimmed.slice(0, commaIdx + 1).trim(),
      line2: trimmed.slice(commaIdx + 1).trim(),
    };
  }

  // 4. Sentence boundary split (keeps full sentences together on each line)
  const sentences = trimmed
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sentences.length >= 2) {
    if (sentences.length === 3) {
      return {
        line1: sentences[0],
        line2: sentences.slice(1).join(" "),
      };
    }

    const totalWords = trimmed.split(/\s+/).length;
    let bestIdx = 1;
    let bestDiff = Infinity;
    for (let i = 1; i < sentences.length; i++) {
      const leftWords = sentences.slice(0, i).join(" ").split(/\s+/).length;
      const rightWords = totalWords - leftWords;
      const diff = Math.abs(leftWords - rightWords);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    return {
      line1: sentences.slice(0, bestIdx).join(" "),
      line2: sentences.slice(bestIdx).join(" "),
    };
  }

  // 5. Fallback balanced split for multi-word titles so two-font style always renders
  const words = trimmed.split(/\s+/);
  if (words.length >= 2) {
    const splitAt = Math.ceil(words.length / 2);
    return {
      line1: words.slice(0, splitAt).join(" "),
      line2: words.slice(splitAt).join(" "),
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
  const navScrollRef = useRef<HTMLElement>(null);
  const navBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const cards = useMemo(
    () =>
      (product?.cardsSection?.list ?? []).filter(
        (c) =>
          c.title?.trim() ||
          c.description?.trim() ||
          c.tableHtml?.trim() ||
          (c.contentBlocks ?? []).some((b) => b?.content?.trim())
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

  // Auto-center the active pill in the horizontal mobile tab bar whenever activeCardIndex changes
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const navEl = navScrollRef.current;
    const activeBtn = navBtnRefs.current[activeCardIndex];
    if (!navEl || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - navEl.clientWidth / 2 + activeBtn.clientWidth / 2;
    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeCardIndex]);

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
    product.heroSection?.badge?.trim() ||
    product.productName?.split(/[-|:]/)[0]?.trim() ||
    product.productName;
  const rawHeroTitle =
    product.heroSection?.title?.trim() || product.productName || "";
  const { line1: heroLine1, line2: heroLine2 } = splitHeroHeading(rawHeroTitle);
  const heroParagraph =
    product.heroSection?.paragraph?.trim() || stripHtml(product.para);
  const heroSecondaryText = product.heroSection?.secondaryCtaText?.trim() || "";
  const heroSecondaryLink =
    product.heroSection?.secondaryCtaLink?.trim() || "/contact";
  const heroNote = product.heroSection?.note?.trim() || "";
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
  const sidebarHeading =
    product.cardsSection?.sidebarHeading?.trim() || "On this page";

  const platformList = (product.platformSection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showPlatform = platformList.length > 0;

  const aiList = (product.aiSection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showAi = aiList.length > 0;

  const stepsList = (product.stepsSection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showSteps = stepsList.length > 0;

  const experiencesList = (product.experiencesSection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showExperiences = experiencesList.length > 0;

  const integrationsList = (product.integrationsSection?.list ?? []).filter(
    (item) => item.name?.trim() || item.image?.trim()
  );
  const showIntegrations = integrationsList.length > 0;

  const controlList = (product.controlSection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showControl = controlList.length > 0;

  const whyList = (product.whySection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showWhy = whyList.length > 0;

  const showCta = Boolean(product.ctaSection?.heading?.trim());

  const infraList = (product.infrastructureSection?.list ?? []).filter(
    (item) => item.title?.trim() || item.description?.trim()
  );
  const showInfra = false;

  const trustedBrands = product.trustedPartnersSection?.enabled
    ? (product.trustedPartnersSection?.partners ?? [])
        .filter(Boolean)
        .map((partner, idx) => ({
          key: partner.id || `brand-${idx}`,
          label: partner.projectName?.trim() || "Brand",
          logoUrl: buildCdnUrl(
            partner.projectLogoTransparent ||
              partner.projectLogo ||
              partner.sliderImage
          ),
          slug: partner.slug?.trim() || null,
          bgColor: "#ffffff",
        }))
    : [];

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
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-16 pt-10 text-center md:px-10 md:pb-20 md:pt-14">
        {shortBadge && (
          <span className="mb-4 inline-flex items-center rounded-full border border-black/[0.06] bg-white/95 px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-[#333333] uppercase shadow-[0_3px_12px_rgba(0,0,0,0.06)] backdrop-blur-sm">
            {shortBadge}
          </span>
        )}

        <h1 className="text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[54px] xl:text-[64px]">
            {heroLine1}
          </span>
          {heroLine2 && (
            <span className="font-serif-italic mt-1.5 block text-[40px] font-normal leading-[1.15] text-[#222222] md:text-[56px] xl:text-[64px]">
              {heroLine2}
            </span>
          )}
        </h1>

        {heroParagraph && (
          <p className="mt-5 max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
            {heroParagraph}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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

          {heroSecondaryText &&
            (/^https?:\/\//i.test(heroSecondaryLink) ? (
              <a
                href={heroSecondaryLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[44px] items-center justify-center rounded-full border border-black/[0.08] bg-white px-7 text-[14px] font-semibold text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition hover:scale-[1.02] hover:border-black/20"
              >
                {heroSecondaryText}
              </a>
            ) : (
              <Link
                href={heroSecondaryLink}
                className="inline-flex h-[44px] items-center justify-center rounded-full border border-black/[0.08] bg-white px-7 text-[14px] font-semibold text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition hover:scale-[1.02] hover:border-black/20"
              >
                {heroSecondaryText}
              </Link>
            ))}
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

            {heroNote && (
              <p className="mt-5 text-[12.5px] font-medium text-[#6f6f6f]">
                {heroNote}
              </p>
            )}
          </div>
        )}
      </section>

      {/* 2. Sticky Left Tabs + Scroll-Spy Cards (Matches Case Study & Sub-Service Detail Design) */}
      {showCards && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-4 md:px-10 md:pb-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[220px_1fr] xl:gap-16">
            {/* Left Sticky Navigation matching Case Study Detail page */}
            <aside className="sticky top-[70px] z-30 -mx-6 bg-white px-4 pb-2 pt-2 shadow-[0_6px_18px_rgba(17,17,17,0.04)] md:top-[88px] md:-mx-10 md:px-10 lg:top-[104px] lg:mx-0 lg:self-start lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="relative">
                <nav
                  ref={navScrollRef}
                  aria-label="Product sections"
                  className="flex gap-2 overflow-x-auto pb-1 pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-black/[0.08] lg:pb-0 lg:pr-0"
                >
                  {cards.map((card, idx) => {
                    const label = card.title?.trim() || `Section ${idx + 1}`;
                    const active = idx === activeCardIndex;
                    return (
                      <button
                        key={`${label}-${idx}`}
                        ref={(el) => {
                          navBtnRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => scrollToCard(idx)}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-left text-[13px] transition-colors lg:relative lg:-ml-px lg:shrink lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-l-2 lg:bg-transparent lg:py-2.5 lg:pl-4 lg:pr-0 lg:text-[13.5px] lg:leading-[1.4] ${
                          active
                            ? "border-[#111218] bg-[#111218] font-medium text-white lg:border-[#111218] lg:bg-transparent lg:font-semibold lg:text-[#111218]"
                            : "border-black/[0.1] bg-white text-[#6f6f6f] hover:text-[#111218] lg:border-transparent lg:bg-transparent lg:font-normal lg:text-[#6f6f6f] lg:hover:text-[#111218]"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </nav>

                {/* Right-edge scroll cue fade on mobile */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent lg:hidden"
                />
              </div>

              {/* Subtle reading progress bar along bottom edge on mobile */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-black/[0.05] lg:hidden"
              >
                <div
                  className="h-full bg-[#111218] transition-all duration-300 ease-out"
                  style={{
                    width: `${Math.round(((activeCardIndex + 1) / cards.length) * 100)}%`,
                  }}
                />
              </div>
            </aside>

            {/* Right Stacked Cards — clean white cards with scroll-spy focus */}
            <div className="flex flex-col gap-6 md:gap-8">
              {cards.map((card, idx) => {
                const cardTags = (card.tags ?? [])
                  .map((t) => t?.trim())
                  .filter((t): t is string => Boolean(t));
                const isActiveCard = idx === activeCardIndex;

                return (
                  <div
                    key={`${card.title}-${idx}`}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`scroll-mt-[148px] lg:scroll-mt-28 origin-center rounded-[20px] bg-white px-6 py-7 transition-all duration-500 ease-out will-change-transform md:px-9 md:py-8 ${
                      isActiveCard
                        ? "scale-[1.02] opacity-100 shadow-[0_14px_40px_rgba(17,18,24,0.08)]"
                        : "scale-[0.98] opacity-75 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
                    }`}
                  >
                    {card.title && (
                      <h2 className="text-[20px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111218] md:text-[22px]">
                        {card.title}
                      </h2>
                    )}

                    {(() => {
                      const orderedBlocks = (card.contentBlocks ?? [])
                        .filter(
                          (b): b is NonNullable<typeof b> =>
                            Boolean(b && b.content?.trim())
                        )
                        .map((b, bIdx) => ({
                          type: b.type === "table" ? "table" : "description",
                          content: b.content!.trim(),
                          order: typeof b.order === "number" ? b.order : bIdx,
                        }))
                        .sort((a, b) => a.order - b.order);

                      const descClass =
                        "mt-3 text-[14px] leading-[23px] text-[#555555] md:text-[14.5px] [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-3 [&_h2]:text-[17px] [&_h2]:font-bold [&_h2]:text-[#111218] [&_h3]:mt-2.5 [&_h3]:text-[15.5px] [&_h3]:font-semibold [&_h3]:text-[#111218] [&_li]:my-1 [&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-2 [&_strong]:font-semibold [&_strong]:text-[#111218] [&_ul]:mt-2.5 [&_ul]:grid [&_ul]:grid-cols-1 [&_ul]:list-disc [&_ul]:gap-x-8 [&_ul]:pl-5 sm:[&_ul]:grid-cols-2";
                      const tableClass =
                        "mt-5 overflow-x-auto rounded-[12px] border border-black/[0.08] bg-white [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-[13.5px] [&_tbody_tr]:border-t [&_tbody_tr]:border-black/[0.06] [&_tbody_tr:hover]:bg-[#faf8f4] [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_td]:text-[#3a3c42] [&_th]:bg-[#f7f4ee] [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold [&_th]:text-[#111218] [&_thead_tr]:border-b [&_thead_tr]:border-black/[0.08]";

                      if (orderedBlocks.length > 0) {
                        return orderedBlocks.map((block, bIdx) =>
                          block.type === "table" ? (
                            <div
                              key={`blk-tbl-${idx}-${bIdx}`}
                              className={tableClass}
                              dangerouslySetInnerHTML={{
                                __html: block.content,
                              }}
                            />
                          ) : /<[a-z][\s\S]*>/i.test(block.content) ? (
                            <div
                              key={`blk-desc-${idx}-${bIdx}`}
                              className={descClass}
                              dangerouslySetInnerHTML={{
                                __html: block.content,
                              }}
                            />
                          ) : (
                            <p
                              key={`blk-desc-${idx}-${bIdx}`}
                              className="mt-3 text-[14px] leading-[23px] text-[#555555] md:text-[14.5px]"
                            >
                              {block.content}
                            </p>
                          )
                        );
                      }

                      return (
                        <>
                          {card.description &&
                            (/<[a-z][\s\S]*>/i.test(card.description) ? (
                              <div
                                className={descClass}
                                dangerouslySetInnerHTML={{
                                  __html: card.description,
                                }}
                              />
                            ) : (
                              <p className="mt-2 text-[14px] leading-[23px] text-[#555555] md:text-[14.5px]">
                                {card.description}
                              </p>
                            ))}

                          {card.tableHtml?.trim() && (
                            <div
                              className={tableClass}
                              dangerouslySetInnerHTML={{
                                __html: card.tableHtml,
                              }}
                            />
                          )}
                        </>
                      );
                    })()}

                    {cardTags.length > 0 && (
                      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                        {cardTags.map((tag, tIdx) => (
                          <li
                            key={`${tag}-${tIdx}`}
                            className="flex items-start gap-2.5 text-[13.5px] leading-[20px] text-[#3a3c42]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[8px] size-1.5 shrink-0 rounded-full bg-[#3a3c42]"
                            />
                            <span>{tag}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {card.link?.trim() && (
                      <div className="mt-5 pt-0.5">
                        {/^https?:\/\//i.test(card.link.trim()) ? (
                          <a
                            href={card.link.trim()}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#111218] underline underline-offset-4 transition-opacity hover:opacity-75"
                          >
                            Know More
                          </a>
                        ) : (
                          <Link
                            href={card.link.trim()}
                            className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#111218] underline underline-offset-4 transition-opacity hover:opacity-75"
                          >
                            Know More
                          </Link>
                        )}
                      </div>
                    )}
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
          className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-10"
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
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-10">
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

      {/* 3a. One Connected Platform Section */}
      {showPlatform && (
        <section className="relative z-10 w-full bg-[#FBF7F2] py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto mb-10 max-w-[760px] text-center">
              <h2 className="text-[#111111]">
                {product.platformSection?.heading && (
                  <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                    {product.platformSection.heading}
                  </span>
                )}
                {product.platformSection?.subHeading && (
                  <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                    {product.platformSection.subHeading}
                  </span>
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {platformList.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-[16px] border border-black/[0.06] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.025)]"
                >
                  {item.title && (
                    <h3 className="text-[17px] font-bold text-[#111218]">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="mt-1 text-[13px] text-[#6f6f6f]">
                      {item.description}
                    </p>
                  )}
                  {(item.tags ?? []).filter(Boolean).length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {(item.tags ?? []).filter(Boolean).map((tag, tIdx) => (
                        <li
                          key={`${tag}-${tIdx}`}
                          className="flex items-start gap-2 text-[13px] leading-[19px] text-[#3a3c42]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#3a3c42]"
                          />
                          <span>{tag}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {(product.platformSection?.footerTitle?.trim() ||
              product.platformSection?.footerDescription?.trim()) && (
              <div className="mt-5 rounded-[16px] border border-black/[0.06] bg-white px-7 py-5 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
                {product.platformSection?.footerTitle && (
                  <h3 className="text-[16px] font-bold text-[#111218]">
                    {product.platformSection.footerTitle}
                  </h3>
                )}
                {product.platformSection?.footerDescription && (
                  <p className="mt-1 text-[13.5px] text-[#6f6f6f]">
                    {product.platformSection.footerDescription}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3b. Intelligent / AI Automation Grid */}
      {showAi && (
        <section className="relative z-10 w-full bg-white py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto mb-10 max-w-[760px] text-center">
              <h2 className="text-[#111111]">
                {product.aiSection?.heading && (
                  <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                    {product.aiSection.heading}
                  </span>
                )}
                {product.aiSection?.subHeading && (
                  <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                    {product.aiSection.subHeading}
                  </span>
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {aiList.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-[16px] border border-black/[0.07] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.025)]"
                >
                  {item.title && (
                    <h3 className="text-[17px] font-bold text-[#111218]">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="mt-2 text-[13.5px] leading-[22px] text-[#6f6f6f]">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3c. Steps Section (Screenshot 4 top) */}
      {showSteps && (
        <section className="relative z-10 w-full bg-white py-14 md:py-18">
          <div className="mx-auto max-w-[820px] px-6">
            <div className="mx-auto mb-10 text-center">
              <h2 className="text-[#111111]">
                {product.stepsSection?.heading && (
                  <span className="block text-[30px] font-bold leading-[1.18] md:text-[38px]">
                    {product.stepsSection.heading}
                  </span>
                )}
                {product.stepsSection?.subHeading && (
                  <span className="font-serif-italic mt-1 block text-[32px] font-normal leading-[1.18] md:text-[40px]">
                    {product.stepsSection.subHeading}
                  </span>
                )}
              </h2>
            </div>

            <div className="flex flex-col gap-3.5">
              {stepsList.map((step, idx) => (
                <div key={`${step.title}-${idx}`} className="flex items-start gap-4">
                  <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[13px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <div
                    style={{
                      backgroundColor:
                        step.bgColor?.trim() ||
                        ["#f1f4fa", "#eef5f1", "#f5f1fa", "#faf3ea", "#faeff1"][
                          idx % 5
                        ],
                    }}
                    className="flex-1 rounded-[14px] px-6 py-4"
                  >
                    {step.title && (
                      <h3 className="text-[16px] font-bold text-[#111218]">
                        {step.title}
                      </h3>
                    )}
                    {step.description && (
                      <p className="mt-1 text-[13.5px] leading-[20px] text-[#555555]">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3d. Experiences / Use Cases Grid */}
      {showExperiences && (
        <section className="relative z-10 w-full bg-[#FBF7F2] py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto mb-10 max-w-[760px] text-center">
              <h2 className="text-[#111111]">
                {product.experiencesSection?.heading && (
                  <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                    {product.experiencesSection.heading}
                  </span>
                )}
                {product.experiencesSection?.subHeading && (
                  <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                    {product.experiencesSection.subHeading}
                  </span>
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {experiencesList.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-[16px] border border-black/[0.06] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.025)]"
                >
                  {item.title && (
                    <h3 className="text-[17px] font-bold text-[#111218]">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="mt-2 text-[13.5px] leading-[22px] text-[#6f6f6f]">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3e. Connect the Tools / Integrations Logos (Uploaded Images) */}
      {showIntegrations && (
        <section className="relative z-10 w-full bg-white py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mb-10 text-center">
              <h2 className="text-[#111111]">
                <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                  {product.integrationsSection?.heading?.trim() ||
                    "Connect the Tools"}
                </span>
                <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                  {product.integrationsSection?.subHeading?.trim() ||
                    "Your Team Already Uses."}
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {integrationsList.map((tool, idx) => {
                const imgSrc = buildCdnUrl(tool.image);
                return (
                  <div
                    key={`${tool.name}-${idx}`}
                    className="flex min-h-[104px] min-w-[150px] max-w-[200px] flex-col items-center justify-center gap-2 rounded-[14px] border border-black/[0.07] bg-white px-5 py-4 text-center shadow-[0_2px_10px_rgba(0,0,0,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
                  >
                    {imgSrc && (
                      <img
                        src={imgSrc}
                        alt={tool.name || "Integration"}
                        className="max-h-[40px] max-w-[130px] object-contain"
                      />
                    )}
                    {tool.name?.trim() && (
                      <span className="text-center text-[13px] font-semibold leading-[1.3] text-[#111218]">
                        {tool.name.trim()}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3f. Control / Permissions Grid */}
      {showControl && (
        <section className="relative z-10 w-full bg-[#FBF7F2] py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto mb-10 max-w-[760px] text-center">
              <h2 className="text-[#111111]">
                {product.controlSection?.heading && (
                  <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                    {product.controlSection.heading}
                  </span>
                )}
                {product.controlSection?.subHeading && (
                  <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                    {product.controlSection.subHeading}
                  </span>
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {controlList.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-[16px] border border-black/[0.06] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.025)]"
                >
                  {item.title && (
                    <h3 className="text-[16px] font-bold text-[#111218]">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="mt-2 text-[13px] leading-[20px] text-[#6f6f6f]">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3g. Why Choose Grid */}
      {showWhy && (
        <section className="relative z-10 w-full bg-white py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto mb-10 max-w-[760px] text-center">
              <h2 className="text-[#111111]">
                {product.whySection?.heading && (
                  <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                    {product.whySection.heading}
                  </span>
                )}
                {product.whySection?.subHeading && (
                  <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                    {product.whySection.subHeading}
                  </span>
                )}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {whyList.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-[16px] border border-black/[0.07] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.025)]"
                >
                  {item.title && (
                    <h3 className="text-[17px] font-bold text-[#111218]">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="mt-2 text-[13.5px] leading-[21px] text-[#6f6f6f]">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Trusted By Brands Slider (Matches Service Detail Design) */}
      {trustedBrands.length > 0 && (
        <TrustedBrandsSlider
          brands={trustedBrands}
          heading={
            product.trustedPartnersSection?.heading?.trim() ||
            "Trusted By Brands,"
          }
          subHeading={
            product.trustedPartnersSection?.subHeading?.trim() ||
            "Chosen for Performance."
          }
        />
      )}

      {/* 5. The People Behind / Team Experts (Matches Service Detail Design) */}
      {experts.length > 0 && (
        <section className="relative z-10 w-full px-6 py-16 md:px-10">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[40px]">
                {product.teamSectionHeading?.trim() || "The People Behind,"}
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                {product.teamSectionSubHeading?.trim() ||
                  "Every Winning Campaign."}
              </span>
            </h2>
          </div>

          <ul className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {experts.map((member, idx) => (
              <Team3DCard
                key={member.id}
                slug={member.slug}
                name={member.memberName?.trim() || "Team Member"}
                designation={member.memberDesignation}
                img={buildCdnUrl(member.memberCover || member.memberAvatar)}
                index={idx}
              />
            ))}
          </ul>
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

      {/* 6. Bottom CTA Banner Section */}
      {showCta && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
          <div className="relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-gradient-to-br from-[#EFEAFA] via-[#F6F2F4] to-[#FCEEE0] px-8 py-14 text-center shadow-[0_16px_48px_rgba(0,0,0,0.05)] md:px-14 md:py-16">
            <h2 className="mx-auto max-w-[680px] text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111] md:text-[42px]">
              {product.ctaSection?.heading}
            </h2>
            {product.ctaSection?.description && (
              <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-[24px] text-[#555555] md:text-[16px]">
                {product.ctaSection.description}
              </p>
            )}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {product.ctaSection?.primaryButtonText?.trim() && (
                <ActionPill
                  href={product.ctaSection.primaryButtonLink?.trim() || "/contact"}
                  className="h-[46px] px-7 text-[14px]"
                >
                  {product.ctaSection.primaryButtonText.trim()}
                </ActionPill>
              )}
              {product.ctaSection?.secondaryButtonText?.trim() && (
                <Link
                  href={
                    product.ctaSection.secondaryButtonLink?.trim() || "/contact"
                  }
                  className="inline-flex h-[46px] items-center justify-center rounded-full border border-black/[0.08] bg-white px-7 text-[14px] font-semibold text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition hover:scale-[1.02] hover:border-black/20"
                >
                  {product.ctaSection.secondaryButtonText.trim()}
                </Link>
              )}
            </div>
            {product.ctaSection?.note?.trim() && (
              <p className="mt-5 text-[12.5px] font-medium text-[#6f6f6f]">
                {product.ctaSection.note.trim()}
              </p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
