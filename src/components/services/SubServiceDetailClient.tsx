"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useAllServices,
  useServiceBySlug,
  useServicesExpert,
  useServicesWork,
} from "@/apollo/actions";
import type { ServiceItemData } from "@/apollo/queries";
import { ActionPill } from "@/components/home/ActionPill";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { TiltCard } from "@/components/home/PremiumMotion";
import { ServiceContentBlocks } from "@/components/services/ServiceContentBlocks";
import { AnimatedProcessSection } from "@/components/services/AnimatedProcessSection";
import { Team3DCard } from "@/components/team/TeamListingClient";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { TrustedBrandsSlider } from "@/components/shared/TrustedBrandsSlider";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import {
  resolveMatchedClients,
  resolveMatchedExperts,
  splitTwoLineServiceTitle,
} from "@/lib/services";

interface SubServiceDetailClientProps {
  parentSlug?: string;
  subSlug: string;
  initialService?: ServiceItemData | null;
  initialAllServices?: ServiceItemData[];
}

const CAPABILITY_CARD_PALETTES = [
  "from-[#f5f8ff] via-[#eef3fc] to-[#e7eefb]",
  "from-[#f4f9f6] via-[#ebf5ef] to-[#e3efe8]",
  "from-[#fff8f1] via-[#fcf1e6] to-[#f8e9db]",
  "from-[#f9f5fd] via-[#f3ecfa] to-[#ece3f7]",
];

const PULSEPLAY_PASTELS = [
  "#efeafd",
  "#e8f5ee",
  "#edf3fb",
  "#fdeff3",
  "#f5f2eb",
];

function renderAccentHeadingLines(raw?: string | null) {
  const trimmed = raw?.trim() || "";
  if (!trimmed) return null;
  const words = trimmed.split(/\s+/);
  if (words.length >= 2) {
    const lastWord = words.pop();
    return (
      <>
        <span className="block text-[32px] font-bold leading-[1.15] text-[#111111] md:text-[42px] xl:text-[48px]">
          {words.join(" ")}
        </span>
        <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] text-[#111111] md:text-[44px] xl:text-[48px]">
          {lastWord}
        </span>
      </>
    );
  }
  return (
    <span className="block text-[32px] font-bold leading-[1.15] text-[#111111] md:text-[42px] xl:text-[48px]">
      {trimmed}
    </span>
  );
}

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
  initialService = null,
  initialAllServices = [],
}: SubServiceDetailClientProps) {
  const prefersReducedMotion = useReducedMotion();
  const { data: serviceData, loading } = useServiceBySlug(subSlug);
  const { data: allServicesData } = useAllServices();
  const { data: allTeamData } = useAllActiveTeamMember();
  const { data: allClientsData } = useAllClientsWeb();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const allServices = useMemo(() => {
    const source =
      allServicesData?.getAllServices &&
        allServicesData.getAllServices.length > 0
        ? allServicesData.getAllServices
        : initialAllServices;
    return source.filter((s) => s.status !== false);
  }, [allServicesData, initialAllServices]);

  // Merge single query with full list entry (ensures populated parentCategory & fallback fields)
  const service = useMemo(() => {
    const fromSingle = serviceData?.getServicesBySlug ?? initialService;
    const fromAll = allServices.find((s) => s.slug === subSlug);
    if (!fromSingle && !fromAll) return null;
    return {
      ...fromAll,
      ...fromSingle,
      parentCategory:
        fromSingle?.parentCategory ?? fromAll?.parentCategory ?? null,
    };
  }, [serviceData, initialService, allServices, subSlug]);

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
          matchedClient?.projectLogoTransparent ||
          matchedClient?.projectLogo ||
          brand.logo ||
          matchedClient?.sliderImage ||
          matchedClient?.blackAndWhiteLogo?.logo
        );
        return {
          key: brand.value || brand.label || String(idx),
          label: brand.label?.trim() || matchedClient?.projectName || "Brand",
          logoUrl,
          slug: matchedClient?.slug?.trim() || null,
          bgColor: matchedClient?.clientColorTheme || null,
        };
      });
    }

    return brandClients.map((client) => ({
      key: client.id,
      label: client.projectName?.trim() || "Brand",
      logoUrl: buildCdnUrl(
        client.projectLogoTransparent ||
        client.projectLogo ||
        client.sliderImage ||
        client.blackAndWhiteLogo?.logo
      ),
      slug: client.slug?.trim() || null,
      bgColor: client.clientColorTheme || null,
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
    service.heroImage ||
    service.servicesCover ||
    service.servicesAvatar ||
    service.servicesImg1
  );

  const overviewSection = service.overviewSection;
  const showOverview = Boolean(
    overviewSection?.enabled &&
    (overviewSection.heading?.trim() || overviewSection.description?.trim())
  );
  const overviewParagraphs = (overviewSection?.description || "")
    .split(/\r?\n+/)
    .map((p) => stripHtml(p))
    .filter(Boolean);

  const offeringsSection = service.offeringsSection;
  const offeringsItems = (offeringsSection?.items ?? []).filter(
    (it) => it?.title?.trim() || it?.description?.trim()
  );
  const showOfferings = Boolean(
    offeringsSection?.enabled &&
    (offeringsSection.heading?.trim() || offeringsItems.length > 0)
  );

  const platformsSection = service.platformsSection;
  const platformsItems = (platformsSection?.items ?? []).filter(
    (it) =>
      it?.title?.trim() ||
      it?.description?.trim() ||
      (it?.points ?? []).some((p) => p?.trim())
  );
  const showPlatforms = Boolean(
    platformsSection?.enabled &&
    (platformsSection.heading?.trim() || platformsItems.length > 0)
  );

  const aiSection = service.aiSection;
  const aiItems = (aiSection?.items ?? []).filter(
    (it) => it?.title?.trim() || it?.description?.trim()
  );
  const showAiSection = Boolean(
    aiSection?.enabled && (aiSection.heading?.trim() || aiItems.length > 0)
  );

  const techStackSection = service.techStackSection;
  const techStackItems = (techStackSection?.items ?? []).filter(
    (it) => it?.name?.trim() || it?.logo?.trim()
  );
  const showTechStack = Boolean(
    techStackSection?.enabled &&
    (techStackSection.heading?.trim() || techStackItems.length > 0)
  );

  const whyChooseSection = service.whyChooseSection;
  const showWhyChoose = Boolean(
    whyChooseSection?.enabled &&
    (whyChooseSection.heading?.trim() || whyChooseSection.description?.trim())
  );

  const hasStructuredSections =
    showOverview ||
    showOfferings ||
    showPlatforms ||
    showAiSection ||
    showTechStack ||
    showWhyChoose;

  const visibility = service.sectionVisibility;
  const showContentBlocks =
    visibility?.contentBlocks !== false &&
    (service.contentBlocks ?? []).length > 0;
  const showBrands = visibility?.brands !== false && trustedBrands.length > 0;
  const showTeam = visibility?.team !== false && experts.length > 0;
  const showFaqsSection = visibility?.faqs !== false;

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
            <p className="mt-5 max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
              {heroDescription}
            </p>
          )}

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center">
            <ActionPill
              href={heroCtaLink}
              className="h-[48px] px-7 text-[14.5px] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
            >
              {heroCtaText}
            </ActionPill>
          </div>

          {/* Hero Banner Image */}
          {coverImg && (
            <div className="mt-10 w-full max-w-[1040px]">
              <div className="overflow-hidden rounded-[24px] border border-black/[0.06] bg-[#0c0e14] shadow-[0_24px_64px_rgba(15,23,42,0.1)]">
                <img
                  src={coverImg}
                  alt={service.servicesName || "Service showcase"}
                  className="max-h-[460px] w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Dynamic Content Blocks (right below Hero section image) */}
      {showContentBlocks && hasContentBlocks && (
        <ServiceContentBlocks blocks={service.contentBlocks} />
      )}

      {/* 3. Overview Section */}
      {showOverview && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-4 md:px-10 md:pb-20">
          <div className="mx-auto max-w-[1320px]">
            {overviewSection?.heading?.trim() && (
              <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111111] md:text-[36px] xl:text-[40px]">
                {overviewSection.heading.trim()}
              </h2>
            )}
            {overviewParagraphs.length > 0 && (
              <div className="mt-5 flex flex-col gap-4 text-[15px] leading-[26px] text-[#5c5f66] md:text-[16px] md:leading-[28px]">
                {overviewParagraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Offerings Section (Creative balanced Bento grid on warm beige band) */}
      {showOfferings && (
        <section className="relative z-10 w-full overflow-x-clip bg-[#FAF4EE] py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto max-w-[1320px]">
              {(offeringsSection?.heading?.trim() ||
                offeringsSection?.description?.trim()) && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="mx-auto mb-12 flex max-w-[820px] flex-col items-center gap-[14px] text-center md:mb-14"
                >
                  {offeringsSection?.heading?.trim() && (
                    <h2 className="text-[#111111]">
                      {renderAccentHeadingLines(offeringsSection.heading)}
                    </h2>
                  )}
                  {offeringsSection?.description?.trim() && (
                    <p className="max-w-[680px] text-[16px] font-normal leading-[26px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                      {stripHtml(offeringsSection.description)}
                    </p>
                  )}
                </motion.div>
              )}

              {offeringsItems.length > 0 && (
                <div
                  className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${
                    offeringsItems.length === 5
                      ? "lg:grid-cols-6"
                      : offeringsItems.length === 4 ||
                          offeringsItems.length === 2
                        ? "lg:grid-cols-2"
                        : "lg:grid-cols-3"
                  }`}
                >
                  {offeringsItems.map((item, idx) => {
                    const iconUrl = item.icon?.trim()
                      ? buildCdnUrl(item.icon.trim())
                      : "";
                    const pastel =
                      PULSEPLAY_PASTELS[idx % PULSEPLAY_PASTELS.length];
                    const isFiveBento = offeringsItems.length === 5;
                    const bentoSpan = isFiveBento
                      ? idx < 2
                        ? "lg:col-span-3"
                        : "lg:col-span-2"
                      : "";

                    return (
                      <motion.article
                        key={`${item.title}-${idx}`}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 22 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(idx * 0.06, 0.3),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`group relative flex flex-col overflow-hidden rounded-[24px] border border-black/[0.06] bg-white p-7 shadow-[0_6px_28px_-18px_rgba(17,18,24,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-black/[0.12] hover:shadow-[0_22px_48px_-20px_rgba(17,18,24,0.14)] md:p-8 ${bentoSpan}`}
                      >
                        {/* Subtle pastel radial bloom on hover */}
                        <span
                          aria-hidden="true"
                          style={{
                            background: `radial-gradient(ellipse at top right, ${pastel} 0%, rgba(255,255,255,0) 70%)`,
                          }}
                          className="pointer-events-none absolute inset-0 opacity-55 transition-opacity duration-300 group-hover:opacity-100"
                        />

                        <div className="relative z-10 flex h-full flex-col">
                          <div className="mb-6 flex items-center justify-between gap-4">
                            {iconUrl ? (
                              <span
                                style={{ backgroundColor: pastel }}
                                className="flex size-12 items-center justify-center rounded-[14px] border border-black/[0.05] transition-transform duration-300 group-hover:scale-105"
                              >
                                <img
                                  src={iconUrl}
                                  alt=""
                                  className="size-6 object-contain"
                                />
                              </span>
                            ) : (
                              <span className="font-serif-italic text-[34px] leading-none text-[#111218]/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#111218]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                            )}

                            <span
                              aria-hidden="true"
                              className="h-px w-10 bg-black/[0.1] transition-all duration-300 group-hover:w-16 group-hover:bg-[#111218]"
                            />
                          </div>

                          {item.title?.trim() && (
                            <h3 className="text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111218] md:text-[21px]">
                              {item.title.trim()}
                            </h3>
                          )}

                          {item.description?.trim() && (
                            <p className="mt-3 text-[14.5px] leading-[24px] text-[#5c5f66] md:text-[15px] md:leading-[25px]">
                              {stripHtml(item.description)}
                            </p>
                          )}
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. Process / Platforms Section (Animated Framer Motion Timeline — supports any number of steps) */}
      {showPlatforms && (
        <AnimatedProcessSection
          heading={platformsSection?.heading}
          description={platformsSection?.description}
          items={platformsItems}
        />
      )}

      {/* 5. AI-Enhanced Section (Creative interactive cards on warm beige band) */}
      {showAiSection && (
        <section className="relative z-10 w-full overflow-x-clip bg-[#FAF4EE] py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto max-w-[1320px]">
              {(aiSection?.heading?.trim() ||
                aiSection?.description?.trim()) && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="mx-auto mb-12 flex max-w-[820px] flex-col items-center gap-[14px] text-center md:mb-14"
                >
                  {aiSection?.heading?.trim() && (
                    <h2 className="text-[#111111]">
                      {renderAccentHeadingLines(aiSection.heading)}
                    </h2>
                  )}
                  {aiSection?.description?.trim() && (
                    <p className="max-w-[680px] text-[16px] font-normal leading-[26px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                      {stripHtml(aiSection.description)}
                    </p>
                  )}
                </motion.div>
              )}

              {aiItems.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
                  {aiItems.map((item, idx) => {
                    const iconUrl = item.icon?.trim()
                      ? buildCdnUrl(item.icon.trim())
                      : "";
                    const pastel =
                      PULSEPLAY_PASTELS[idx % PULSEPLAY_PASTELS.length];

                    return (
                      <motion.article
                        key={`${item.title}-${idx}`}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 20 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.42,
                          delay: Math.min(idx * 0.05, 0.3),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group relative flex min-h-[140px] flex-col justify-between overflow-hidden rounded-[22px] border border-black/[0.06] bg-white p-6 shadow-[0_6px_22px_-16px_rgba(17,18,24,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#111218] hover:bg-[#111218] hover:shadow-[0_22px_44px_-18px_rgba(17,18,24,0.28)]"
                      >
                        {iconUrl ? (
                          <span
                            style={{ backgroundColor: pastel }}
                            className="flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-black/[0.05] text-[#111218] transition-all duration-300 group-hover:scale-105 group-hover:border-white/15 group-hover:!bg-white/15 group-hover:text-white"
                          >
                            <img
                              src={iconUrl}
                              alt=""
                              className="size-4 object-contain transition group-hover:brightness-0 group-hover:invert"
                            />
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="h-[2.5px] w-7 rounded-full bg-[#111218]/20 transition-all duration-300 group-hover:w-12 group-hover:bg-white/60"
                          />
                        )}

                        <div className="mt-6">
                          {item.title?.trim() && (
                            <h3 className="text-[15.5px] font-bold leading-[1.35] text-[#111218] transition-colors duration-300 group-hover:text-white md:text-[16.5px]">
                              {item.title.trim()}
                            </h3>
                          )}
                          {item.description?.trim() && (
                            <p className="mt-2 text-[13.5px] leading-[21px] text-[#6f6f6f] transition-colors duration-300 group-hover:text-white/75">
                              {stripHtml(item.description)}
                            </p>
                          )}
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 7. Tech Stack Section (centered heading + 6-col logo grid) */}
      {showTechStack && (
        <section className="relative z-10 w-full bg-white py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mx-auto max-w-[1320px]">
              <div className="mb-10 text-center">
                <h2 className="text-[#111111]">
                  {techStackSection?.heading?.trim() && (
                    <span className="block text-[30px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[40px]">
                      {techStackSection.heading.trim()}
                    </span>
                  )}
                  {techStackSection?.subHeading?.trim() && (
                    <span className="font-serif-italic mt-1 block text-[32px] font-normal leading-[1.15] md:text-[42px]">
                      {techStackSection.subHeading.trim()}
                    </span>
                  )}
                </h2>
                {techStackSection?.description?.trim() && (
                  <p className="mx-auto mt-3.5 max-w-[660px] text-[14.5px] leading-[24px] text-[#6f6f6f] md:text-[15.5px]">
                    {stripHtml(techStackSection.description)}
                  </p>
                )}
              </div>

              {techStackItems.length > 0 && (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {techStackItems.map((tech, idx) => {
                    const logoUrl = tech.logo?.trim()
                      ? buildCdnUrl(tech.logo.trim())
                      : "";
                    return (
                      <div
                        key={`${tech.name}-${idx}`}
                        className="flex flex-col items-center justify-center gap-2.5 rounded-[12px] border border-black/[0.06] bg-white px-4 py-5 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.1)]"
                      >
                        {logoUrl ? (
                          <img
                            src={logoUrl}
                            alt={tech.name?.trim() || "Technology"}
                            loading="lazy"
                            className="h-9 w-auto max-w-[84px] object-contain"
                          />
                        ) : (
                          <div className="flex size-9 items-center justify-center rounded-full bg-[#f3f4f6] text-[13px] font-bold text-[#111111]">
                            {(tech.name?.trim() || "T").charAt(0).toUpperCase()}
                          </div>
                        )}
                        {tech.name?.trim() && (
                          <span className="text-center text-[12.5px] font-medium text-[#333333]">
                            {tech.name.trim()}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 8. Why Choose PulsePlay Digital CTA Banner (before FAQs) */}
      {showWhyChoose && (
        <section className="relative z-10 w-full bg-[#FAF4EE] py-16 md:py-20">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center px-6 text-center md:px-10">
            {whyChooseSection?.heading?.trim() && (
              <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111111] md:text-[36px]">
                {whyChooseSection.heading.trim()}
              </h2>
            )}
            {whyChooseSection?.description?.trim() && (
              <p className="mt-3.5 max-w-[680px] text-[15px] leading-[25px] text-[#5c5f66] md:text-[16px]">
                {stripHtml(whyChooseSection.description)}
              </p>
            )}
            <div className="mt-7">
              <ActionPill
                href={whyChooseSection?.ctaLink?.trim() || "/contact"}
                className="h-[46px] px-7 text-[14px]"
              >
                {whyChooseSection?.ctaText?.trim() || "Let's Discuss"}
              </ActionPill>
            </div>
          </div>
        </section>
      )}

      {/* 9. Legacy KPI / Impact Strip (only when no new structured sections are configured) */}
      {!hasStructuredSections && kpiCards.length > 0 && (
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

      {/* 10. FAQs Accordion */}
      {showFaqsSection && faqs.length > 0 && (
        <section
          id="service-faqs"
          className="relative z-10 mx-auto max-w-[1440px] scroll-mt-[112px] px-6 py-16 md:px-10 md:py-20"
        >
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px]">
                {service.faqHeading?.trim() || "Curious About PulsePlay?"}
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

      {/* 11. Trusted By Brands Slider */}
      {showBrands && (
        <TrustedBrandsSlider
          brands={trustedBrands}
          heading={service.brandsHeading?.trim() || "Trusted By Brands,"}
          subHeading={service.brandsSubHeading?.trim() || "Chosen for Performance."}
        />
      )}

      {/* 12. The People Behind / Team Experts */}
      {showTeam && (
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

      {/* Build for the AI Era Contact Form */}
      <BuildForAiEraContactSection />
    </div>
  );
}
