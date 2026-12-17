"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useAllServices,
  useServiceBySlug,
  useServicesExpert,
} from "@/apollo/actions";
import type { BackendTeamMember } from "@/apollo/queries";
import { ActionPill } from "@/components/home/ActionPill";
import { ServiceContentBlocks } from "@/components/services/ServiceContentBlocks";
import { Team3DCard } from "@/components/team/TeamListingClient";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import { resolveMatchedExperts } from "@/lib/services";

export function ServiceDetailClient({ slug }: { slug: string }) {
  const { data: serviceData, loading } = useServiceBySlug(slug);
  const { data: allServicesData } = useAllServices();

  // Merge cached list entry (already loaded by Header) with full detail query for instant render
  const service = useMemo(() => {
    const fromSingle = serviceData?.getServicesBySlug;
    const fromAll = (allServicesData?.getAllServices ?? []).find(
      (s) => s.slug === slug
    );
    if (!fromSingle && !fromAll) return null;
    return {
      ...fromAll,
      ...fromSingle,
      parentCategory:
        fromSingle?.parentCategory ?? fromAll?.parentCategory ?? null,
    };
  }, [serviceData, allServicesData, slug]);

  const { data: expertsData } = useServicesExpert(service?.id);
  const { data: allTeamData } = useAllActiveTeamMember();
  const { data: allClientsData } = useAllClientsWeb();

  const subServices = useMemo(() => {
    if (!service?.id) return [];
    return (allServicesData?.getAllServices ?? []).filter(
      (s) =>
        s.status !== false &&
        s.slug &&
        s.parentCategory?.id === service.id
    );
  }, [allServicesData, service?.id]);

  const hasContentBlocks = useMemo(
    () => (service?.contentBlocks ?? []).length > 0,
    [service?.contentBlocks]
  );

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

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
  const heroDescription =
    service.heroDescription?.trim() ||
    stripHtml(service.servicesPara1) ||
    service.servicesHeading?.trim() ||
    "";
  const heroCtaText = service.heroCtaText?.trim() || "Let's Drive Growth";
  const heroCtaLink = service.heroCtaLink?.trim() || "/contact";
  const coverImg = buildCdnUrl(
    service.servicesAvatar || service.servicesCover || service.servicesImg1
  );

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-14 pt-8 text-center md:px-10 md:pb-16 md:pt-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-7 flex flex-wrap items-center justify-center gap-2 text-[12.5px] font-medium text-[#757882]"
        >
          <Link href="/" className="transition-colors hover:text-[#111111]">
            Home
          </Link>
          <span aria-hidden="true" className="text-[#c5c7ce]">
            /
          </span>
          <Link
            href="/services"
            className="transition-colors hover:text-[#111111]"
          >
            Services
          </Link>
          {service.parentCategory?.servicesName && service.parentCategory?.slug && (
            <>
              <span aria-hidden="true" className="text-[#c5c7ce]">
                /
              </span>
              <Link
                href={`/services/${service.parentCategory.slug}`}
                className="transition-colors hover:text-[#111111]"
              >
                {service.parentCategory.servicesName}
              </Link>
            </>
          )}
          <span aria-hidden="true" className="text-[#c5c7ce]">
            /
          </span>
          <span className="font-semibold text-[#111111]">{badgeText}</span>
        </nav>

        {badgeText && (
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/95 px-4 py-1.5 text-[12px] font-medium tracking-[0.02em] text-[#222222] shadow-[0_4px_16px_rgba(15,23,42,0.05)] backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-[#111111]" />
            <span>{badgeText}</span>
          </span>
        )}

        <h1 className="max-w-[960px] text-[#111111]">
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
          <p className="mt-5 max-w-[740px] text-[15px] font-normal leading-[26px] text-[#5c5f66] md:text-[16.5px] md:leading-[28px]">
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

        {coverImg && (
          <div className="mt-10 w-full max-w-[920px]">
            <div className="overflow-hidden rounded-[26px] border border-black/[0.07] bg-white/90 p-2.5 shadow-[0_24px_64px_rgba(15,23,42,0.08)] backdrop-blur-sm">
              <div className="overflow-hidden rounded-[18px] bg-[#f5f6f8]">
                <img
                  src={coverImg}
                  alt={badgeText || "Service showcase"}
                  className="max-h-[420px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 2. Sub-Services Grid (when this service has child sub-services) */}
      {subServices.length > 0 && service.slug && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-2 md:px-10 md:pb-20">
          <div className="mb-8 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[28px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[36px]">
                Explore Our
              </span>
              <span className="font-serif-italic mt-1 block text-[30px] font-normal leading-[1.15] md:text-[38px]">
                {badgeText} Services.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {subServices.map((sub, idx) => {
              const subDesc =
                sub.heroDescription?.trim() ||
                stripHtml(sub.servicesPara1) ||
                sub.servicesHeading?.trim() ||
                "";
              const subImg = buildCdnUrl(
                sub.servicesAvatar || sub.servicesCover || sub.servicesImg1
              );
              const tints = [
                "from-[#f5f8ff] to-[#eef3fc]",
                "from-[#f4f9f6] to-[#eaf4ee]",
                "from-[#fff8f1] to-[#faf0e4]",
                "from-[#f9f5fd] to-[#f1eaf9]",
              ];
              return (
                <Link
                  key={sub.id}
                  href={`/services/${service.slug}/${sub.slug}`}
                  className={`group flex flex-col justify-between rounded-[20px] border border-black/[0.06] bg-gradient-to-br p-6 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] ${tints[idx % tints.length]}`}
                >
                  <div>
                    {subImg && (
                      <div className="mb-4 aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-white/80">
                        <img
                          src={subImg}
                          alt={sub.servicesName || "Sub-service"}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <h3 className="text-[19px] font-bold leading-[1.3] text-[#111111]">
                      {sub.servicesName}
                    </h3>
                    {subDesc && (
                      <p className="mt-2 line-clamp-3 text-[14px] leading-[22px] text-[#555555]">
                        {subDesc}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-4 text-[13.5px] font-semibold text-[#111111]">
                    <span>View Details</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 2B. Dynamic Content Blocks (Title, Description, List, Table, Image) */}
      {hasContentBlocks && (
        <ServiceContentBlocks
          blocks={service.contentBlocks}
          extraSections={[
            ...(trustedBrands.length > 0
              ? [{ id: "trusted-brands", label: "Trusted Brands" }]
              : []),
            ...(experts.length > 0
              ? [{ id: "service-team", label: "Our Team" }]
              : []),
            ...(faqs.length > 0 ? [{ id: "service-faqs", label: "FAQs" }] : []),
          ]}
        />
      )}

      {/* 3. Trusted By Brands */}
      {trustedBrands.length > 0 && (
        <section
          id="trusted-brands"
          className="relative z-10 mx-auto max-w-[1440px] scroll-mt-[112px] px-6 py-16 md:px-10 md:py-20"
        >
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
        <section
          id="service-team"
          className="relative z-10 mx-auto max-w-[1440px] scroll-mt-[112px] px-6 py-16 md:px-10 md:py-20"
        >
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

          <ul className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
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

      {/* 5. FAQ Accordion Section */}
      {faqs.length > 0 && (
        <section
          id="service-faqs"
          className="relative z-10 mx-auto max-w-[1440px] scroll-mt-[112px] px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20"
        >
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
