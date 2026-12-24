"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useSingleClientBySlug,
} from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { TeamCardsSlider } from "@/components/shared/TeamCardsSlider";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { VerticalWorkTicker } from "@/components/case-studies/VerticalWorkTicker";
import { HorizontalWorkMarquee } from "@/components/case-studies/HorizontalWorkMarquee";
import { getClientIndustries } from "@/lib/caseStudies";
import {
  buildCdnUrl,
  extractYouTubeId,
  isPlayableVideoUrl,
  stripHtml,
} from "@/lib/media";

function splitMetricValue(val?: string | null): { main: string; suffix: string } {
  const raw = val?.trim() || "";
  const match = raw.match(/^([0-9.,+-]+)\s*([a-zA-Z%+]+)?$/);
  if (!match) return { main: raw, suffix: "" };
  return { main: match[1] ?? raw, suffix: match[2] ?? "" };
}

const RELATED_CARD_TINTS = ["#edf3fb", "#e8f5ee", "#fdf4ec", "#f3effd"];

export function CaseStudyDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useSingleClientBySlug(slug);
  const { data: teamData } = useAllActiveTeamMember();
  const { data: allClientsData } = useAllClientsWeb();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const navScrollRef = useRef<HTMLElement>(null);
  const navBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const [activeServiceVideo, setActiveServiceVideo] = useState<{
    url: string;
    thumbnail: string;
    caption: string;
    views: string;
    title: string;
  } | null>(null);
  const [isTestimonialPlaying, setIsTestimonialPlaying] = useState(false);
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [relatedPage, setRelatedPage] = useState(0);
  const relatedDragStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (!testimonialModalOpen && !activeServiceVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTestimonialModalOpen(false);
        setActiveServiceVideo(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [testimonialModalOpen, activeServiceVideo]);

  const client = data?.getSingleClientsBySlug ?? null;

  const socialItems = useMemo(() => {
    if (!client?.social || client.social.social === false) return [];

    const slider = (client.social.sliderMedia ?? []).filter(
      (item) => item?.url?.trim()
    );
    if (slider.length > 0) {
      return slider
        .filter(
          (item) =>
            item.mediaType !== "video" || isPlayableVideoUrl(item.url || "")
        )
        .map((item) => ({
          mediaType:
            item.mediaType === "video"
              ? ("video" as const)
              : ("image" as const),
          url: item.url!.trim(),
          thumbnail: item.thumbnail?.trim() || "",
          views: item.views?.trim() || "",
          caption: item.caption?.trim() || "",
        }));
    }

    const candidates = [
      client.social.column1Img,
      client.social.column1Img2,
      client.social.column2Img,
      client.social.column2Img2,
      client.social.column2Img3,
      client.social.column3Img,
      client.social.column3Img2,
      client.social.column3Img3,
      client.social.column3Img4,
      client.social.column4Img,
    ];
    const seen = new Set<string>();
    return candidates
      .map((p) => p?.trim() || "")
      .filter((p) => {
        if (!p || seen.has(p)) return false;
        seen.add(p);
        return true;
      })
      .map((url) => ({
        mediaType: "image" as const,
        url,
        thumbnail: "",
        views: "",
        caption: "",
      }));
  }, [client]);

  const workedTeam = useMemo(() => {
    const employeeWork = client?.employeeWork ?? [];
    const allMembers = teamData?.getAllActiveTeamMember ?? [];
    if (employeeWork.length === 0 || allMembers.length === 0) return [];
    const normalizeName = (str?: string | null) =>
      (str || "").trim().replace(/\s+/g, " ").toLowerCase();

    const byId = new Map(allMembers.map((m) => [m.id, m]));
    const byName = new Map(
      allMembers
        .filter((m) => m.memberName?.trim())
        .map((m) => [normalizeName(m.memberName), m])
    );

    const seenIds = new Set<string>();
    return employeeWork.reduce<
      {
        id: string;
        name: string;
        role: string;
        photo: string;
        slug: string;
      }[]
    >((acc, emp) => {
      const rawLabel = emp.label?.trim() || "";
      const fallbackName = rawLabel
        .replace(/\s*\([^)]*\)\s*$/, "")
        .replace(/\s+/g, " ")
        .trim();

      const matched =
        (emp.value ? byId.get(emp.value) : undefined) ||
        (fallbackName ? byName.get(normalizeName(fallbackName)) : undefined);

      // Only show currently active team members (skip anyone who has left)
      if (!matched || !matched.id || seenIds.has(matched.id)) return acc;
      seenIds.add(matched.id);

      acc.push({
        id: matched.id,
        name: matched.memberName?.trim() || fallbackName || "Team Member",
        role: matched.memberDesignation?.trim() || "",
        photo: buildCdnUrl(matched.memberCover || matched.memberAvatar),
        slug: matched.slug?.trim() || "",
      });
      return acc;
    }, []);
  }, [client, teamData]);

  const relatedClients = useMemo(() => {
    const all = allClientsData?.getAllClientsWeb ?? [];
    const others = all.filter(
      (c) => c.slug && c.id !== client?.id && c.slug !== slug
    );
    const currentIndustries = new Set(getClientIndustries(client));
    const currentServices = new Set(
      (client?.services ?? []).map((s) => s.label?.trim()).filter(Boolean)
    );
    const prioritized = [...others].sort((a, b) => {
      const aScore =
        getClientIndustries(a).filter((i) => currentIndustries.has(i)).length +
        (a.services ?? []).filter((s) => currentServices.has(s.label?.trim()))
          .length;
      const bScore =
        getClientIndustries(b).filter((i) => currentIndustries.has(i)).length +
        (b.services ?? []).filter((s) => currentServices.has(s.label?.trim()))
          .length;
      return bScore - aScore;
    });
    return prioritized.slice(0, 10);
  }, [allClientsData, client, slug]);

  const servicesImpactList = useMemo(
    () =>
      client?.servicesImpact?.servicesImpact !== false
        ? (client?.servicesImpact?.list ?? []).filter((item) => {
            if (!item) return false;
            const hasTitle = Boolean(item.title?.trim());
            const hasDesc = Boolean(item.description?.trim());
            const hasMetrics = (item.metrics ?? []).some(
              (m) => m?.value?.trim() || m?.label?.trim()
            );
            const hasSectionContent = (item.sections ?? []).some(
              (s) => s?.paragraph?.trim() || s?.subHeading?.trim()
            );
            const hasMedia = (item.sliderMedia ?? []).some((m) =>
              m?.url?.trim()
            );
            return (
              hasTitle ||
              hasDesc ||
              hasMetrics ||
              hasSectionContent ||
              hasMedia
            );
          })
        : [],
    [client]
  );

  // Scroll-spy for service tabs when there are multiple service sections
  useEffect(() => {
    if (servicesImpactList.length <= 1 || typeof window === "undefined") return;

    const elements = servicesImpactList
      .map((_, idx) => document.getElementById(`service-impact-${idx}`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          const parsed = Number.parseInt(
            visible.target.id.replace("service-impact-", ""),
            10
          );
          if (!Number.isNaN(parsed)) {
            setActiveServiceIdx(parsed);
          }
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [servicesImpactList]);

  // Auto-center the active pill in the horizontal mobile tab bar whenever activeServiceIdx changes
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const navEl = navScrollRef.current;
    const activeBtn = navBtnRefs.current[activeServiceIdx];
    if (!navEl || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - navEl.clientWidth / 2 + activeBtn.clientWidth / 2;
    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeServiceIdx]);

  if (loading && !client) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1440px] items-center justify-center px-6 md:px-10">
        <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!client) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[32px] font-bold text-[#111111]">
          Case Study Not Found
        </h1>
        <p className="mt-3 text-[15px] text-[#6f6f6f]">
          We couldn&apos;t find the case study you&apos;re looking for.
        </p>
        <Link
          href="/case-studies"
          className="mt-6 rounded-full bg-[#111111] px-6 py-3 text-[14px] font-medium text-white transition hover:bg-black/85"
        >
          Back to Case Studies
        </Link>
      </div>
    );
  }

  const industries = getClientIndustries(client);
  const categoryBadge =
    client.services?.[0]?.label?.trim() ||
    industries[0] ||
    "Case Study";
  const industryLabel = industries.join(", ") || "—";
  const yearLabel = client.year?.trim() || "";
  const rawWebsite = client.website?.websiteUrl?.trim() || "";
  const websiteHref = rawWebsite
    ? /^https?:\/\//i.test(rawWebsite)
      ? rawWebsite
      : `https://${rawWebsite}`
    : "";
  const description =
    stripHtml(client.projectDescription) ||
    stripHtml(client.landingDescription);

  const heroShowcaseImg = buildCdnUrl(
    client.projectLogo ||
    client.sliderImage ||
    client.projectLogoTransparent
  );

  const kpis = client.kpi?.kpi !== false ? client.kpi?.list ?? [] : [];
  const sections =
    client.caseStudySections?.caseStudySections !== false
      ? client.caseStudySections?.list ?? []
      : [];

  const handleSelectServiceTab = (idx: number) => {
    setActiveServiceIdx(idx);
    const el = document.getElementById(`service-impact-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderMediaGrid = (
    items: {
      mediaType: "image" | "video";
      url: string;
      thumbnail: string;
      views: string;
      caption: string;
    }[],
    keyPrefix: string
  ) => {
    const validItems = items.filter(
      (item) => item.mediaType !== "video" || isPlayableVideoUrl(item.url)
    );
    return (
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
        {validItems.map((item, idx) => {
          const ytId =
            item.mediaType === "video" ? extractYouTubeId(item.url) : null;
          const thumbSrc = item.thumbnail
            ? buildCdnUrl(item.thumbnail)
            : ytId
              ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
              : "";

          return (
            <div
              key={`${keyPrefix}-${item.url}-${idx}`}
              className={`group/card relative overflow-hidden rounded-[14px] border border-black/[0.06] shadow-xs ${
                item.mediaType === "video"
                  ? "aspect-[9/14] bg-[#111111]"
                  : "aspect-square bg-white"
              }`}
            >
              {item.mediaType === "video" ? (
                <button
                  type="button"
                  onClick={() =>
                    setActiveServiceVideo({
                      url: item.url,
                      thumbnail: item.thumbnail,
                      caption: item.caption,
                      views: item.views,
                      title:
                        item.caption ||
                        `${client.projectName} video ${idx + 1}`,
                    })
                  }
                  aria-label={`Play ${item.caption || "video"}`}
                  className="relative size-full cursor-pointer"
                >
                  {thumbSrc ? (
                    <img
                      src={thumbSrc}
                      alt={
                        item.caption ||
                        `${client.projectName} video ${idx + 1}`
                      }
                      className="size-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                    />
                  ) : (
                    <video
                      src={buildCdnUrl(item.url)}
                      preload="metadata"
                      muted
                      playsInline
                      className="size-full object-cover"
                    />
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover/card:bg-black/30">
                    <span className="flex size-12 items-center justify-center rounded-full bg-white/95 text-[16px] text-[#111111] shadow-lg transition-transform group-hover/card:scale-110">
                      ▶
                    </span>
                  </span>
                </button>
              ) : (
                <img
                  src={buildCdnUrl(item.url)}
                  alt={item.caption || `${client.projectName} work ${idx + 1}`}
                  className="size-full object-contain transition-transform duration-300 group-hover/card:scale-[1.02]"
                />
              )}

              {(item.views || item.caption) && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3.5 pt-10 text-left">
                  {item.views && (
                    <p className="text-[11px] font-semibold text-white">
                      ▶ {item.views}
                    </p>
                  )}
                  {item.caption && (
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-[1.4] text-white/90">
                      {item.caption}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const relatedPageCount = Math.max(1, Math.ceil(relatedClients.length / 2));
  const safeRelatedPage = relatedPage < relatedPageCount ? relatedPage : 0;
  const visibleRelated = relatedClients.slice(
    safeRelatedPage * 2,
    safeRelatedPage * 2 + 2
  );

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero Section */}
      <section className="relative z-10 overflow-hidden pb-14 pt-10 md:pt-14">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left */}
          <div className="flex flex-col items-start">
            <span className="rounded-full border border-black/[0.08] bg-white/90 px-[15px] py-[6px] text-[10.5px] font-semibold tracking-[0.9px] text-[#4a4a4a] uppercase shadow-2xs">
              {categoryBadge}
            </span>

            <h1 className="mt-5 text-[36px] font-bold leading-[1.15] text-[#1c1d1f] md:text-[48px] xl:text-[54px]">
              {client.projectName}
            </h1>

            {description && (
              <p className="mt-5 max-w-[680px] text-[15px] leading-[26px] text-[#555555] md:text-[16px] md:leading-[28px]">
                {description}
              </p>
            )}

            <div className="mt-7 w-full border-t border-black/[0.08]">
              <div className="grid grid-cols-[120px_1fr] items-center border-b border-black/[0.08] py-3.5 text-[14px]">
                <span className="text-[#858792]">Industry</span>
                <span className="font-medium text-[#1c1d1f]">
                  {industryLabel}
                </span>
              </div>
              {yearLabel && (
                <div className="grid grid-cols-[120px_1fr] items-center border-b border-black/[0.08] py-3.5 text-[14px]">
                  <span className="text-[#858792]">Year</span>
                  <span className="font-medium text-[#1c1d1f]">
                    {yearLabel}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <ActionPill href="/#contact" className="px-[28px]">
                Book a Strategy Call
              </ActionPill>
              {websiteHref && (
                <a
                  href={websiteHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111111] underline decoration-black/40 underline-offset-4 transition-colors hover:decoration-[#111111]"
                >
                  <span>Visit Website</span>
                  <FaArrowRight className="size-3" />
                </a>
              )}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute size-[340px] rounded-full bg-gradient-to-tr from-[#dff2ea]/70 via-[#eef5fb]/60 to-[#f7efe7]/70 blur-3xl"
            />
            <div className="relative z-10 flex w-full max-w-[440px] items-center justify-center">
              {heroShowcaseImg ? (
                <img
                  src={heroShowcaseImg}
                  alt={`${client.projectName} feature image`}
                  className="h-auto max-h-[420px] w-auto max-w-full rounded-[24px] object-contain"
                />
              ) : (
                <span className="text-[24px] font-bold text-[#111111]">
                  {client.projectName}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Top KPI Cards */}
      {kpis.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 md:px-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {kpis.map((item, idx) => {
              const { main, suffix } = splitMetricValue(item.number);
              return (
                <div
                  key={`${item.heading}-${idx}`}
                  className="flex flex-col rounded-[20px] border border-black/[0.06] bg-white px-7 py-6 shadow-[0_8px_28px_-14px_rgba(0,0,0,0.08)]"
                >
                  {item.heading && (
                    <span className="text-[10.5px] font-medium tracking-[1.2px] text-[#888888] uppercase">
                      {item.heading}
                    </span>
                  )}
                  <div className="mt-2.5 text-[36px] font-bold leading-none text-[#111111] md:text-[42px]">
                    {main}
                    {suffix && (
                      <span className="font-serif-italic font-normal">
                        {suffix}
                      </span>
                    )}
                  </div>
                  {item.text && (
                    <p className="mt-3 text-[13px] text-[#6f6f6f]">
                      {item.text}
                    </p>
                  )}
                  {item.subText && (
                    <p className="font-serif-italic mt-0.5 text-[14px] text-[#3a3a3a]">
                      {item.subText}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Services & Measurable Impact — sticky left index when > 1 service + clean stacked blocks */}
      {servicesImpactList.length > 0 ? (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-4 md:px-10">
          <div
            className={
              servicesImpactList.length > 1
                ? "grid grid-cols-1 items-start gap-10 lg:grid-cols-[220px_1fr] xl:gap-16"
                : "flex flex-col"
            }
          >
            {servicesImpactList.length > 1 && (
              <aside className="sticky top-[70px] z-30 -mx-6 bg-white px-4 pb-2 pt-2 shadow-[0_6px_18px_rgba(17,17,17,0.04)] md:top-[88px] md:-mx-10 md:px-10 lg:top-[104px] lg:mx-0 lg:self-start lg:bg-transparent lg:p-0 lg:shadow-none">
                <div className="relative">
                  <nav
                    ref={navScrollRef}
                    aria-label="Case study services"
                    className="flex gap-2 overflow-x-auto pb-1 pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-black/[0.08] lg:pb-0 lg:pr-0"
                  >
                    {servicesImpactList.map((item, idx) => {
                      const isActive = activeServiceIdx === idx;
                      return (
                        <button
                          key={`${item.title}-${idx}`}
                          ref={(el) => {
                            navBtnRefs.current[idx] = el;
                          }}
                          type="button"
                          onClick={() => handleSelectServiceTab(idx)}
                          className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-left text-[13px] transition-colors lg:relative lg:-ml-px lg:shrink lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-l-2 lg:bg-transparent lg:py-2.5 lg:pl-4 lg:pr-0 lg:text-[13.5px] lg:leading-[1.4] ${
                            isActive
                              ? "border-[#111218] bg-[#111218] font-medium text-white lg:border-[#111218] lg:bg-transparent lg:font-semibold lg:text-[#111218]"
                              : "border-black/[0.1] bg-white text-[#6f6f6f] hover:text-[#111218] lg:border-transparent lg:bg-transparent lg:font-normal lg:text-[#6f6f6f] lg:hover:text-[#111218]"
                          }`}
                        >
                          {item.title || `Service ${idx + 1}`}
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
                      width: `${Math.round(((activeServiceIdx + 1) / servicesImpactList.length) * 100)}%`,
                    }}
                  />
                </div>
              </aside>
            )}

            <div className="flex min-w-0 flex-col gap-6 md:gap-8">
              {servicesImpactList.map((item, idx) => {
                const serviceSections = item.sections ?? [];
                const serviceMedia = (item.sliderMedia ?? [])
                  .filter((m) => m?.url?.trim())
                  .map((m) => ({
                    mediaType:
                      m.mediaType === "video"
                        ? ("video" as const)
                        : ("image" as const),
                    url: m.url!.trim(),
                    thumbnail: m.thumbnail?.trim() || "",
                    views: m.views?.trim() || "",
                    caption: m.caption?.trim() || "",
                    width:
                      m.width === "mobile"
                        ? ("mobile" as const)
                        : ("desktop" as const),
                  }));

                const isActiveCard = activeServiceIdx === idx;

                return (
                  <div
                    key={`${item.title}-${idx}`}
                    id={`service-impact-${idx}`}
                    className={`scroll-mt-[148px] lg:scroll-mt-28 origin-center rounded-[20px] border bg-white p-6 transition-all duration-500 ease-out will-change-transform md:p-8 ${
                      isActiveCard
                        ? "scale-[1.02] border-black/[0.12] opacity-100 shadow-[0_14px_40px_rgba(17,18,24,0.08)]"
                        : "scale-[0.98] border-black/[0.05] opacity-75 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
                    }`}
                  >
                    {/* Service Section Header */}
                    <div className="border-b border-black/[0.08] pb-5">
                      <h2 className="text-[24px] font-bold leading-[1.2] text-[#111218] md:text-[28px]">
                        {item.title}
                      </h2>
                      {item.description && (
                        <p className="mt-1.5 text-[14px] leading-[22px] text-[#6f6f6f] md:text-[15px]">
                          {stripHtml(item.description)}
                        </p>
                      )}
                    </div>

                    {/* Stacked Narrative Sections (The Challenge / The Solution / The Outcome) */}
                    {serviceSections.length > 0 && (
                      <div className="flex flex-col gap-5 py-6">
                        {serviceSections.map((sec, sIdx) => (
                          <div
                            key={`${sec.heading}-${sIdx}`}
                            className="flex flex-col"
                          >
                            {sec.heading && (
                              <h3 className="text-[14px] font-bold text-[#111218] md:text-[15px]">
                                {sec.heading}
                              </h3>
                            )}
                            {sec.subHeading && (
                              <p className="font-serif-italic mt-0.5 text-[13px] text-[#6f6f6f]">
                                {sec.subHeading}
                              </p>
                            )}
                            {sec.paragraph && (
                              <p className="mt-1 text-[14px] leading-[22px] text-[#6f6f6f]">
                                {stripHtml(sec.paragraph)}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Single Horizontal Rounded Metrics Bar */}
                    {item.metrics && item.metrics.length > 0 && (
                      <div className="grid grid-cols-1 gap-6 rounded-[16px] border border-black/[0.06] bg-[#fafafa] px-7 py-6 sm:grid-cols-3">
                        {item.metrics.map((metric, mIdx) => {
                          const { main, suffix } = splitMetricValue(
                            metric.value
                          );
                          return (
                            <div key={`${metric.label}-${mIdx}`}>
                              <div className="text-[32px] font-bold leading-none text-[#111218] md:text-[38px]">
                                {main}
                                {suffix && (
                                  <span className="font-serif-italic font-normal">
                                    {suffix}
                                  </span>
                                )}
                              </div>
                              {metric.label && (
                                <div className="mt-2 text-[12.5px] text-[#777777]">
                                  {metric.label}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Per-service Media / Proof Showcase below KPI */}
                    {serviceMedia.length > 0 && (
                      <div className="mt-7">
                        <h3 className="mb-4 text-[18px] font-bold text-[#111218] md:text-[20px]">
                          {item.sliderHeading?.trim() || (
                            <>
                              Ideas Into Action,{" "}
                              <span className="font-serif-italic font-normal">
                                Impact Into Evidence.
                              </span>
                            </>
                          )}
                        </h3>
                        {item.sliderType === "vertical-ticker" ? (
                          <VerticalWorkTicker
                            items={serviceMedia}
                            projectName={item.title || client.projectName || "Service"}
                            columnsCount={2}
                          />
                        ) : item.sliderType === "vertical-ticker-social" ? (
                          <VerticalWorkTicker
                            items={serviceMedia}
                            projectName={item.title || client.projectName || "Service"}
                            columnsCount={3}
                          />
                        ) : item.sliderType === "horizontal-marquee" ? (
                          <HorizontalWorkMarquee
                            items={serviceMedia}
                            projectName={item.title || client.projectName || "Service"}
                          />
                        ) : serviceMedia.length === 1 &&
                        serviceMedia[0].mediaType === "image" ? (
                          <div className="overflow-hidden rounded-[16px] border border-black/[0.06] bg-white p-3 shadow-2xs">
                            <img
                              src={buildCdnUrl(serviceMedia[0].url)}
                              alt={
                                serviceMedia[0].caption ||
                                item.title ||
                                "Service proof"
                              }
                              className="w-full rounded-[12px] object-contain"
                            />
                          </div>
                        ) : (
                          renderMediaGrid(serviceMedia, `svc-${idx}`)
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <>
          {sections.length > 0 && (
            <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-10">
              <div className="border-t border-black/[0.08]">
                {sections.map((sec, idx) => (
                  <div
                    key={`${sec.heading}-${idx}`}
                    className="grid grid-cols-1 gap-6 border-b border-black/[0.08] py-8 md:grid-cols-[260px_1fr]"
                  >
                    <div>
                      <span className="text-[11px] font-medium text-[#9a9a9a]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {sec.heading && (
                        <h2 className="mt-1 text-[18px] font-semibold text-[#111111]">
                          {sec.heading}
                        </h2>
                      )}
                      {sec.subHeading && (
                        <p className="font-serif-italic mt-0.5 text-[14px] text-[#6f6f6f]">
                          {sec.subHeading}
                        </p>
                      )}
                    </div>
                    <p className="text-[14px] leading-[1.7] text-[#555555] md:text-[15px]">
                      {stripHtml(sec.paragraph)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Our Work (Social Media / Vertical Ticker) */}
      {socialItems.length > 0 && (
        <section className="relative z-10 w-full bg-[#fdf6ef] py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <div className="mb-10 text-center">
              <h2 className="text-[#111111]">
                {(() => {
                  const customHeading = client.social?.heading?.trim();
                  if (!customHeading) {
                    return (
                      <>
                        <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                          Ideas Into Action,
                        </span>
                        <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                          Impact Into Evidence.
                        </span>
                      </>
                    );
                  }
                  const words = customHeading.split(/\s+/);
                  if (words.length >= 2) {
                    const accent = words.pop();
                    return (
                      <>
                        <span className="text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                          {words.join(" ")}{" "}
                        </span>
                        <span className="font-serif-italic text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                          {accent}
                        </span>
                      </>
                    );
                  }
                  return (
                    <span className="text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                      {customHeading}
                    </span>
                  );
                })()}
              </h2>
              {client.social?.subHeading?.trim() && (
                <p className="mx-auto mt-3 max-w-[680px] text-[15px] leading-[24px] text-[#6f6f6f] md:text-[16px]">
                  {client.social.subHeading.trim()}
                </p>
              )}
            </div>
            <VerticalWorkTicker
              items={socialItems}
              projectName={client.projectName || "Case Study"}
            />
          </div>
        </section>
      )}

      {/* Client Testimonial */}
      {client.test && (
        <section className="relative mx-auto max-w-[1440px] px-6 pb-20 pt-16 md:px-10 md:pt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-[320px] max-w-[1000px] rounded-full bg-gradient-to-r from-[#f7e7d8]/50 via-transparent to-[#e8eef8]/50 blur-3xl"
          />

          <div className="relative mb-8 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                The Trust We&apos;ve Earned
              </span>
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Hear It From Our Client.
              </span>
            </h2>
          </div>

          <div className="relative mx-auto grid max-w-[960px] grid-cols-1 items-center gap-8 rounded-[20px] bg-[#fbf3ec] p-6 md:grid-cols-[0.85fr_1.15fr] md:p-10">
            {(() => {
              const ytId = client.test.youtubeUrl
                ? extractYouTubeId(client.test.youtubeUrl)
                : null;
              const customThumb = client.test.testimonialImage
                ? buildCdnUrl(client.test.testimonialImage)
                : "";
              const previewSrc =
                customThumb ||
                (ytId ? `https://i.ytimg.com/vi/${ytId}/hq720.jpg` : "");

              return (
                <div
                  className={`relative mx-auto aspect-[4/5] w-full max-w-[290px] overflow-hidden rounded-[18px] sm:max-w-[310px] ${
                    isTestimonialPlaying ? "bg-black" : "bg-[#efeafd]"
                  }`}
                >
                  {isTestimonialPlaying && client.test.youtubeUrl ? (
                    ytId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                        title={
                          client.test.testimonialName ||
                          `${client.projectName} testimonial video`
                        }
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="size-full border-0"
                      />
                    ) : (
                      <video
                        src={buildCdnUrl(client.test.youtubeUrl)}
                        poster={previewSrc || undefined}
                        controls
                        autoPlay
                        playsInline
                        className="size-full object-cover"
                      />
                    )
                  ) : (
                    <>
                      {previewSrc ? (
                        <img
                          src={previewSrc}
                          alt={
                            client.test.testimonialName || "Client testimonial"
                          }
                          onError={(e) => {
                            if (
                              !customThumb &&
                              ytId &&
                              !e.currentTarget.dataset.fallback
                            ) {
                              e.currentTarget.dataset.fallback = "1";
                              e.currentTarget.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
                            }
                          }}
                          className="size-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center bg-[#efeafd] text-[14px] text-[#888888]">
                          {client.projectName}
                        </div>
                      )}

                      {client.test.youtubeUrl && (
                        <button
                          type="button"
                          onClick={() => setIsTestimonialPlaying(true)}
                          aria-label="Play testimonial video"
                          className="group/play absolute inset-0 flex cursor-pointer items-center justify-center bg-black/15 transition hover:bg-black/25"
                        >
                          <span className="flex size-[52px] items-center justify-center rounded-full bg-white/95 text-[18px] text-[#111111] shadow-lg transition group-hover/play:scale-110">
                            ▶
                          </span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              );
            })()}

            {(() => {
              const fullQuote = stripHtml(client.test.testimonialDescription);
              const needsReadMore = fullQuote.length > 220;
              return (
                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <p className="line-clamp-5 text-[15.5px] font-normal leading-[27px] text-[#4b4e54] md:text-[16.5px] md:leading-[28px]">
                      {fullQuote}
                    </p>
                    {needsReadMore && (
                      <button
                        type="button"
                        onClick={() => setTestimonialModalOpen(true)}
                        className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#111111] underline decoration-black/35 underline-offset-4 transition-colors hover:decoration-[#111111]"
                      >
                        Read more
                      </button>
                    )}
                  </div>

                  <div>
                    {client.test.testimonialName && (
                      <p className="text-[14px] font-semibold text-[#111111]">
                        {client.test.testimonialName}
                      </p>
                    )}
                    {client.test.testimoniaDesignation && (
                      <p className="whitespace-pre-line text-[12px] text-[#6f6f6f]">
                        {stripHtml(client.test.testimoniaDesignation).replace(
                          /\b(CEO)\s+/i,
                          "$1\n"
                        )}
                      </p>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>

          {testimonialModalOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Client testimonial"
              onClick={() => setTestimonialModalOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[85vh] w-full max-w-[680px] overflow-y-auto rounded-[24px] bg-white p-7 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.3)] md:p-9"
              >
                <button
                  type="button"
                  onClick={() => setTestimonialModalOpen(false)}
                  aria-label="Close testimonial"
                  className="absolute right-5 top-5 flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#f6f6f8] text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  ✕
                </button>

                <p className="pr-8 text-[15.5px] font-normal leading-[27px] text-[#3a3d42] md:text-[16.5px] md:leading-[28px]">
                  {stripHtml(client.test.testimonialDescription)}
                </p>

                <div className="mt-6 flex items-center gap-4 border-t border-black/[0.08] pt-5">
                  {client.test.testimonialImage && (
                    <img
                      src={buildCdnUrl(client.test.testimonialImage)}
                      alt={client.test.testimonialName || "Client"}
                      className="size-12 shrink-0 rounded-full border border-black/[0.08] object-cover"
                    />
                  )}
                  <div>
                    {client.test.testimonialName && (
                      <p className="text-[15px] font-semibold text-[#111111]">
                        {client.test.testimonialName}
                      </p>
                    )}
                    {client.test.testimoniaDesignation && (
                      <p className="whitespace-pre-line text-[12.5px] text-[#6f6f6f]">
                        {stripHtml(client.test.testimoniaDesignation).replace(
                          /\b(CEO)\s+/i,
                          "$1\n"
                        )}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Team Members Who Worked On This Case Study */}
      {workedTeam.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-10">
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

          <TeamCardsSlider
            members={workedTeam.map((member) => ({
              id: member.id,
              slug: member.slug,
              name: member.name,
              designation: member.role,
              img: member.photo,
            }))}
          />
        </section>
      )}

      {/* Similar Case Studies */}
      {relatedClients.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-6 pb-20 md:px-10">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
                Similar
              </span>
              <span className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                Case Studies
              </span>
            </h2>
          </div>

          <div
            onPointerDown={(e) => {
              relatedDragStartXRef.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (relatedDragStartXRef.current === null || relatedPageCount <= 1) return;
              const diff = relatedDragStartXRef.current - e.clientX;
              relatedDragStartXRef.current = null;
              if (Math.abs(diff) < 45) return;
              if (diff > 0) {
                setRelatedPage((safeRelatedPage + 1) % relatedPageCount);
              } else {
                setRelatedPage((safeRelatedPage - 1 + relatedPageCount) % relatedPageCount);
              }
            }}
            onPointerCancel={() => {
              relatedDragStartXRef.current = null;
            }}
            onTouchStart={(e) => {
              relatedDragStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (relatedDragStartXRef.current === null || relatedPageCount <= 1) return;
              const endX = e.changedTouches[0]?.clientX ?? relatedDragStartXRef.current;
              const diff = relatedDragStartXRef.current - endX;
              relatedDragStartXRef.current = null;
              if (Math.abs(diff) < 45) return;
              if (diff > 0) {
                setRelatedPage((safeRelatedPage + 1) % relatedPageCount);
              } else {
                setRelatedPage((safeRelatedPage - 1 + relatedPageCount) % relatedPageCount);
              }
            }}
            className="grid cursor-grab grid-cols-1 gap-6 touch-pan-y select-none active:cursor-grabbing md:grid-cols-2"
          >
            {visibleRelated.map((rel, idx) => {
              const relLogo = buildCdnUrl(
                rel.projectLogoTransparent || rel.projectLogo
              );
              const relTag =
                getClientIndustries(rel)[0] ||
                rel.services?.[0]?.label?.trim() ||
                "Case Study";
              const relServices = (rel.services ?? []).filter(
                (s) => s.label?.trim()
              );
              const relKpis =
                rel.kpi?.kpi !== false ? (rel.kpi?.list ?? []).slice(0, 3) : [];
              const bgTint =
                RELATED_CARD_TINTS[
                (safeRelatedPage * 2 + idx) % RELATED_CARD_TINTS.length
                ];

              return (
                <div
                  key={rel.id}
                  style={{ backgroundColor: bgTint }}
                  className="flex flex-col justify-between rounded-[22px] p-7 md:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      {relLogo ? (
                        <img
                          src={relLogo}
                          alt={rel.projectName || "Similar client"}
                          className="h-[52px] w-auto max-w-[220px] object-contain object-left md:h-[58px]"
                        />
                      ) : (
                        <span className="text-[18px] font-bold text-[#111111]">
                          {rel.projectName}
                        </span>
                      )}

                      <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold tracking-[1px] text-[#4a4a4a] uppercase">
                        {relTag}
                      </span>
                    </div>

                    {relServices.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        {relServices.slice(0, 3).map((svc, sIdx) => (
                          <span
                            key={`${svc.value || svc.label}-${sIdx}`}
                            className="inline-flex items-center rounded-full border border-black/[0.06] bg-white/85 px-3 py-1 text-[12px] font-medium text-[#333333]"
                          >
                            {svc.label}
                          </span>
                        ))}
                        {relServices.length > 3 && (
                          <span className="inline-flex items-center rounded-full border border-dashed border-black/20 bg-white/60 px-3 py-1 text-[11.5px] font-semibold text-[#555555]">
                            +{relServices.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    {relKpis.length > 0 && (
                      <div className="mt-6 grid grid-cols-3 gap-4">
                        {relKpis.map((rk, kIdx) => (
                          <div key={`${rk.heading}-${kIdx}`}>
                            <div className="text-[24px] font-bold leading-none text-[#1e3a5f] md:text-[28px]">
                              {rk.number}
                            </div>
                            <div className="mt-1.5 text-[11px] text-[#555555]">
                              {rk.text || rk.heading}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-7">
                    <ActionPill href={`/case-studies/${rel.slug}`} className="h-[42px] px-[22px] text-[14px]">
                      View Case Study
                    </ActionPill>
                  </div>
                </div>
              );
            })}
          </div>

          {relatedPageCount > 1 && (
            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous similar case studies"
                onClick={() =>
                  setRelatedPage(
                    (safeRelatedPage - 1 + relatedPageCount) % relatedPageCount
                  )
                }
                className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M10 3.5L5.5 8L10 12.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: relatedPageCount }).map((_, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    aria-label={`Show similar case studies page ${pIdx + 1}`}
                    onClick={() => setRelatedPage(pIdx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${pIdx === safeRelatedPage
                      ? "w-6 bg-[#111111]"
                      : "w-2 bg-black/20 hover:bg-black/40"
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next similar case studies"
                onClick={() =>
                  setRelatedPage((safeRelatedPage + 1) % relatedPageCount)
                }
                className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M6 3.5L10.5 8L6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </section>
      )}

      {activeServiceVideo &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeServiceVideo.title}
            onClick={() => setActiveServiceVideo(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveServiceVideo(null)}
              aria-label="Close video"
              className="fixed right-5 top-5 z-[10000] flex size-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[18px] font-bold text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition hover:scale-105 hover:bg-[#111111] hover:text-white md:right-7 md:top-7"
            >
              ✕
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-[920px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-[#111111] shadow-[0_32px_90px_rgba(0,0,0,0.5)]"
            >
              {(() => {
                const ytId = extractYouTubeId(activeServiceVideo.url);
                return ytId ? (
                  <div className="aspect-[16/9] w-full bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                      title={activeServiceVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="size-full border-0"
                    />
                  </div>
                ) : (
                  <video
                    src={buildCdnUrl(activeServiceVideo.url)}
                    poster={
                      activeServiceVideo.thumbnail
                        ? buildCdnUrl(activeServiceVideo.thumbnail)
                        : undefined
                    }
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[80vh] w-full bg-black object-contain"
                  />
                );
              })()}
              {(activeServiceVideo.caption || activeServiceVideo.views) && (
                <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 bg-[#111111] px-5 py-3.5 text-white">
                  <p className="text-[13.5px] text-white/90">
                    {activeServiceVideo.caption || activeServiceVideo.title}
                  </p>
                  {activeServiceVideo.views && (
                    <span className="shrink-0 text-[12px] text-white/60">
                      {activeServiceVideo.views}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
