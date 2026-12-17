"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useAllServices,
  useServiceBySlug,
  useServicesExpert,
  useServicesWork,
} from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { TiltCard } from "@/components/home/PremiumMotion";
import { ServiceContentBlocks } from "@/components/services/ServiceContentBlocks";
import { Team3DCard } from "@/components/team/TeamListingClient";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import {
  resolveMatchedClients,
  resolveMatchedExperts,
  splitTwoLineServiceTitle,
} from "@/lib/services";

interface SubServiceDetailClientProps {
  parentSlug?: string;
  subSlug: string;
}

const CAPABILITY_CARD_PALETTES = [
  "from-[#f5f8ff] via-[#eef3fc] to-[#e7eefb]",
  "from-[#f4f9f6] via-[#ebf5ef] to-[#e3efe8]",
  "from-[#fff8f1] via-[#fcf1e6] to-[#f8e9db]",
  "from-[#f9f5fd] via-[#f3ecfa] to-[#ece3f7]",
];

function CapabilityMiniPreview({
  label,
  index,
}: {
  label?: string | null;
  index: number;
}) {
  const gradient =
    CAPABILITY_CARD_PALETTES[index % CAPABILITY_CARD_PALETTES.length];
  const shortLabel = label?.trim() || "Capability";
  const variant = index % 4;

  return (
    <div
      className={`flex aspect-[16/9.5] w-full flex-col justify-between overflow-hidden rounded-[12px] border border-black/[0.04] bg-gradient-to-br ${gradient} p-3.5`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-[#ef4444]/60" />
          <span className="size-1.5 rounded-full bg-[#f59e0b]/60" />
          <span className="size-1.5 rounded-full bg-[#10b981]/60" />
        </div>
        <span className="truncate rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-semibold text-[#111218] shadow-2xs">
          {shortLabel}
        </span>
      </div>

      {variant === 0 && (
        <div className="my-auto flex flex-col gap-2">
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-xs">
            <span className="text-[10px] font-bold text-[#00A2CE]">G</span>
            <span className="truncate text-[10px] font-medium text-[#555]">
              {shortLabel}
            </span>
          </div>
          <div className="rounded-[10px] bg-white/95 p-2 shadow-xs">
            <div className="h-1.5 w-2/3 rounded-full bg-[#1a4ca8]/25" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-black/10" />
          </div>
        </div>
      )}

      {variant === 1 && (
        <div className="my-auto grid grid-cols-[1.1fr_0.9fr] items-center gap-2 rounded-[10px] bg-white/95 p-2.5 shadow-xs">
          <div className="space-y-1.5">
            <span className="inline-block rounded bg-[#00A651]/15 px-1.5 py-0.5 text-[9px] font-semibold text-[#00A651]">
              Active
            </span>
            <div className="h-1.5 w-full rounded-full bg-black/15" />
            <div className="h-1.5 w-3/4 rounded-full bg-black/10" />
          </div>
          <div className="flex h-11 items-end justify-center gap-1 rounded-md bg-[#f5f7fb] p-1.5">
            <span className="h-4 w-2 rounded-t bg-[#00A2CE]/50" />
            <span className="h-6 w-2 rounded-t bg-[#00A2CE]/75" />
            <span className="h-8 w-2 rounded-t bg-[#00A651]" />
          </div>
        </div>
      )}

      {variant === 2 && (
        <div className="my-auto flex items-center justify-between gap-2 rounded-[10px] bg-white/95 p-2.5 shadow-xs">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCD05]/20 text-[13px] font-bold text-[#b45309]">
            ▶
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-4/5 rounded-full bg-black/15" />
            <div className="h-1.5 w-1/2 rounded-full bg-[#EE2A7B]/40" />
          </div>
        </div>
      )}

      {variant === 3 && (
        <div className="my-auto flex flex-col gap-1.5 rounded-[10px] bg-white/95 p-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-semibold text-[#555]">
              Growth Curve
            </span>
            <span className="rounded-full bg-[#00A651]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#00A651]">
              Live
            </span>
          </div>
          <div className="flex h-8 items-end gap-1.5 pt-1">
            <span className="h-2.5 flex-1 rounded bg-[#e5e7eb]" />
            <span className="h-4 flex-1 rounded bg-[#cbd5e1]" />
            <span className="h-5 flex-1 rounded bg-[#00A2CE]/60" />
            <span className="h-7 flex-1 rounded bg-[#00A2CE]" />
          </div>
        </div>
      )}
    </div>
  );
}

export function SubServiceDetailClient({
  parentSlug,
  subSlug,
}: SubServiceDetailClientProps) {
  const { data: serviceData, loading } = useServiceBySlug(subSlug);
  const { data: allServicesData } = useAllServices();
  const { data: allTeamData } = useAllActiveTeamMember();
  const { data: allClientsData } = useAllClientsWeb();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const allServices = useMemo(
    () =>
      (allServicesData?.getAllServices ?? []).filter((s) => s.status !== false),
    [allServicesData]
  );

  // Merge single query with full list entry (ensures populated parentCategory & fallback fields)
  const service = useMemo(() => {
    const fromSingle = serviceData?.getServicesBySlug;
    const fromAll = allServices.find((s) => s.slug === subSlug);
    if (!fromSingle && !fromAll) return null;
    return {
      ...fromAll,
      ...fromSingle,
      parentCategory:
        fromSingle?.parentCategory ?? fromAll?.parentCategory ?? null,
    };
  }, [serviceData, allServices, subSlug]);

  const parentService = useMemo(() => {
    if (service?.parentCategory?.id) {
      return (
        allServices.find((s) => s.id === service.parentCategory?.id) ??
        service.parentCategory
      );
    }
    if (parentSlug) {
      return allServices.find((s) => s.slug === parentSlug) ?? null;
    }
    return null;
  }, [service, allServices, parentSlug]);

  const siblingSubServices = useMemo(() => {
    const parentId = parentService?.id;
    if (!parentId) return [];
    return allServices.filter(
      (s) => s.parentCategory?.id === parentId && s.slug && s.slug !== subSlug
    );
  }, [allServices, parentService, subSlug]);

  const { data: expertsData } = useServicesExpert(service?.id);
  const { data: workData } = useServicesWork(service?.id);

  // Resolve experts mapped to this service
  const experts = useMemo(
    () =>
      resolveMatchedExperts(
        expertsData?.getServicesExpert,
        allTeamData?.getAllActiveTeamMember ?? [],
        service?.expert
      ),
    [expertsData, allTeamData, service]
  );

  // Matched clients from Work module (fallback for Trusted Brands & KPIs)
  const brandClients = useMemo(
    () =>
      resolveMatchedClients(
        workData?.getServicesWork,
        allClientsData?.getAllClientsWeb ?? [],
        service ?? null
      ).slice(0, 12),
    [workData, allClientsData, service]
  );

  // Resolve Trusted Brands from Admin Tab 3 first, falling back to matched Work clients
  const trustedBrands = useMemo(() => {
    const raw = (service?.trustedBrands ?? []).filter(
      (b) => b?.label?.trim() || b?.logo?.trim()
    );
    const clients = allClientsData?.getAllClientsWeb ?? [];

    if (raw.length > 0) {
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
            matchedClient?.projectLogoTransparent ||
            matchedClient?.projectLogo ||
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
    }

    return brandClients.map((client) => ({
      key: client.id,
      label: client.projectName?.trim() || "Brand",
      logoUrl: buildCdnUrl(
        client.projectLogoTransparent ||
          client.projectLogo ||
          client.sliderImage
      ),
      bgColor: client.clientColorTheme?.trim() || "#ffffff",
      slug: client.slug?.trim() || null,
    }));
  }, [service, allClientsData, brandClients]);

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
            Service Not Found
          </h1>
          <p className="max-w-[440px] text-[15px] text-[#6f6f6f]">
            We couldn&apos;t find the service you&apos;re looking for.
          </p>
          <ActionPill href="/services">Back to Services</ActionPill>
        </div>
      </div>
    );
  }

  const coverImg = buildCdnUrl(
    service.servicesAvatar || service.servicesCover || service.servicesImg1
  );

  const hasExplicitHero = Boolean(
    service.heroHeading?.trim() || service.heroSubHeading?.trim()
  );
  const fallbackTitle = splitTwoLineServiceTitle(
    service,
    "Built for Conversions."
  );
  const heroTitle1 = hasExplicitHero
    ? service.heroHeading?.trim() || service.servicesName?.trim() || ""
    : fallbackTitle.line1;
  const heroTitle2 = hasExplicitHero
    ? service.heroSubHeading?.trim() || ""
    : fallbackTitle.line2;

  const heroDescription =
    service.heroDescription?.trim() ||
    stripHtml(service.servicesPara1) ||
    service.servicesHeading?.trim() ||
    "";
  const heroCtaText = service.heroCtaText?.trim() || "Let's Drive Growth";
  const heroCtaLink = service.heroCtaLink?.trim() || "/contact";

  const hasContentBlocks = (service.contentBlocks ?? []).length > 0;
  const faqs = (service.faqs ?? []).filter(
    (f) => f?.question?.trim() && f?.answer?.trim()
  );
  const capabilities = (service.capabilities ?? []).filter(
    (c) => c.label?.trim() || c.description?.trim()
  );
  const capHeading =
    service.capabilitiesHeading?.trim() ||
    service.servicesHeading1?.trim() ||
    "Beyond Clicks.";
  const capSubHeading =
    service.capabilitiesSubHeading?.trim() || "Built for Conversions.";
  const capDescription =
    service.capabilitiesDescription?.trim() || stripHtml(service.servicesPara2);
  const parentBadge = parentService?.servicesName?.trim() || "Services";
  const parentHref = parentService?.slug
    ? `/services/${parentService.slug}`
    : "/services";

  // Build up to 3 dynamic KPI stat cards from matching client KPIs + real service metrics
  const kpiCards: { value: string; subtitle: string; description: string }[] =
    [];
  brandClients.forEach((client) => {
    if (kpiCards.length >= 3) return;
    (client.kpi?.list ?? []).forEach((item) => {
      if (kpiCards.length >= 3) return;
      const num = item.number?.trim();
      const head = item.heading?.trim() || item.text?.trim();
      if (num && head) {
        kpiCards.push({
          value: num,
          subtitle: head,
          description:
            item.subText?.trim() ||
            `Achieved with ${client.projectName || "brand"} across ${service.servicesName}.`,
        });
      }
    });
  });

  if (kpiCards.length < 3 && capabilities.length > 0) {
    kpiCards.push({
      value: `${capabilities.length}+`,
      subtitle: "Core Capabilities",
      description: `End-to-end execution across ${service.servicesName} workflows.`,
    });
  }
  if (kpiCards.length < 3 && trustedBrands.length > 0) {
    kpiCards.push({
      value: `${trustedBrands.length}+`,
      subtitle: "Brands Scaled",
      description: `Verified brand partnerships powered by our ${service.servicesName} team.`,
    });
  }
  if (kpiCards.length < 3 && experts.length > 0) {
    kpiCards.push({
      value: `${experts.length}+`,
      subtitle: "Dedicated Specialists",
      description: `Strategists, engineers, and creative leads focused on measurable growth.`,
    });
  }

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Breadcrumb & Elevated Hero Section */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-14 pt-8 md:px-10 md:pb-20 md:pt-12">
        {/* Minimal Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center justify-center gap-2 text-[12.5px] font-medium text-[#757882]"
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
          {parentService?.servicesName && (
            <>
              <span aria-hidden="true" className="text-[#c5c7ce]">
                /
              </span>
              <Link
                href={parentHref}
                className="transition-colors hover:text-[#111111]"
              >
                {parentService.servicesName}
              </Link>
            </>
          )}
          <span aria-hidden="true" className="text-[#c5c7ce]">
            /
          </span>
          <span className="font-semibold text-[#111111]">
            {service.servicesName}
          </span>
        </nav>

        <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
          {/* Service Badge Pill */}
          <Link
            href={parentHref}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/95 px-4 py-1.5 text-[12px] font-medium tracking-[0.02em] text-[#222222] shadow-[0_4px_16px_rgba(15,23,42,0.05)] backdrop-blur-sm transition hover:border-black/20"
          >
            <span className="size-1.5 rounded-full bg-[#111111]" />
            <span>{service.servicesName}</span>
          </Link>

          <h1 className="text-[#111111]">
            <span className="block text-[38px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[54px] xl:text-[64px]">
              {heroTitle1}
            </span>
            {heroTitle2 && (
              <span className="font-serif-italic mt-1.5 block text-[40px] font-normal leading-[1.15] text-[#222222] md:text-[56px] xl:text-[64px]">
                {heroTitle2}
              </span>
            )}
          </h1>

          {heroDescription && (
            <p className="mt-5 max-w-[740px] text-[15.5px] leading-[28px] text-[#5c5f66] md:text-[17.5px] md:leading-[30px]">
              {heroDescription}
            </p>
          )}

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <ActionPill
              href={heroCtaLink}
              className="h-[48px] px-7 text-[14.5px] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
            >
              {heroCtaText}
            </ActionPill>
            {parentService?.slug && (
              <Link
                href={parentHref}
                className="inline-flex h-[48px] items-center gap-1.5 rounded-full border border-black/[0.12] bg-white/90 px-6 text-[14px] font-semibold text-[#111111] backdrop-blur-sm transition hover:border-black/25 hover:bg-white"
              >
                <span>All {parentBadge}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>

          {/* Framed Cover Image Showcase */}
          {coverImg && (
            <div className="mt-11 w-full max-w-[920px]">
              <div className="overflow-hidden rounded-[26px] border border-black/[0.07] bg-white/90 p-2.5 shadow-[0_24px_64px_rgba(15,23,42,0.08)] backdrop-blur-sm">
                <div className="overflow-hidden rounded-[18px] bg-[#f5f6f8]">
                  <img
                    src={coverImg}
                    alt={service.servicesName || "Service showcase"}
                    className="max-h-[440px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Dynamic Content Blocks (Tab 2: Title, Description, List, Table, Image in exact admin order) */}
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

      {/* 3. KPI / Impact Strip (when populated from Work / metrics) */}
      {kpiCards.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1200px] px-6 pb-16 pt-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {kpiCards.slice(0, 3).map((kpi, idx) => (
              <TiltCard
                key={`${kpi.subtitle}-${idx}`}
                className="rounded-[20px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_8px_28px_rgba(15,23,42,0.035)]"
              >
                <div>
                  <p className="text-[36px] font-bold leading-none tracking-[-0.025em] text-[#111111] md:text-[42px]">
                    {kpi.value}
                  </p>
                  <p className="font-serif-italic mt-2.5 text-[15px] text-[#222222]">
                    {kpi.subtitle}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[20px] text-[#666666]">
                    {kpi.description}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>
      )}

      {/* 4. Legacy Capabilities Grid (when populated) */}
      {capabilities.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-14 md:px-10 md:py-18">
          <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                {capHeading}
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                {capSubHeading}
              </span>
            </h2>
            {capDescription && (
              <p className="max-w-[660px] text-[15.5px] leading-[27px] text-[#6f6f6f] md:text-[17px] md:leading-[29px]">
                {capDescription}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap, idx) => (
              <TiltCard
                key={cap.id || `${cap.label}-${idx}`}
                className="rounded-[18px] border border-black/[0.06] bg-white p-4 shadow-[0_6px_20px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)]"
              >
                <div className="flex h-full flex-col gap-3.5">
                  <CapabilityMiniPreview label={cap.label} index={idx} />
                  <div className="px-1 pb-1">
                    <h3 className="text-[15.5px] font-bold leading-[1.35] text-[#111218]">
                      {cap.label}
                    </h3>
                    {cap.description && (
                      <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-[19px] text-[#6f6f6f]">
                        {stripHtml(cap.description)}
                      </p>
                    )}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>
      )}

      {/* 5. Trusted By Brands (Tab 3: dynamic heading + selected brands or matched clients) */}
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

          <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {trustedBrands.map((brand) => {
              const cardInner = (
                <div
                  style={{ backgroundColor: brand.bgColor }}
                  className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[14px] border border-black/[0.06] p-4 shadow-[0_4px_14px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(0,0,0,0.08)]"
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

      {/* 6. The People Behind / Team Experts (Tab 4: dynamic heading + assigned experts) */}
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

      {/* 7. FAQs Accordion (Tab 5: dynamic heading + FAQs) */}
      {faqs.length > 0 && (
        <section
          id="service-faqs"
          className="relative z-10 mx-auto max-w-[1120px] scroll-mt-[112px] px-6 py-16 md:px-10 md:py-20"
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
                  className={`transition-colors ${
                    isOpen
                      ? "my-1.5 rounded-[18px] border border-black/[0.06] bg-[#f7f7f9] px-5 py-4 md:px-6 md:py-5"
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
                      <span className="mt-0.5 text-[12px] font-semibold text-[#9a9da6]">
                        {num}
                      </span>
                      <span className="text-[15.5px] font-semibold leading-[1.45] text-[#111111] md:text-[16.5px]">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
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
                    <p className="mt-3 pl-8 pr-8 text-[14.5px] leading-[24px] text-[#5c5f66] md:text-[15px]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. Related Sibling Sub-Services */}
      {siblingSubServices.length > 0 && parentService?.slug && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 pb-20 pt-4 md:px-10 md:pb-24">
          <div className="rounded-[24px] border border-[#e2dcd0] bg-gradient-to-br from-[#fafafa] to-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.03)] md:p-9">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11.5px] font-semibold tracking-[0.1em] text-[#858792] uppercase">
                  More in {parentBadge}
                </p>
                <h3 className="mt-1 text-[22px] font-bold tracking-[-0.015em] text-[#111218] md:text-[26px]">
                  Explore Related Services
                </h3>
              </div>
              <Link
                href={`/services/${parentService.slug}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111218] underline decoration-black/25 underline-offset-4 transition hover:decoration-[#111111]"
              >
                <span>View all {parentBadge}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {siblingSubServices.map((sib) => (
                <Link
                  key={sib.id}
                  href={`/services/${parentService.slug}/${sib.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e2dcd0] bg-white px-4 py-2 text-[13.5px] font-medium text-[#111218] transition-all hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  <span>{sib.servicesName}</span>
                  <span aria-hidden="true" className="text-[12px] opacity-60">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
