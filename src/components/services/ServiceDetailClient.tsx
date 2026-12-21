"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useAllServices,
  useServiceBySlug,
  useServicesExpert,
} from "@/apollo/actions";
import type { BackendTeamMember, ServiceItemData } from "@/apollo/queries";
import { ActionPill } from "@/components/home/ActionPill";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { ServiceContentBlocks } from "@/components/services/ServiceContentBlocks";
import { Team3DCard } from "@/components/team/TeamListingClient";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import { matchClientsForServiceCard, resolveMatchedExperts } from "@/lib/services";

export function ServiceDetailClient({
  slug,
  initialService = null,
  initialAllServices = [],
}: {
  slug: string;
  initialService?: ServiceItemData | null;
  initialAllServices?: ServiceItemData[];
}) {
  const { data: serviceData, loading } = useServiceBySlug(slug);
  const { data: allServicesData } = useAllServices();

  const allServicesList = useMemo(
    () =>
      allServicesData?.getAllServices &&
      allServicesData.getAllServices.length > 0
        ? allServicesData.getAllServices
        : initialAllServices,
    [allServicesData, initialAllServices]
  );

  // Merge cached list entry (already loaded by Header) with full detail query for instant render
  const service = useMemo(() => {
    const fromSingle = serviceData?.getServicesBySlug ?? initialService;
    const fromAll = allServicesList.find((s) => s.slug === slug);
    if (!fromSingle && !fromAll) return null;
    return {
      ...fromAll,
      ...fromSingle,
      parentCategory:
        fromSingle?.parentCategory ?? fromAll?.parentCategory ?? null,
    };
  }, [serviceData, initialService, allServicesList, slug]);

  const { data: expertsData } = useServicesExpert(service?.id);
  const { data: allTeamData } = useAllActiveTeamMember();
  const { data: allClientsData } = useAllClientsWeb();

  const subServices = useMemo(() => {
    if (!service?.id) return [];
    return allServicesList.filter(
      (s) =>
        s.status !== false &&
        s.slug &&
        s.parentCategory?.id === service.id
    );
  }, [allServicesList, service?.id]);

  const hasContentBlocks = useMemo(
    () => (service?.contentBlocks ?? []).length > 0,
    [service?.contentBlocks]
  );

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
          <p className="mt-5 max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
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

          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {subServices.map((sub, idx) => {
              const subDesc =
                sub.heroDescription?.trim() ||
                stripHtml(sub.servicesPara1) ||
                sub.servicesHeading?.trim() ||
                sub.capabilitiesDescription?.trim() ||
                "";
              const subImg = buildCdnUrl(
                sub.servicesAvatar || sub.servicesCover || sub.servicesImg1
              );
              const capabilityTags = (sub.capabilities ?? [])
                .map((c) => c.label?.trim())
                .filter((label): label is string => Boolean(label));
              const allClients = (allClientsData?.getAllClientsWeb ?? []).filter(
                (c) => c.slug
              );
              const directMatches = matchClientsForServiceCard(
                sub,
                [],
                allClients
              );
              const matchedClients =
                directMatches.length > 0
                  ? directMatches
                  : matchClientsForServiceCard(service, subServices, allClients);
              const cardGradients = [
                "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
                "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
                "from-[#f5f7f3] via-[#f1f5ec] to-[#eaf0e5]",
                "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
                "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
                "from-[#f7f5fb] via-[#f2eff9] to-[#ebe6f6]",
              ];
              return (
                <div
                  key={sub.id}
                  className={`group flex flex-col justify-between rounded-[20px] border border-[#e2dcd0] bg-gradient-to-br p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)] md:p-7 ${cardGradients[idx % cardGradients.length]}`}
                >
                  <div>
                    {subImg && (
                      <Link
                        href={`/services/${service.slug}/${sub.slug}`}
                        className="mb-5 block h-[180px] w-full overflow-hidden rounded-[14px] bg-white/70"
                      >
                        <img
                          src={subImg}
                          alt={sub.servicesName || "Sub-service"}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </Link>
                    )}

                    <Link href={`/services/${service.slug}/${sub.slug}`}>
                      <h3 className="text-[22px] font-bold leading-[1.3] text-[#111218] transition-colors group-hover:text-black/75">
                        {sub.servicesName}
                      </h3>
                    </Link>

                    {subDesc && (
                      <p className="mt-2.5 line-clamp-3 text-[15px] leading-[24px] text-[#494c52]">
                        {subDesc}
                      </p>
                    )}

                    {capabilityTags.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {capabilityTags.slice(0, 4).map((tag, tIdx) => (
                          <span
                            key={`${tag}-${tIdx}`}
                            className="rounded-full border border-black/[0.08] bg-white/75 px-3 py-1 text-[12px] font-medium text-[#111218]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
                    <Link
                      href={`/services/${service.slug}/${sub.slug}`}
                      className="group/link inline-flex items-center gap-2 text-[14px] font-semibold text-[#111218] transition hover:opacity-70"
                    >
                      <span>View Service</span>
                      <FaArrowRight className="size-3.5" />
                    </Link>

                    {matchedClients.length > 0 && (
                      <Link
                        href="/case-studies"
                        className="flex items-center gap-2 transition-opacity hover:opacity-80"
                      >
                        <div className="flex -space-x-2">
                          {matchedClients.slice(0, 3).map((cl, cIdx) => {
                            const logo = buildCdnUrl(
                              cl.projectLogoTransparent || cl.projectLogo
                            );
                            return (
                              <span
                                key={cl.id}
                                className="flex size-[24px] items-center justify-center overflow-hidden rounded-full border border-white bg-white shadow-2xs"
                                style={{
                                  zIndex: 3 - cIdx,
                                  backgroundColor:
                                    cl.clientColorTheme || "#ffffff",
                                }}
                              >
                                {logo ? (
                                  <img
                                    src={logo}
                                    alt={cl.projectName || ""}
                                    className="size-full object-contain p-0.5"
                                  />
                                ) : (
                                  <span className="text-[9px] font-bold text-[#111111]">
                                    {cl.projectName?.charAt(0)}
                                  </span>
                                )}
                              </span>
                            );
                          })}
                        </div>
                        <span className="text-[12px] font-medium text-[#555555]">
                          {matchedClients.length}{" "}
                          {matchedClients.length === 1
                            ? "Case Study"
                            : "Case Studies"}
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2B. Dynamic Content Blocks (Title, Description, List, Table, Image) */}
      {hasContentBlocks && (
        <ServiceContentBlocks blocks={service.contentBlocks} hideSidebar />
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

      {/* Build for the AI Era Contact Form */}
      <BuildForAiEraContactSection />
    </div>
  );
}
