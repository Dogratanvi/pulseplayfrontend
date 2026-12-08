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
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl, stripHtml } from "@/lib/media";

interface SubServiceDetailClientProps {
  parentSlug?: string;
  subSlug: string;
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

  // Resolve experts from getServicesExpert or match service.expert against active team members
  const experts = useMemo(() => {
    const direct = expertsData?.getServicesExpert ?? [];
    if (direct.length > 0) return direct;

    const allMembers = allTeamData?.getAllActiveTeamMember ?? [];
    const refs = service?.expert ?? [];
    if (refs.length > 0) {
      const matched = refs
        .map((ref) =>
          allMembers.find(
            (m) =>
              (ref.value && m.id === ref.value) ||
              (ref.label &&
                m.memberName?.toLowerCase() === ref.label.trim().toLowerCase())
          )
        )
        .filter((m): m is NonNullable<typeof m> => Boolean(m));
      if (matched.length > 0) return matched;
    }
    return allMembers.slice(0, 5);
  }, [expertsData, allTeamData, service]);

  // Strictly only clients who used this sub-service (matched by service ID or name)
  const brandClients = useMemo(() => {
    const map = new Map<string, (typeof allClientsData extends { getAllClientsWeb: (infer U)[] } | undefined ? U : never)>();
    const direct = (workData?.getServicesWork ?? []).filter((c) => c.slug);
    direct.forEach((c) => {
      if (c.id) map.set(c.id, c);
    });

    const allClients = (allClientsData?.getAllClientsWeb ?? []).filter(
      (c) => c.slug
    );
    const serviceNameLower = service?.servicesName?.trim().toLowerCase();
    allClients.forEach((c) => {
      const matched = c.services?.some((s) => {
        if (service?.id && s.value && s.value === service.id) return true;
        if (serviceNameLower && s.label?.trim().toLowerCase() === serviceNameLower)
          return true;
        return false;
      });
      if (matched) map.set(c.id, c);
    });

    return Array.from(map.values()).slice(0, 12);
  }, [workData, allClientsData, service]);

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
  const heroDescription =
    service.servicesHeading?.trim() || stripHtml(service.servicesPara1);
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

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma */}
      <AmbientPastelBg />

      {/* Hero Section matching Figma Sub-Service (62:7332) */}
      <section className="relative z-10 mx-auto max-w-[1520px] px-6 pb-20 pt-10 md:pt-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left column */}
          <div className="flex flex-col items-start">
            <Link
              href={parentHref}
              className="rounded-full border border-black/10 bg-white/85 px-3.5 py-1 text-[11px] font-semibold tracking-[0.9px] text-[#4a4a4a] uppercase backdrop-blur-sm transition hover:border-black/25 hover:text-[#111111]"
            >
              {parentBadge}
            </Link>

            <h1 className="mt-5 text-[38px] font-bold leading-[1.12] tracking-[-0.02em] text-[#111111] md:text-[52px] xl:text-[60px]">
              {service.servicesName}
            </h1>

            {heroDescription && (
              <p className="mt-5 max-w-[640px] text-[16px] leading-[28px] text-[#555555] md:text-[18px] md:leading-[30px]">
                {heroDescription}
              </p>
            )}

            {/* Structured metadata table matching Figma */}
            <div className="mt-7 w-full max-w-[560px] border-t border-black/[0.08]">
              <div className="grid grid-cols-[130px_1fr] items-center border-b border-black/[0.08] py-3.5 text-[14px]">
                <span className="text-[#858792]">Category</span>
                <Link
                  href={parentHref}
                  className="font-medium text-[#111111] hover:underline"
                >
                  {parentBadge}
                </Link>
              </div>
              {capabilities.length > 0 && (
                <div className="grid grid-cols-[130px_1fr] items-center border-b border-black/[0.08] py-3.5 text-[14px]">
                  <span className="text-[#858792]">Capabilities</span>
                  <span className="font-medium text-[#111111]">
                    {capabilities
                      .slice(0, 3)
                      .map((c) => c.label)
                      .filter(Boolean)
                      .join(", ")}
                    {capabilities.length > 3
                      ? ` +${capabilities.length - 3} more`
                      : ""}
                  </span>
                </div>
              )}
              {experts.length > 0 && (
                <div className="grid grid-cols-[130px_1fr] items-center border-b border-black/[0.08] py-3.5 text-[14px]">
                  <span className="text-[#858792]">Specialists</span>
                  <span className="font-medium text-[#111111]">
                    {experts.length} Dedicated Experts
                  </span>
                </div>
              )}
            </div>

            <div className="mt-8">
              <ActionPill href="/#contact" className="px-[28px]">
                Let&apos;s Scale Your Business
              </ActionPill>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[24px] border border-[#e2dcd0] bg-[#111111] shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
              {coverImg ? (
                <img
                  src={coverImg}
                  alt={service.servicesName || "Service visual"}
                  className="size-full object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#f4f7f9] to-[#ebe6f6] p-8 text-center">
                  <span className="text-[28px] font-bold text-[#111218]">
                    {service.servicesName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section matching Figma ("Beyond Clicks. Built for Conversions.") */}
      {capabilities.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16 md:py-20">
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
              <p className="max-w-[660px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                {capDescription}
              </p>
            )}
          </div>

          <div className="border-t border-black/[0.08]">
            {capabilities.map((cap, idx) => (
              <div
                key={cap.id || `${cap.label}-${idx}`}
                className="grid grid-cols-1 items-baseline gap-2 border-b border-black/[0.08] py-5 transition-colors hover:bg-[#fafafa] md:grid-cols-[340px_1fr] md:gap-8 md:px-4"
              >
                <h3 className="text-[17px] font-bold text-[#111218] md:text-[18px]">
                  {cap.label}
                </h3>
                <p className="text-[15px] leading-[26px] text-[#6f6f6f]">
                  {stripHtml(cap.description)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trusted By Brands matching Figma ("Trusted By Brands, Chosen for Performance.") */}
      {brandClients.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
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
                <Link
                  key={client.id}
                  href={`/case-studies/${client.slug}`}
                  className="group flex h-[100px] items-center justify-center overflow-hidden rounded-[16px] border border-[#e2dcd0] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
                  style={{
                    backgroundColor: client.clientColorTheme || "#ffffff",
                  }}
                >
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={client.projectName || "Brand"}
                      className="max-h-[56px] max-w-[130px] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <span className="text-center text-[14px] font-bold text-[#111218]">
                      {client.projectName}
                    </span>
                  )}
                </Link>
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

