"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSingleAiServiceBySlug } from "@/apollo/actions";
import {
  DEFAULT_AI_TECH_TABS,
  renderAiTechLogo,
  type TechTabConfig,
} from "@/components/ai/AiTechStackShared";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { DEFAULT_FAQS, FaqSection } from "@/components/shared/FaqSection";

type NavSectionId = "services-solutions" | "tech-stack" | "process" | "industries";

const CARD_DESCRIPTION_MAX_CHARS = 220;

function isLongDescription(text?: string | null): boolean {
  const trimmed = (text ?? "").trim();
  return trimmed.length > CARD_DESCRIPTION_MAX_CHARS || trimmed.includes("\n");
}

type GroupedRun<T> =
  | { type: "cards"; items: { item: T; cardNumber: number }[] }
  | { type: "prose"; items: T[] };

function groupByDescriptionLength<T>(
  items: T[],
  getDescription: (item: T) => string | null | undefined
): GroupedRun<T>[] {
  const runs: GroupedRun<T>[] = [];
  let cardNumber = 0;

  for (const item of items) {
    const isLong = isLongDescription(getDescription(item));
    const last = runs[runs.length - 1];

    if (isLong) {
      if (last && last.type === "prose") {
        last.items.push(item);
      } else {
        runs.push({ type: "prose", items: [item] });
      }
    } else {
      cardNumber += 1;
      if (last && last.type === "cards") {
        last.items.push({ item, cardNumber });
      } else {
        runs.push({ type: "cards", items: [{ item, cardNumber }] });
      }
    }
  }

  return runs;
}

export function AiServiceDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useSingleAiServiceBySlug(slug);
  const reduceMotion = useReducedMotion();
  const service = data?.getSingleAiService ?? null;

  const [activeNav, setActiveNav] = useState<NavSectionId>("services-solutions");
  const [activeTechTabIdx, setActiveTechTabIdx] = useState<number>(0);

  const sectionRefs = useRef<Record<NavSectionId, HTMLElement | null>>({
    "services-solutions": null,
    "tech-stack": null,
    process: null,
    industries: null,
  });
  const navScrollRef = useRef<HTMLElement>(null);
  const navBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const solutionsList = useMemo(
    () =>
      (service?.solutions ?? []).filter(
        (s) => s?.title?.trim() || s?.description?.trim()
      ),
    [service]
  );

  const techTabs: TechTabConfig[] = useMemo(() => {
    const raw = (service?.techStack ?? []).filter((t) => t?.category?.trim());
    if (raw.length === 0) return DEFAULT_AI_TECH_TABS;
    return raw.map((t, idx) => ({
      id: `${t.category}-${idx}`,
      label: t.category?.trim() || `Category ${idx + 1}`,
      items: (t.items ?? [])
        .filter((i) => i?.name?.trim())
        .map((i) => ({
          name: i.name?.trim() || "",
          logo: i.logo,
        })),
    }));
  }, [service]);

  const processSteps = useMemo(
    () =>
      (service?.process ?? []).filter(
        (p) => p?.title?.trim() || p?.description?.trim()
      ),
    [service]
  );

  const industriesList = useMemo(
    () =>
      (service?.industries ?? []).filter(
        (i) => i?.name?.trim() || i?.description?.trim()
      ),
    [service]
  );

  const faqItems = useMemo(() => {
    const raw = (service?.faqs ?? []).filter(
      (f) => f?.question?.trim() && f?.answer?.trim()
    );
    return raw.length > 0 ? raw : DEFAULT_FAQS;
  }, [service]);

  const sidebarItems = useMemo(() => {
    const items: { id: NavSectionId; label: string }[] = [];
    if (solutionsList.length > 0) {
      items.push({
        id: "services-solutions",
        label:
          service?.solutionsHeading?.trim() ||
          `${service?.title ? `${service.title} ` : ""}Services & Solutions`,
      });
    }
    if (techTabs.length > 0) {
      items.push({
        id: "tech-stack",
        label: service?.techStackHeading?.trim() || "AI Tech stack",
      });
    }
    if (processSteps.length > 0) {
      items.push({
        id: "process",
        label: service?.processHeading?.trim() || "Our Process",
      });
    }
    if (industriesList.length > 0) {
      items.push({
        id: "industries",
        label: service?.industriesHeading?.trim() || "Industries We Serve",
      });
    }
    return items;
  }, [
    service?.solutionsHeading,
    service?.title,
    service?.techStackHeading,
    service?.processHeading,
    service?.industriesHeading,
    solutionsList.length,
    techTabs.length,
    processSteps.length,
    industriesList.length,
  ]);

  useEffect(() => {
    if (sidebarItems.length <= 1) return;
    const observers: IntersectionObserver[] = [];

    sidebarItems.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(id);
            }
          });
        },
        { rootMargin: "-22% 0px -60% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [sidebarItems]);

  // Auto-center the active pill in the horizontal mobile tab bar whenever activeNav changes
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const navEl = navScrollRef.current;
    const activeBtn = navBtnRefs.current[activeNav];
    if (!navEl || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - navEl.clientWidth / 2 + activeBtn.clientWidth / 2;
    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeNav]);

  const scrollToSection = (id: NavSectionId) => {
    setActiveNav(id);
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (loading && !service) {
    return (
      <div className="relative flex min-h-[65vh] w-full items-center justify-center overflow-hidden bg-white">
        <AmbientPastelBg />
        <span className="relative z-10 size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="relative flex min-h-[60vh] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-white px-6 text-center">
        <AmbientPastelBg />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h1 className="text-[32px] font-bold text-[#111111]">
            AI Service Not Found
          </h1>
          <p className="max-w-[440px] text-[15px] text-[#6f6f6f]">
            We couldn&apos;t find the AI service you&apos;re looking for.
          </p>
          <ActionPill href="/ai">Back to AI</ActionPill>
        </div>
      </div>
    );
  }

  const badgeText = service.badge?.trim() || service.title;
  const heroHeading = service.heroHeading?.trim() || service.title;
  const heroSubHeading = service.heroSubHeading?.trim();
  const heroDescription =
    service.heroDescription?.trim() || service.shortDescription?.trim();
  const heroCtaText = service.heroCtaText?.trim() || "Let's Grow Your Visibility";
  const rawHeroCtaLink = service.heroCtaLink?.trim() || "/contact";
  const heroCtaLink =
    rawHeroCtaLink === "/contact" || rawHeroCtaLink === "/contact/"
      ? `/contact?service=ai&sub=${encodeURIComponent(service.slug || slug)}`
      : rawHeroCtaLink;
  const activeTechTab = techTabs[activeTechTabIdx] ?? techTabs[0];

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-14 pt-12 text-center md:px-10 md:pb-16 md:pt-16">
        {badgeText && (
          <span className="mb-5 inline-flex items-center rounded-full border border-black/[0.06] bg-white/95 px-4 py-1.5 text-[11px] font-medium tracking-[0.02em] text-[#333333] shadow-[0_3px_14px_rgba(0,0,0,0.06)] backdrop-blur-sm">
            {badgeText}
          </span>
        )}

        <h1 className="text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.14] tracking-[-0.02em] md:text-[52px] xl:text-[60px] xl:leading-[1.12]">
            {heroHeading}
          </span>
          {heroSubHeading && (
            <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.15] md:text-[54px] xl:text-[60px] xl:leading-[1.15]">
              {heroSubHeading}
            </span>
          )}
        </h1>

        {heroDescription && (
          <p className="mt-5 max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
            {heroDescription}
          </p>
        )}

        <div className="mt-7">
          <ActionPill
            href={heroCtaLink}
            className="h-[46px] px-7 text-[14px] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
          >
            {heroCtaText}
          </ActionPill>
        </div>
      </section>

      {/* 2. Sticky Sidebar + Stacked Content Sections (matching Case Study & Sub-Service Detail) */}
      {sidebarItems.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-2 md:px-10 md:pb-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[220px_1fr] xl:gap-16">
            {/* Left Sticky Navigation */}
            <aside className="sticky top-[70px] z-30 -mx-6 bg-white px-4 pb-2 pt-2 shadow-[0_6px_18px_rgba(17,17,17,0.04)] md:top-[88px] md:-mx-10 md:px-10 lg:top-[104px] lg:mx-0 lg:self-start lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="relative">
                <nav
                  ref={navScrollRef}
                  aria-label="AI service sections"
                  className="flex gap-2 overflow-x-auto pb-1 pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-black/[0.08] lg:pb-0 lg:pr-0"
                >
                  {sidebarItems.map((item) => {
                    const active = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          navBtnRefs.current[item.id] = el;
                        }}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-left text-[13px] transition-colors lg:relative lg:-ml-px lg:shrink lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-l-2 lg:bg-transparent lg:py-2.5 lg:pl-4 lg:pr-0 lg:text-[13.5px] lg:leading-[1.4] ${
                          active
                            ? "border-[#111218] bg-[#111218] font-medium text-white lg:border-[#111218] lg:bg-transparent lg:font-semibold lg:text-[#111218]"
                            : "border-black/[0.1] bg-white text-[#6f6f6f] hover:text-[#111218] lg:border-transparent lg:bg-transparent lg:font-normal lg:text-[#6f6f6f] lg:hover:text-[#111218]"
                        }`}
                      >
                        {item.label}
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
                    width: `${Math.round(((Math.max(0, sidebarItems.findIndex((s) => s.id === activeNav)) + 1) / sidebarItems.length) * 100)}%`,
                  }}
                />
              </div>
            </aside>

            {/* Right Stacked Sections */}
            <div className="flex flex-col gap-12">
              {/* Services & Solutions */}
              {solutionsList.length > 0 && (
                <div
                  id="services-solutions"
                  ref={(el) => {
                    sectionRefs.current["services-solutions"] = el;
                  }}
                  className="scroll-mt-[148px] lg:scroll-mt-[110px]"
                >
                  <h2 className="mb-4 text-[22px] font-bold tracking-[-0.015em] text-[#111111] md:text-[24px]">
                    {service.solutionsHeading?.trim() ||
                      `${service.title} Services & Solutions`}
                  </h2>
                  {service.solutionsSubHeading?.trim() && (
                    <p className="mb-4 text-[14px] leading-[22px] text-[#6f6f6f]">
                      {service.solutionsSubHeading}
                    </p>
                  )}

                  <div className="space-y-8">
                    {groupByDescriptionLength(solutionsList, (s) => s.description).map(
                      (run, runIdx) =>
                        run.type === "cards" ? (
                          <div
                            key={`sol-cards-${runIdx}`}
                            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                          >
                            {run.items.map(({ item, cardNumber }, idx) => (
                              <div
                                key={`${item.title}-${idx}`}
                                className="flex flex-col rounded-[18px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-black/[0.12] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
                              >
                                <span className="mb-3.5 inline-flex size-8 items-center justify-center rounded-full border border-black/[0.08] bg-[#f7f6f3] text-[11px] font-semibold text-[#111218]">
                                  {String(cardNumber).padStart(2, "0")}
                                </span>
                                {item.title && (
                                  <h3 className="text-[16px] font-bold leading-[1.35] text-[#111218]">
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
                        ) : (
                          <div
                            key={`sol-prose-${runIdx}`}
                            className="space-y-6 pt-2"
                          >
                            {run.items.map((item, idx) => (
                              <div
                                key={`${item.title}-${idx}`}
                                className="border-t border-black/[0.06] pt-6 first:border-t-0 first:pt-0"
                              >
                                {item.title && (
                                  <h3 className="text-[18px] font-bold leading-[1.35] text-[#111218]">
                                    {item.title}
                                  </h3>
                                )}
                                {item.description && (
                                  <p className="mt-2 whitespace-pre-line text-[14.5px] leading-[25px] text-[#5c5c5c]">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )
                    )}
                  </div>
                </div>
              )}

              {/* AI Tech stack */}
              {techTabs.length > 0 && (
                <div
                  id="tech-stack"
                  ref={(el) => {
                    sectionRefs.current["tech-stack"] = el;
                  }}
                  className="scroll-mt-[148px] lg:scroll-mt-[110px]"
                >
                  <h2 className="mb-4 text-[22px] font-bold tracking-[-0.015em] text-[#111111] md:text-[24px]">
                    {service.techStackHeading?.trim() || "AI Tech stack"}
                  </h2>

                  <div
                    role="tablist"
                    aria-label="AI tech stack categories"
                    className="mb-5 flex flex-wrap items-center gap-2"
                  >
                    {techTabs.map((tab, idx) => {
                      const active = idx === activeTechTabIdx;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveTechTabIdx(idx)}
                          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                            active
                              ? "border-[#111111] bg-[#111111] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
                              : "border-black/[0.08] bg-white text-[#494c52] hover:border-black/25 hover:text-[#111111]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {activeTechTab && (
                    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
                      {activeTechTab.items.map((tech, idx) => (
                        <div
                          key={`${tech.name}-${idx}`}
                          className="flex min-h-[118px] flex-col items-center justify-center gap-2.5 rounded-[14px] border border-black/[0.06] bg-white px-3 py-5 text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/[0.12] hover:shadow-[0_10px_22px_rgba(0,0,0,0.05)]"
                        >
                          {renderAiTechLogo(tech.name, tech.logo)}
                          <span className="text-[12.5px] font-semibold text-[#111218]">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Process */}
              {processSteps.length > 0 && (
                <div
                  id="process"
                  ref={(el) => {
                    sectionRefs.current["process"] = el;
                  }}
                  className="scroll-mt-[148px] lg:scroll-mt-[110px]"
                >
                  <h2 className="mb-5 text-[22px] font-bold tracking-[-0.015em] text-[#111111] md:text-[26px]">
                    {service.processHeading?.trim() || "Our Process"}
                  </h2>

                  <div className="space-y-8">
                    {groupByDescriptionLength(processSteps, (p) => p.description).map(
                      (run, runIdx) =>
                        run.type === "cards" ? (
                          <div
                            key={`proc-cards-${runIdx}`}
                            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                          >
                            {run.items.map(({ item: step, cardNumber }, idx) => {
                              const gradients = [
                                "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
                                "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
                                "from-[#f5f7f3] via-[#f1f5ec] to-[#eaf0e5]",
                                "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
                                "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
                                "from-[#f7f5fb] via-[#f2eff9] to-[#ebe6f6]",
                              ];
                              const gradient =
                                gradients[(cardNumber - 1) % gradients.length];
                              const numStr = String(cardNumber).padStart(
                                2,
                                "0"
                              );
                              return (
                                <motion.div
                                  key={`${step.title}-${idx}`}
                                  initial={
                                    reduceMotion
                                      ? undefined
                                      : { opacity: 0, y: 20 }
                                  }
                                  whileInView={
                                    reduceMotion
                                      ? undefined
                                      : { opacity: 1, y: 0 }
                                  }
                                  viewport={{ once: true, amount: 0.2 }}
                                  transition={{
                                    duration: 0.45,
                                    delay: Math.min(idx * 0.06, 0.24),
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  whileHover={
                                    reduceMotion ? undefined : { y: -3 }
                                  }
                                  className={`flex flex-col rounded-[20px] border border-[rgba(17,17,17,0.06)] bg-gradient-to-br ${gradient} p-6 transition-all duration-200 hover:border-[rgba(17,17,17,0.14)] hover:shadow-[0_14px_32px_-14px_rgba(17,17,17,0.1)]`}
                                >
                                  <span className="mb-3.5 inline-flex size-8 items-center justify-center rounded-full bg-[#111111] text-[11px] font-bold tabular-nums text-white">
                                    {numStr}
                                  </span>

                                  {step.title && (
                                    <h3 className="text-[17px] font-semibold leading-[1.35] text-[#111111]">
                                      {step.title}
                                    </h3>
                                  )}
                                  {step.description && (
                                    <p className="mt-2 text-[13.5px] leading-[22.5px] text-[#494c52]">
                                      {step.description}
                                    </p>
                                  )}
                                </motion.div>
                              );
                            })}
                          </div>
                        ) : (
                          <div
                            key={`proc-prose-${runIdx}`}
                            className="relative space-y-5 border-l-2 border-black/[0.08] pl-6 pt-1"
                          >
                            {run.items.map((step, idx) => (
                              <motion.div
                                key={`${step.title}-${idx}`}
                                initial={
                                  reduceMotion
                                    ? undefined
                                    : { opacity: 0, x: -12 }
                                }
                                whileInView={
                                  reduceMotion
                                    ? undefined
                                    : { opacity: 1, x: 0 }
                                }
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{
                                  duration: 0.4,
                                  delay: Math.min(idx * 0.06, 0.24),
                                }}
                                className="group relative rounded-[18px] border border-black/[0.06] bg-white/95 p-5 shadow-[0_4px_16px_-10px_rgba(15,23,42,0.06)] transition-all duration-200 hover:border-black/[0.13] hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.1)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-[31px] top-6 size-3 rounded-full border-2 border-white bg-[#111111] shadow-xs"
                                />
                                {step.title && (
                                  <h3 className="text-[18px] font-bold leading-[1.35] text-[#111218]">
                                    {step.title}
                                  </h3>
                                )}
                                {step.description && (
                                  <p className="mt-2 whitespace-pre-line text-[14.5px] leading-[25px] text-[#5c5c5c]">
                                    {step.description}
                                  </p>
                                )}
                              </motion.div>
                            ))}
                          </div>
                        )
                    )}
                  </div>
                </div>
              )}

              {/* Industries We Serve */}
              {industriesList.length > 0 && (
                <div
                  id="industries"
                  ref={(el) => {
                    sectionRefs.current["industries"] = el;
                  }}
                  className="scroll-mt-[148px] lg:scroll-mt-[110px]"
                >
                  <h2 className="mb-4 text-[22px] font-bold tracking-[-0.015em] text-[#111111] md:text-[24px]">
                    {service.industriesHeading?.trim() || "Industries We Serve"}
                  </h2>

                  <div className="space-y-8">
                    {groupByDescriptionLength(industriesList, (i) => i.description).map(
                      (run, runIdx) =>
                        run.type === "cards" ? (
                          <div
                            key={`ind-cards-${runIdx}`}
                            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                          >
                            {run.items.map(({ item: ind, cardNumber }, idx) => (
                              <div
                                key={`${ind.name}-${idx}`}
                                className="flex flex-col rounded-[18px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-black/[0.12] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
                              >
                                <span className="mb-3.5 inline-flex size-8 items-center justify-center rounded-full border border-black/[0.08] bg-[#f7f6f3] text-[11px] font-semibold text-[#111218]">
                                  {String(cardNumber).padStart(2, "0")}
                                </span>
                                {ind.name && (
                                  <h3 className="text-[16px] font-bold leading-[1.35] text-[#111218]">
                                    {ind.name}
                                  </h3>
                                )}
                                {ind.description && (
                                  <p className="mt-2 text-[13.5px] leading-[22px] text-[#6f6f6f]">
                                    {ind.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div
                            key={`ind-prose-${runIdx}`}
                            className="space-y-6 pt-2"
                          >
                            {run.items.map((ind, idx) => (
                              <div
                                key={`${ind.name}-${idx}`}
                                className="border-t border-black/[0.06] pt-6 first:border-t-0 first:pt-0"
                              >
                                {ind.name && (
                                  <h3 className="text-[18px] font-bold leading-[1.35] text-[#111218]">
                                    {ind.name}
                                  </h3>
                                )}
                                {ind.description && (
                                  <p className="mt-2 whitespace-pre-line text-[14.5px] leading-[25px] text-[#5c5c5c]">
                                    {ind.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 3. FAQ Section */}
      <FaqSection
        borderTop
        heading={service.faqHeading?.trim() || undefined}
        subHeading={service.faqSubHeading?.trim() || undefined}
        description={service.faqDescription?.trim() || undefined}
        items={faqItems}
      />
    </div>
  );
}
