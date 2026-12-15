"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useServiceBySlug,
  useServicesExpert,
} from "@/apollo/actions";
import type { BackendTeamMember } from "@/apollo/queries";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl } from "@/lib/media";
import { resolveMatchedExperts } from "@/lib/services";

export function ServiceDetailClient({ slug }: { slug: string }) {
  const { data: serviceData, loading } = useServiceBySlug(slug);
  const service = serviceData?.getServicesBySlug ?? null;

  const { data: expertsData } = useServicesExpert(service?.id);
  const { data: allTeamData } = useAllActiveTeamMember();
  const { data: allClientsData } = useAllClientsWeb();

  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const serviceTabs = useMemo(
    () =>
      (service?.serviceTabs ?? []).filter(
        (t) =>
          t?.tabName?.trim() || t?.heading?.trim() || t?.description?.trim()
      ),
    [service]
  );

  // Sync active left tab as user scrolls through stacked cards
  useEffect(() => {
    if (serviceTabs.length <= 1) return;
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveTabIndex(idx);
            }
          });
        },
        { rootMargin: "-28% 0px -55% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [serviceTabs]);

  const scrollToTab = (idx: number) => {
    setActiveTabIndex(idx);
    cardRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  // Resolve Trusted Brands with optional client color theme & case-study slug
  const trustedBrands = useMemo(() => {
    const raw = (service?.trustedBrands ?? []).filter(
      (b) => b?.label?.trim() || b?.logo?.trim()
    );
    const clients = allClientsData?.getAllClientsWeb ?? [];

    return raw.map((brand, idx) => {
      const matchedClient = clients.find(
        (c) =>
          (brand.value && c.id === brand.value) ||
          (brand.label &&
            c.projectName?.trim().toLowerCase() ===
            brand.label.trim().toLowerCase())
      );
      const logoUrl = buildCdnUrl(
        brand.logo ||
        matchedClient?.projectLogo ||
        matchedClient?.projectLogoTransparent ||
        matchedClient?.sliderImage
      );
      return {
        key: brand.value || brand.label || String(idx),
        label: brand.label?.trim() || matchedClient?.projectName || "Brand",
        logoUrl,
        bgColor: matchedClient?.clientColorTheme?.trim() || "#ffffff",
        slug: matchedClient?.slug?.trim() || null,
      };
    });
  }, [service, allClientsData]);

  // Resolve team experts linked to this service
  const experts: BackendTeamMember[] = useMemo(
    () =>
      resolveMatchedExperts(
        expertsData?.getServicesExpert,
        allTeamData?.getAllActiveTeamMember ?? [],
        service?.expert
      ),
    [expertsData, service, allTeamData]
  );

  const faqs = useMemo(
    () =>
      (service?.faqs ?? []).filter(
        (f) => f?.question?.trim() && f?.answer?.trim()
      ),
    [service]
  );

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
            Service not found
          </h1>
          <p className="max-w-[440px] text-[15px] text-[#6f6f6f]">
            The service you&apos;re looking for isn&apos;t available right now.
          </p>
          <ActionPill href="/services">Explore All Services</ActionPill>
        </div>
      </div>
    );
  }

  const badgeText = service.servicesName?.trim();
  const heroHeading = service.heroHeading?.trim() || badgeText || "Our Service";
  const heroSubHeading = service.heroSubHeading?.trim();
  const heroDescription = service.heroDescription?.trim();
  const heroCtaText = service.heroCtaText?.trim() || "Let's Drive Growth";
  const heroCtaLink = service.heroCtaLink?.trim() || "/contact";

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1160px] flex-col items-center px-6 pb-14 pt-12 text-center md:pb-16 md:pt-16">
        {badgeText && (
          <span className="mb-5 inline-flex items-center rounded-full border border-black/[0.06] bg-white/95 px-4 py-1.5 text-[11.5px] font-medium tracking-[0.02em] text-[#333333] shadow-[0_3px_14px_rgba(0,0,0,0.06)] backdrop-blur-sm">
            {badgeText}
          </span>
        )}

        <h1 className="text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.14] tracking-[-0.02em] md:text-[52px] xl:text-[62px] xl:leading-[1.12]">
            {heroHeading}
          </span>
          {heroSubHeading && (
            <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.15] md:text-[54px] xl:text-[62px] xl:leading-[1.15]">
              {heroSubHeading}
            </span>
          )}
        </h1>

        {heroDescription && (
          <p className="mt-5 max-w-[740px] text-[15px] font-normal leading-[26px] text-[#6f6f6f] md:text-[16.5px] md:leading-[28px]">
            {heroDescription}
          </p>
        )}

        <div className="mt-7">
          <ActionPill
            href={heroCtaLink}
            className="h-[48px] px-7 text-[14.5px] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
          >
            {heroCtaText}
          </ActionPill>
        </div>
      </section>

      {/* 2. Sticky Left Tabs + Stacked Service Cards */}
      {serviceTabs.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1160px] px-6 pb-20 pt-2 md:pb-24">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[200px_1fr] lg:gap-12">
            {/* Left Sticky Tab Navigation */}
            <aside className="lg:sticky lg:top-[110px]">
              <nav
                aria-label="Service offerings"
                className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
              >
                {serviceTabs.map((tab, idx) => {
                  const label =
                    tab.tabName?.trim() || tab.heading?.trim() || `Item ${idx + 1}`;
                  const active = idx === activeTabIndex;
                  return (
                    <button
                      key={`${label}-${idx}`}
                      type="button"
                      onClick={() => scrollToTab(idx)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-left text-[13.5px] transition-all lg:rounded-none lg:border-l-2 lg:px-4 lg:py-2.5 lg:whitespace-normal ${active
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

            {/* Right Stacked Service Cards */}
            <div className="flex flex-col gap-5">
              {serviceTabs.map((tab, idx) => {
                const heading = tab.heading?.trim() || tab.tabName?.trim() || "";
                const description = tab.description?.trim() || "";
                const tags = (tab.tags ?? [])
                  .map((t) => t?.trim())
                  .filter((t): t is string => Boolean(t));

                return (
                  <div
                    key={`${heading}-${idx}`}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`rounded-[18px] border bg-white/85 px-7 py-6 backdrop-blur-sm transition-all duration-300 md:px-8 md:py-7 ${idx === activeTabIndex
                      ? "border-black/[0.12] shadow-[0_10px_30px_rgba(0,0,0,0.045)]"
                      : "border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-black/[0.11]"
                      }`}
                  >
                    {heading && (
                      <h2 className="text-[20px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111111] md:text-[22px]">
                        {heading}
                      </h2>
                    )}

                    {description && (
                      <p className="mt-2.5 text-[14px] font-normal leading-[23px] text-[#6f6f6f] md:text-[14.5px]">
                        {description}
                      </p>
                    )}

                    {tags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {tags.map((tag, tIdx) => (
                          <span
                            key={`${tag}-${tIdx}`}
                            className="rounded-full border border-black/[0.06] bg-[#f7f7f8] px-3.5 py-1 text-[11.5px] font-medium text-[#4a4a4a]"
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
          </div>
        </section>
      )}

      {/* 3. Trusted By Brands */}
      {trustedBrands.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1200px] px-6 py-16 md:py-20">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[40px]">
                {service.brandsHeading?.trim() || "Trusted By Brands,"}
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                {service.brandsSubHeading?.trim() || "Chosen for Performance."}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {trustedBrands.map((brand) => {
              const cardInner = (
                <div
                  style={{ backgroundColor: brand.bgColor }}
                  className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[12px] border border-black/[0.06] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,0,0,0.08)]"
                >
                  {brand.logoUrl ? (
                    <img
                      src={brand.logoUrl}
                      alt={brand.label}
                      loading="lazy"
                      className="max-h-[75%] max-w-[82%] object-contain"
                    />
                  ) : (
                    <span className="text-center text-[13px] font-semibold text-[#111111]">
                      {brand.label}
                    </span>
                  )}
                </div>
              );

              return brand.slug ? (
                <Link
                  key={brand.key}
                  href={`/case-studies/${brand.slug}`}
                  title={brand.label}
                >
                  {cardInner}
                </Link>
              ) : (
                <div key={brand.key} title={brand.label}>
                  {cardInner}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. The People Behind / Team Experts */}
      {experts.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1160px] px-6 py-16 md:py-20">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[40px]">
                {service.teamHeading?.trim() || "The People Behind,"}
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                {service.teamSubHeading?.trim() || "Every Winning Campaign."}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-5">
            {experts.map((member) => {
              const photo = buildCdnUrl(
                member.memberCover || member.memberAvatar
              );
              const name = member.memberName?.trim() || "Team Member";
              const cardContent = (
                <div className="group relative aspect-[4/4.85] w-[220px] overflow-hidden rounded-[16px] bg-[#ebe6df] shadow-[0_10px_28px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_46px_rgba(0,0,0,0.16)] sm:w-[235px]">
                  {photo ? (
                    <img
                      src={photo}
                      alt={name}
                      loading="lazy"
                      className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center text-[32px] font-bold text-[#111111]/30">
                      {name.slice(0, 1).toUpperCase()}
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 px-4 pb-3.5 pt-6 text-left">
                    <p className="text-[14.5px] font-semibold leading-[1.3] text-white">
                      {name}
                    </p>
                    {member.memberDesignation && (
                      <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-[1.35] text-white/80">
                        {member.memberDesignation}
                      </p>
                    )}
                  </div>
                </div>
              );

              return member.slug ? (
                <Link key={member.id} href={`/team/${member.slug}`}>
                  {cardContent}
                </Link>
              ) : (
                <div key={member.id}>{cardContent}</div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. FAQ Accordion Section */}
      {faqs.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[960px] px-6 pb-16 pt-14 md:pb-24 md:pt-20">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px]">
                {service.faqHeading?.trim() || "Everything You Need to Know,"}
              </span>
              <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px]">
                {service.faqSubHeading?.trim() || "All in One Place."}
              </span>
            </h2>
            {service.faqDescription?.trim() && (
              <p className="mx-auto mt-3.5 max-w-[660px] text-[14.5px] leading-[24px] text-[#6f6f6f] md:text-[15.5px]">
                {service.faqDescription.trim()}
              </p>
            )}
          </div>

          <div className="flex flex-col divide-y divide-black/[0.06]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={`${faq.question}-${idx}`}
                  className={`transition-colors ${isOpen
                    ? "my-1.5 rounded-[16px] border border-black/[0.05] bg-[#f7f7f8] px-5 py-4 md:px-6 md:py-5"
                    : "px-3 py-4 md:px-4 md:py-5"
                    }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-[12px] font-semibold text-[#a0a0a0]">
                        {num}
                      </span>
                      <span className="text-[15px] font-semibold leading-[1.4] text-[#111111] md:text-[16px]">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen
                        ? "bg-[#111111] text-white"
                        : "border border-black/10 bg-white text-[#555555]"
                        }`}
                    >
                      {isOpen ? (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                        >
                          <path
                            d="M2.5 6h7"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                        >
                          <path
                            d="M6 2.5v7M2.5 6h7"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pl-8 pr-10 text-[14px] leading-[23px] text-[#6f6f6f] md:text-[14.5px]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
