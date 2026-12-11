"use client";

import { useMemo } from "react";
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
  const gradient = CAPABILITY_CARD_PALETTES[index % CAPABILITY_CARD_PALETTES.length];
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

  const allServices = useMemo(
    () => (allServicesData?.getAllServices ?? []).filter((s) => s.status !== false),
    [allServicesData]
  );

  // Merge single query with full list entry (which has populated parentCategory)
  const service = useMemo(() => {
    const fromSingle = serviceData?.getServicesBySlug;
    const fromAll = allServices.find((s) => s.slug === subSlug);
    if (!fromSingle && !fromAll) return null;
    return {
      ...fromAll,
      ...fromSingle,
      parentCategory: fromAll?.parentCategory ?? fromSingle?.parentCategory ?? null,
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

  // Resolve experts strictly when mapped to this service
  const experts = useMemo(
    () =>
      resolveMatchedExperts(
        expertsData?.getServicesExpert,
        allTeamData?.getAllActiveTeamMember ?? [],
        service?.expert
      ),
    [expertsData, allTeamData, service]
  );

  // Strictly only clients who used this sub-service (matched by service ID or name)
  const brandClients = useMemo(
    () =>
      resolveMatchedClients(
        workData?.getServicesWork,
        allClientsData?.getAllClientsWeb ?? [],
        service ?? null
      ).slice(0, 12),
    [workData, allClientsData, service]
  );

  if (loading && !service) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1520px] items-center justify-center px-6">
        <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[32px] font-bold text-[#111111]">
          Service Not Found
        </h1>
        <p className="mt-3 text-[15px] text-[#6f6f6f]">
          We couldn&apos;t find the service you&apos;re looking for.
        </p>
        <div className="mt-6">
          <ActionPill href="/services">Back to Services</ActionPill>
        </div>
      </div>
    );
  }

  const coverImg = buildCdnUrl(
    service.servicesCover || service.servicesImg1 || service.servicesAvatar
  );
  const { line1: heroTitle1, line2: heroTitle2 } = splitTwoLineServiceTitle(
    service,
    "Built for Conversions."
  );
  const heroDescription =
    stripHtml(service.servicesPara1) || service.servicesHeading?.trim() || "";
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
  const kpiCards: { value: string; subtitle: string; description: string }[] = [];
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
  if (kpiCards.length < 3 && brandClients.length > 0) {
    kpiCards.push({
      value: `${brandClients.length}+`,
      subtitle: "Brands Scaled",
      description: `Verified case studies powered by our ${service.servicesName} team.`,
    });
  }
  if (kpiCards.length < 3 && experts.length > 0) {
    kpiCards.push({
      value: `${experts.length}+`,
      subtitle: "Dedicated Specialists",
      description: `Strategists, media buyers, and creative leads focused on growth.`,
    });
  }

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma */}
      <AmbientPastelBg />

      {/* Centered Hero Section matching Figma Sub-Service Detail */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-12 pt-10 text-center md:px-10 md:pt-14">
        <Link
          href={parentHref}
          className="rounded-full border border-black/10 bg-white/90 px-4 py-1 text-[11.5px] font-medium text-[#4a4a4a] shadow-2xs backdrop-blur-sm transition hover:border-black/25 hover:text-[#111111]"
        >
          {service.servicesName}
        </Link>

        <h1 className="mt-5 max-w-[920px] text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.14] tracking-[-0.02em] md:text-[52px] xl:text-[60px]">
            {heroTitle1}
          </span>
          {heroTitle2 && (
            <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.15] md:text-[54px] xl:text-[62px]">
              {heroTitle2}
            </span>
          )}
        </h1>

        {heroDescription && (
          <p className="mt-5 max-w-[760px] text-[15.5px] leading-[27px] text-[#6f6f6f] md:text-[17px] md:leading-[29px]">
            {heroDescription}
          </p>
        )}

        {coverImg && (
          <div className="mt-8 w-full max-w-[720px]">
            <img
              src={coverImg}
              alt={service.servicesName || "Service showcase"}
              className="mx-auto max-h-[340px] w-auto max-w-full rounded-[20px] object-contain"
            />
          </div>
        )}

        <div className="mt-7">
          <ActionPill href="/#contact" className="px-[28px]">
            Let&apos;s Scale Your Business
          </ActionPill>
        </div>
      </section>

      {/* 3-Column KPI / Stats Cards Strip */}
      {kpiCards.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1200px] px-6 pb-16 pt-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {kpiCards.slice(0, 3).map((kpi, idx) => (
              <TiltCard
                key={`${kpi.subtitle}-${idx}`}
                className="rounded-[18px] border border-black/[0.06] bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.03)]"
              >
                <div>
                  <p className="text-[36px] font-bold leading-none tracking-[-0.02em] text-[#111111] md:text-[42px]">
                    {kpi.value}
                  </p>
                  <p className="font-serif-italic mt-2.5 text-[14px] text-[#333333]">
                    {kpi.subtitle}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-[19px] text-[#777777]">
                    {kpi.description}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>
      )}

      {/* 4-Column Illustrated Capabilities Grid ("Beyond Clicks. Built for Conversions.") */}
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

      {/* Trusted By Brands matching Figma ("Trusted By Brands, Chosen for Performance.") */}
      {brandClients.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1200px] px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Trusted By Brands,
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Chosen for Performance.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {brandClients.map((client) => {
              const logoSrc = buildCdnUrl(
                client.projectLogoTransparent ||
                  client.projectLogo ||
                  client.sliderImage
              );
              return (
                <TiltCard
                  key={client.id}
                  className="rounded-[14px] border border-black/[0.06] shadow-[0_6px_18px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
                >
                  <Link
                    href={`/case-studies/${client.slug}`}
                    title={client.projectName || "View case study"}
                    className="group flex h-[96px] w-full items-center justify-center p-4"
                    style={{
                      backgroundColor: client.clientColorTheme || "#ffffff",
                    }}
                  >
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt={client.projectName || "Brand"}
                        className="max-h-[54px] max-w-[126px] object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-center text-[14px] font-bold text-[#111218]">
                        {client.projectName}
                      </span>
                    )}
                  </Link>
                </TiltCard>
              );
            })}
          </div>
        </section>
      )}

      {/* Team Section matching Figma ("The Minds Behind Your Media Performance.") */}
      {experts.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                The Minds Behind
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Your Media Performance.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {experts.slice(0, 5).map((member) => {
              const photo = buildCdnUrl(
                member.memberAvatar || member.memberCover
              );
              return (
                <div key={member.id} className="flex flex-col">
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
                  {member.memberDesignation && (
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

      {/* Sibling Sub-Services Navigation */}
      {siblingSubServices.length > 0 && parentService?.slug && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 pb-20 pt-6">
          <div className="rounded-[20px] border border-[#e2dcd0] bg-[#fafafa] p-6 md:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[12px] font-medium tracking-[0.6px] text-[#858792] uppercase">
                  More in {parentBadge}
                </p>
                <h3 className="mt-1 text-[22px] font-bold text-[#111218]">
                  Explore Related Services
                </h3>
              </div>
              <Link
                href={`/services/${parentService.slug}`}
                className="text-[14px] font-semibold text-[#111218] underline underline-offset-4"
              >
                View all {parentBadge} ↗
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {siblingSubServices.map((sib) => (
                <Link
                  key={sib.id}
                  href={`/services/${parentService.slug}/${sib.slug}`}
                  className="rounded-full border border-[#e2dcd0] bg-white px-4 py-2 text-[13px] font-medium text-[#111218] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  {sib.servicesName}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

