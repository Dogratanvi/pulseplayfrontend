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
import type { CaseStudyClient } from "@/apollo/queries";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { SubServiceDetailClient } from "@/components/services/SubServiceDetailClient";
import { buildCdnUrl, stripHtml } from "@/lib/media";

const SUB_CARD_BG = [
  "bg-[#f3f4fa]",
  "bg-[#eff4fa]",
  "bg-[#eff5ee]",
  "bg-[#fbf3ec]",
  "bg-[#fbedf0]",
];

const PROCESS_STEPS = [
  {
    key: "discover",
    title: "Discover",
    description: "Understand your business, audience, and growth objectives.",
    iconBg: "bg-[#eef0fb] text-[#4f5bd5]",
  },
  {
    key: "strategise",
    title: "Strategise",
    description: "Build a channel-specific advertising strategy.",
    iconBg: "bg-[#f4eefb] text-[#8b4fd5]",
  },
  {
    key: "execute",
    title: "Execute",
    description:
      "Launch campaigns with compelling creatives and precise targeting.",
    iconBg: "bg-[#fdf3e7] text-[#e07a2f]",
  },
  {
    key: "optimise",
    title: "Optimise",
    description: "Analyse performance and continuously improve results.",
    iconBg: "bg-[#eaf7ee] text-[#28a05a]",
  },
];

function ProcessIcon({ type }: { type: string }) {
  if (type === "discover") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 7l3 3m0-3L4 10m11 7a2 2 0 104 0 2 2 0 00-4 0zM5 17a2 2 0 104 0 2 2 0 00-4 0zm10-10h4m-2-2v4M9 17h6m-4-7l4 4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "strategise") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M12 4v16M4 12h16M12 4a12 12 0 013.5 8A12 12 0 0112 20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === "execute") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect
          x="3.5"
          y="4.5"
          width="17"
          height="15"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M3.5 9.5h17M9.5 9.5v10"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M14.5 4.5c2.8 0 5 2.2 5 5 0 3.7-4.5 7.5-7.5 10-3-2.5-7.5-6.3-7.5-10 0-2.8 2.2-5 5-5 1.1 0 2.1.4 2.5 1 .4-.6 1.4-1 2.5-1z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 11.5l1.7 1.7 3.3-3.7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function clientMatchesService(
  client: CaseStudyClient,
  serviceId?: string | null,
  serviceName?: string | null
): boolean {
  const nameLower = serviceName?.trim().toLowerCase();
  return Boolean(
    client.services?.some((s) => {
      if (serviceId && s.value && s.value === serviceId) return true;
      if (nameLower && s.label?.trim().toLowerCase() === nameLower) return true;
      return false;
    })
  );
}

export function ServiceDetailClient({ slug }: { slug: string }) {
  const { data: serviceData, loading } = useServiceBySlug(slug);
  const { data: allServicesData } = useAllServices();
  const { data: allTeamData } = useAllActiveTeamMember();
  const { data: allClientsData } = useAllClientsWeb();

  const allServices = useMemo(
    () => (allServicesData?.getAllServices ?? []).filter((s) => s.status !== false),
    [allServicesData]
  );

  const service = useMemo(() => {
    const fromSingle = serviceData?.getServicesBySlug;
    const fromAll = allServices.find((s) => s.slug === slug);
    if (!fromSingle && !fromAll) return null;
    return {
      ...fromAll,
      ...fromSingle,
      parentCategory: fromAll?.parentCategory ?? fromSingle?.parentCategory ?? null,
    };
  }, [serviceData, allServices, slug]);

  const childSubServices = useMemo(() => {
    if (!service?.id) return [];
    return allServices.filter(
      (s) => s.parentCategory?.id === service.id && s.slug
    );
  }, [allServices, service]);

  const { data: expertsData } = useServicesExpert(service?.id);
  const { data: workData } = useServicesWork(service?.id);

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

  const allClients = useMemo(
    () => (allClientsData?.getAllClientsWeb ?? []).filter((c) => c.slug),
    [allClientsData]
  );

  // Strictly only clients who used this main service or any of its child sub-services
  const serviceClients = useMemo(() => {
    const map = new Map<string, CaseStudyClient>();

    (workData?.getServicesWork ?? []).forEach((c) => {
      if (c.id && c.slug) map.set(c.id, c);
    });

    allClients.forEach((client) => {
      if (clientMatchesService(client, service?.id, service?.servicesName)) {
        map.set(client.id, client);
        return;
      }
      if (
        childSubServices.some((sub) =>
          clientMatchesService(client, sub.id, sub.servicesName)
        )
      ) {
        map.set(client.id, client);
      }
    });

    return Array.from(map.values());
  }, [workData, allClients, service, childSubServices]);

  // Map each child sub-service id -> matching case study clients
  const subServiceClientsMap = useMemo(() => {
    const map = new Map<string, CaseStudyClient[]>();
    childSubServices.forEach((sub) => {
      const matched = allClients.filter((c) =>
        clientMatchesService(c, sub.id, sub.servicesName)
      );
      map.set(sub.id, matched);
    });
    return map;
  }, [childSubServices, allClients]);

  // If this slug actually points to a sub-service, render the Sub-Service layout automatically!
  if (service?.parentCategory?.id) {
    return (
      <SubServiceDetailClient
        parentSlug={service.parentCategory.slug || undefined}
        subSlug={slug}
      />
    );
  }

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

  // Split sub-services into top row (3) and bottom row (remainder) to match Figma bento when 5 items
  const topRowSubServices =
    childSubServices.length === 5
      ? childSubServices.slice(0, 3)
      : childSubServices;
  const bottomRowSubServices =
    childSubServices.length === 5 ? childSubServices.slice(3) : [];

  const renderSubServiceCard = (
    sub: (typeof childSubServices)[number],
    idx: number
  ) => {
    const bgClass = SUB_CARD_BG[idx % SUB_CARD_BG.length];
    const subDesc =
      sub.servicesHeading?.trim() ||
      stripHtml(sub.servicesPara1) ||
      sub.capabilitiesDescription?.trim() ||
      "";
    const tags = (sub.capabilities ?? [])
      .map((c) => c.label?.trim())
      .filter((label): label is string => Boolean(label))
      .slice(0, 4);
    const matchedClients = subServiceClientsMap.get(sub.id) ?? [];
    const previewClients = matchedClients.slice(0, 2);

    return (
      <Link
        key={sub.id}
        href={`/services/${service.slug}/${sub.slug}`}
        className={`group flex flex-col justify-between rounded-[18px] ${bgClass} p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)]`}
      >
        <div>
          <h3 className="text-[20px] font-bold leading-[1.3] text-[#111218] transition-colors group-hover:text-black/75">
            {sub.servicesName}
          </h3>
          {subDesc && (
            <p className="mt-2 line-clamp-2 text-[14px] leading-[22px] text-[#5c6066]">
              {subDesc}
            </p>
          )}

          {tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tags.map((tag, tIdx) => (
                <span
                  key={`${tag}-${tIdx}`}
                  className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111218] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 pt-1">
          <span className="text-[13px] font-semibold text-[#111218] transition group-hover:underline">
            View Service
          </span>

          {matchedClients.length > 0 && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#494c52] shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
              <span className="flex -space-x-1.5">
                {previewClients.map((cl) => {
                  const logo = buildCdnUrl(
                    cl.projectLogoTransparent || cl.projectLogo
                  );
                  return (
                    <span
                      key={cl.id}
                      className="flex size-[20px] items-center justify-center overflow-hidden rounded-full border border-white bg-[#f4f4f4]"
                      style={{
                        backgroundColor: cl.clientColorTheme || "#f4f4f4",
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
              </span>
              <span>
                {matchedClients.length}{" "}
                {matchedClients.length === 1 ? "Case Study" : "Case Studies"}
              </span>
            </span>
          )}
        </div>
      </Link>
    );
  };

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma */}
      <AmbientPastelBg />

      {/* Hero Section matching Figma Service (62:3516) */}
      <section className="relative z-10 mx-auto max-w-[1520px] px-6 pb-20 pt-10 md:pt-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left */}
          <div className="flex flex-col items-start">
            <Link
              href="/services"
              className="rounded-full border border-black/10 bg-white/85 px-3.5 py-1 text-[11px] font-semibold tracking-[0.9px] text-[#4a4a4a] uppercase backdrop-blur-sm transition hover:border-black/25 hover:text-[#111111]"
            >
              Services
            </Link>

            <h1 className="mt-5 text-[38px] font-bold leading-[1.12] tracking-[-0.02em] text-[#111111] md:text-[54px] xl:text-[64px]">
              {service.servicesName}
            </h1>

            {heroDescription && (
              <p className="mt-5 max-w-[680px] text-[16px] leading-[28px] text-[#555555] md:text-[18px] md:leading-[30px]">
                {heroDescription}
              </p>
            )}

            <div className="mt-8">
              <ActionPill href="/#contact" className="px-[28px]">
                Let&apos;s Drive Growth
              </ActionPill>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-[24px] border border-[#e2dcd0] bg-[#111111] shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
              {coverImg ? (
                <img
                  src={coverImg}
                  alt={service.servicesName || "Service showcase"}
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

      {/* Sub-Services Grid matching Figma ("Everything Your Brand Needs, To Win Attention.") */}
      {childSubServices.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1520px] px-6 py-16">
          <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Everything Your Brand Needs,
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                To Win Attention.
              </span>
            </h2>
            <p className="max-w-[660px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
              From building a strong digital foundation to driving measurable
              growth, explore how our integrated {service.servicesName} services
              help brands strengthen their online presence and reach the right
              audience.
            </p>
          </div>

          <div className="flex flex-col gap-[16px]">
            <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3">
              {topRowSubServices.map((sub, idx) =>
                renderSubServiceCard(sub, idx)
              )}
            </div>
            {bottomRowSubServices.length > 0 && (
              <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
                {bottomRowSubServices.map((sub, idx) =>
                  renderSubServiceCard(sub, idx + topRowSubServices.length)
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Main Service Capabilities (if populated) */}
      {capabilities.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
          <div className="mx-auto mb-10 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                {service.capabilitiesHeading?.trim() || "Core Capabilities"}
              </span>
              {service.capabilitiesSubHeading?.trim() && (
                <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                  {service.capabilitiesSubHeading}
                </span>
              )}
            </h2>
            {service.capabilitiesDescription && (
              <p className="max-w-[660px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                {service.capabilitiesDescription}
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

      {/* Process Section matching Figma ("From Strategy to Scale, Every Move Matters.") */}
      <section className="relative z-10 w-full bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1520px] px-6">
          <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                From Strategy to Scale,
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Every Move Matters.
              </span>
            </h2>
            <p className="max-w-[660px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
              A performance-first approach that connects audience insights,
              compelling creatives, and intelligent optimisation to deliver
              better outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.key}
                className="flex flex-col rounded-[16px] border border-black/[0.06] bg-white p-6 transition hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
              >
                <span
                  className={`flex size-[40px] items-center justify-center rounded-[10px] ${step.iconBg}`}
                >
                  <ProcessIcon type={step.key} />
                </span>
                <h3 className="mt-5 text-[18px] font-bold text-[#111218]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[22px] text-[#6f6f6f]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance in Action matching Figma: Client Logo Grid (strictly clients who used this service) */}
      {serviceClients.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 py-16">
          <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Performance in Action,
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Results That Speak.
              </span>
            </h2>
            <p className="max-w-[660px] text-[16px] leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
              Explore how we&apos;ve helped brands turn {service.servicesName}{" "}
              strategies into measurable growth through smarter targeting,
              creative campaigns, and continuous optimisation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {serviceClients.map((client) => {
              const logoSrc = buildCdnUrl(
                client.projectLogoTransparent ||
                  client.projectLogo ||
                  client.sliderImage
              );
              return (
                <Link
                  key={client.id}
                  href={`/case-studies/${client.slug}`}
                  title={client.projectName || "View case study"}
                  className="group flex h-[104px] items-center justify-center overflow-hidden rounded-[16px] border border-black/[0.06] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
                  style={{
                    backgroundColor: client.clientColorTheme || "#ffffff",
                  }}
                >
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={client.projectName || "Client logo"}
                      className="max-h-[58px] max-w-[132px] object-contain transition-transform duration-300 group-hover:scale-105"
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

      {/* Team Section matching Figma ("The People Behind, Every Winning Campaign.") */}
      {experts.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1280px] px-6 pb-20 pt-10">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                The People Behind,
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Every Winning Campaign.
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
    </div>
  );
}
