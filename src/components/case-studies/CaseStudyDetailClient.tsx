"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  useAllActiveTeamMember,
  useAllClientsWeb,
  useSingleClientBySlug,
} from "@/apollo/actions";
import { buildCdnUrl, stripHtml } from "@/lib/media";

function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  return match ? match[1] : null;
}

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
  const [collapsedServices, setCollapsedServices] = useState<Set<number>>(
    () => new Set()
  );
  const [playingVideos, setPlayingVideos] = useState<Set<number>>(
    () => new Set()
  );
  const [relatedPage, setRelatedPage] = useState(0);

  const toggleService = (idx: number) => {
    setCollapsedServices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const client = data?.getSingleClientsBySlug ?? null;

  const socialItems = useMemo(() => {
    if (!client?.social || client.social.social === false) return [];

    const slider = (client.social.sliderMedia ?? []).filter(
      (item) => item?.url?.trim()
    );
    if (slider.length > 0) {
      return slider.map((item) => ({
        mediaType:
          item.mediaType === "video" ? ("video" as const) : ("image" as const),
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
    if (employeeWork.length === 0) return [];
    const allMembers = teamData?.getAllActiveTeamMember ?? [];
    const byId = new Map(allMembers.map((m) => [m.id, m]));

    return employeeWork.map((emp, idx) => {
      const matched = emp.value ? byId.get(emp.value) : undefined;
      const rawLabel = emp.label?.trim() || "";
      const fallbackName = rawLabel.replace(/\s*\([^)]*\)\s*$/, "").trim();
      const roleMatch = rawLabel.match(/\(([^)]+)\)/);
      const fallbackRole = roleMatch ? roleMatch[1].trim() : "";

      return {
        id: matched?.id || emp.value || `${idx}`,
        name: matched?.memberName?.trim() || fallbackName || "Team Member",
        role: matched?.memberDesignation?.trim() || fallbackRole,
        photo: buildCdnUrl(matched?.memberAvatar || matched?.memberCover),
      };
    });
  }, [client, teamData]);

  const relatedClients = useMemo(() => {
    const all = allClientsData?.getAllClientsWeb ?? [];
    return all.filter((c) => c.slug && c.id !== client?.id && c.slug !== slug);
  }, [allClientsData, client?.id, slug]);

  if (loading && !client) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1520px] items-center justify-center px-6">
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

  const logoSrc = buildCdnUrl(
    client.projectLogoTransparent || client.projectLogo
  );
  const categoryBadge =
    client.services?.[0]?.label?.trim() ||
    client.projectIndustry?.[0]?.label?.trim() ||
    "Case Study";
  const industryLabel =
    client.projectIndustry
      ?.map((i) => i.label?.trim())
      .filter(Boolean)
      .join(", ") || "—";
  const servicesLabel =
    client.services
      ?.map((s) => s.label?.trim())
      .filter(Boolean)
      .join(", ") || "—";
  const description =
    stripHtml(client.projectDescription) ||
    stripHtml(client.landingDescription);

  const heroShowcaseImg = buildCdnUrl(
    client.social?.mobile ||
    client.website?.websiteImgLeft ||
    client.website?.websiteImgRight ||
    client.projectLogo
  );

  const kpis = client.kpi?.kpi !== false ? client.kpi?.list ?? [] : [];
  const sections =
    client.caseStudySections?.caseStudySections !== false
      ? client.caseStudySections?.list ?? []
      : [];
  const servicesImpactList =
    client.servicesImpact?.servicesImpact !== false
      ? client.servicesImpact?.list ?? []
      : [];

  const renderSocialWorkGrid = () => (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {socialItems.map((item, idx) => {
        const ytId =
          item.mediaType === "video" ? extractYouTubeId(item.url) : null;
        const isPlaying = playingVideos.has(idx);
        const thumbSrc = item.thumbnail
          ? buildCdnUrl(item.thumbnail)
          : ytId
            ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
            : "";

        return (
          <div
            key={`${item.url}-${idx}`}
            className="group/card relative aspect-[9/14] overflow-hidden rounded-[14px] border border-black/[0.06] bg-[#111111] shadow-xs"
          >
            {item.mediaType === "video" ? (
              ytId ? (
                isPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                    title={
                      item.caption || `${client.projectName} video ${idx + 1}`
                    }
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="size-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setPlayingVideos((prev) => {
                        const next = new Set(prev);
                        next.add(idx);
                        return next;
                      })
                    }
                    aria-label={`Play ${item.caption || "video"}`}
                    className="relative size-full cursor-pointer"
                  >
                    {thumbSrc && (
                      <img
                        src={thumbSrc}
                        alt={
                          item.caption ||
                          `${client.projectName} video ${idx + 1}`
                        }
                        className="size-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                      />
                    )}
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover/card:bg-black/30">
                      <span className="flex size-12 items-center justify-center rounded-full bg-white/95 text-[16px] text-[#111111] shadow-lg transition-transform group-hover/card:scale-110">
                        ▶
                      </span>
                    </span>
                  </button>
                )
              ) : (
                <video
                  src={buildCdnUrl(item.url)}
                  poster={thumbSrc || undefined}
                  controls
                  playsInline
                  className="size-full object-cover"
                />
              )
            ) : (
              <img
                src={buildCdnUrl(item.url)}
                alt={item.caption || `${client.projectName} work ${idx + 1}`}
                className="size-full object-cover transition-transform duration-300 group-hover/card:scale-105"
              />
            )}

            {(item.views || item.caption) && !isPlaying && (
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

  const relatedPageCount = Math.max(1, Math.ceil(relatedClients.length / 2));
  const safeRelatedPage = relatedPage < relatedPageCount ? relatedPage : 0;
  const visibleRelated = relatedClients.slice(
    safeRelatedPage * 2,
    safeRelatedPage * 2 + 2
  );

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-16 pt-12 md:pt-16">
        <div className="mx-auto grid max-w-[1520px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left */}
          <div className="flex flex-col items-start">
            <span className="rounded-full border border-black/10 bg-white px-3.5 py-1 text-[10px] font-semibold tracking-[1.2px] text-[#4a4a4a] uppercase">
              {categoryBadge}
            </span>

            <div className="mt-5">
              {logoSrc ? (
                <div className="inline-flex rounded-[12px] border border-black/[0.06] bg-white px-5 py-3 shadow-2xs">
                  <img
                    src={logoSrc}
                    alt={client.projectName || "Client"}
                    className="h-[36px] w-auto max-w-[200px] object-contain"
                  />
                </div>
              ) : (
                <h1 className="text-[36px] font-bold leading-[1.15] text-[#111111] md:text-[44px]">
                  {client.projectName}
                </h1>
              )}
            </div>

            {description && (
              <p className="mt-5 text-[14px] leading-[1.7] text-[#555555] md:text-[15px]">
                {description}
              </p>
            )}

            <div className="mt-7 w-full border-t border-black/[0.08]">
              <div className="grid grid-cols-[110px_1fr] items-center border-b border-black/[0.08] py-3 text-[13px]">
                <span className="text-[#888888]">Industry</span>
                <span className="font-medium text-[#111111]">
                  {industryLabel}
                </span>
              </div>
              <div className="grid grid-cols-[110px_1fr] items-center border-b border-black/[0.08] py-3 text-[13px]">
                <span className="text-[#888888]">Services</span>
                <span className="font-medium text-[#111111]">
                  {servicesLabel}
                </span>
              </div>
              {client.website?.websiteUrl && (
                <div className="grid grid-cols-[110px_1fr] items-center border-b border-black/[0.08] py-3 text-[13px]">
                  <span className="text-[#888888]">Website</span>
                  <a
                    href={client.website.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate font-medium text-[#111111] underline-offset-4 hover:underline"
                  >
                    {client.website.websiteUrl}
                  </a>
                </div>
              )}
            </div>

            <Link
              href="/#contact"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3 text-[13px] font-medium text-white shadow-sm transition hover:bg-black/85"
            >
              Book a Strategy Call
            </Link>
          </div>

          {/* Right visual */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute size-[340px] rounded-full bg-gradient-to-tr from-[#dff2ea]/70 via-[#eef5fb]/60 to-[#f7efe7]/70 blur-3xl"
            />
            {client.social?.mobile ? (
              <div className="relative z-10 w-[260px] overflow-hidden rounded-[40px] border-[8px] border-[#1a1a1a] bg-black shadow-2xl md:w-[280px]">
                <img
                  src={buildCdnUrl(client.social.mobile)}
                  alt={`${client.projectName} showcase`}
                  className="aspect-[9/19] w-full object-cover"
                />
              </div>
            ) : (
              <div
                className="relative z-10 flex aspect-[4/3] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-[24px] border border-black/[0.06] bg-white p-10 shadow-[0_18px_50px_rgba(0,0,0,0.06)]"
                style={{
                  backgroundColor: client.clientColorTheme || "#ffffff",
                }}
              >
                {heroShowcaseImg ? (
                  <img
                    src={heroShowcaseImg}
                    alt={`${client.projectName} showcase`}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <span className="text-[24px] font-bold text-[#111111]">
                    {client.projectName}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      {kpis.length > 0 && (
        <section className="mx-auto max-w-[1520px] px-6 pb-16">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {kpis.map((item, idx) => {
              const { main, suffix } = splitMetricValue(item.number);
              return (
                <div
                  key={`${item.heading}-${idx}`}
                  className="flex flex-col rounded-[18px] border border-black/[0.06] bg-white px-7 py-6 shadow-[0_8px_28px_rgba(0,0,0,0.04)]"
                >
                  {item.heading && (
                    <span className="text-[10px] font-medium tracking-[1.2px] text-[#888888] uppercase">
                      {item.heading}
                    </span>
                  )}
                  <div className="mt-2 text-[36px] font-bold leading-none text-[#111111] md:text-[42px]">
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

      {/* Our Services & Measurable Impact (with embedded Case Study Sections + Ideas Into Action) */}
      {servicesImpactList.length > 0 ? (
        <section className="mx-auto max-w-[1520px] px-6 pb-20">
          <div className="mb-10 text-center">
            <h2 className="text-[30px] font-bold leading-[1.2] text-[#111111] md:text-[38px]">
              {client.servicesImpact?.heading ? (
                client.servicesImpact.heading
              ) : (
                <>
                  Our Services &amp; Measurable{" "}
                  <span className="font-serif-italic font-normal">Impact</span>
                </>
              )}
            </h2>
            {client.servicesImpact?.description && (
              <p className="mx-auto mt-3 max-w-[660px] text-[14px] leading-[1.6] text-[#6f6f6f]">
                {client.servicesImpact.description}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-5">
            {servicesImpactList.map((item, idx) => {
              const isOpen = !collapsedServices.has(idx);
              const imgSrc = buildCdnUrl(item.image);
              return (
                <div
                  key={`${item.title}-${idx}`}
                  className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-white p-5 transition-shadow hover:shadow-sm md:p-7"
                >
                  <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[240px_1fr]">
                    {imgSrc && (
                      <div className="h-[150px] w-full overflow-hidden rounded-[12px] bg-[#f7efe7]">
                        <img
                          src={imgSrc}
                          alt={item.title || "Service"}
                          className="size-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex flex-col">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleService(idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <h3 className="text-[19px] font-semibold text-[#111111]">
                          {item.title}
                        </h3>
                        <span className="text-[12px] text-[#6f6f6f]">
                          {isOpen ? "▲" : "▼"}
                        </span>
                      </button>

                      {item.description && (
                        <p
                          className={`mt-2 text-[13px] leading-[1.6] text-[#6f6f6f] ${isOpen ? "" : "line-clamp-1"
                            }`}
                        >
                          {stripHtml(item.description)}
                        </p>
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-6">
                      {/* Narrative Sections inside primary service card */}
                      {idx === 0 && sections.length > 0 && (
                        <div className="border-t border-black/[0.08]">
                          {sections.map((sec, sIdx) => (
                            <div
                              key={`${sec.heading}-${sIdx}`}
                              className="grid grid-cols-1 gap-5 border-b border-black/[0.08] py-6 md:grid-cols-[240px_1fr]"
                            >
                              <div>
                                <span className="text-[11px] font-medium text-[#9a9a9a]">
                                  {String(sIdx + 1).padStart(2, "0")}
                                </span>
                                {sec.heading && (
                                  <h4 className="mt-1 text-[17px] font-semibold text-[#111111]">
                                    {sec.heading}
                                  </h4>
                                )}
                                {sec.subHeading && (
                                  <p className="font-serif-italic mt-0.5 text-[13px] text-[#6f6f6f]">
                                    {sec.subHeading}
                                  </p>
                                )}
                              </div>
                              <p className="text-[13px] leading-[1.7] text-[#555555] md:text-[14px]">
                                {stripHtml(sec.paragraph)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Service Metrics */}
                      {item.metrics && item.metrics.length > 0 && (
                        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                          {item.metrics.map((metric, mIdx) => {
                            const { main, suffix } = splitMetricValue(
                              metric.value
                            );
                            return (
                              <div
                                key={`${metric.label}-${mIdx}`}
                                className="rounded-[14px] border border-black/[0.06] bg-white px-5 py-4"
                              >
                                <div className="text-[28px] font-bold leading-none text-[#1e3a5f]">
                                  {main}
                                  {suffix && (
                                    <span className="font-serif-italic font-normal">
                                      {suffix}
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1.5 text-[11px] text-[#777777]">
                                  {metric.label}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Ideas Into Action, Impact Into Evidence (Social Work Grid) */}
                      {idx === 0 && socialItems.length > 0 && (
                        <div className="mt-8">
                          <h4 className="mb-5 text-center text-[18px] font-semibold text-[#111111]">
                            {client.social?.heading?.trim() || (
                              <>
                                Ideas Into Action,{" "}
                                <span className="font-serif-italic font-normal">
                                  Impact Into Evidence.
                                </span>
                              </>
                            )}
                          </h4>
                          {renderSocialWorkGrid()}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <>
          {sections.length > 0 && (
            <section className="mx-auto max-w-[1520px] px-6 pb-20">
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

          {socialItems.length > 0 && (
            <section className="mx-auto max-w-[1520px] px-6 pb-20">
              <div className="mb-8 text-center">
                <h2 className="text-[30px] font-bold text-[#111111] md:text-[36px]">
                  {client.social?.heading?.trim() || (
                    <>
                      Ideas Into Action,{" "}
                      <span className="font-serif-italic font-normal">
                        Impact Into Evidence.
                      </span>
                    </>
                  )}
                </h2>
              </div>
              {renderSocialWorkGrid()}
            </section>
          )}
        </>
      )}

      {/* Client Testimonial */}
      {client.test && (
        <section className="relative mx-auto max-w-[1520px] px-6 pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-[320px] max-w-[1000px] rounded-full bg-gradient-to-r from-[#f7e7d8]/50 via-transparent to-[#e8eef8]/50 blur-3xl"
          />

          <div className="relative mb-8 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[30px] font-bold leading-[1.15] md:text-[36px]">
                The Trust We&apos;ve Earned
              </span>
              <span className="font-serif-italic mt-1 block text-[30px] font-normal leading-[1.15] md:text-[36px]">
                Hear It From Our Client.
              </span>
            </h2>
          </div>

          <div className="relative mx-auto grid max-w-[960px] grid-cols-1 items-center gap-8 rounded-[24px] bg-[#faf2ea] p-6 md:grid-cols-[0.9fr_1.1fr] md:p-10">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-white">
              {client.test.testimonialImage ? (
                <img
                  src={buildCdnUrl(client.test.testimonialImage)}
                  alt={client.test.testimonialName || "Client testimonial"}
                  className="size-full object-cover object-top"
                />
              ) : (
                <div className="flex size-full items-center justify-center text-[14px] text-[#888888]">
                  {client.projectName}
                </div>
              )}

              {client.test.youtubeUrl && (
                <a
                  href={client.test.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Watch testimonial video"
                  className="absolute right-3 top-3 flex size-[36px] items-center justify-center rounded-full bg-white text-[#111111] shadow-md transition hover:scale-105"
                >
                  ▶
                </a>
              )}
            </div>

            <div className="flex flex-col justify-between gap-6">
              <p className="font-serif-italic text-[20px] leading-[1.45] text-[#111111] md:text-[24px]">
                {stripHtml(client.test.testimonialDescription)}
              </p>

              <div>
                {client.test.testimonialName && (
                  <p className="text-[14px] font-semibold text-[#111111]">
                    {client.test.testimonialName}
                  </p>
                )}
                {client.test.testimoniaDesignation && (
                  <p className="text-[12px] text-[#6f6f6f]">
                    {stripHtml(client.test.testimoniaDesignation)}
                  </p>
                )}
                <p className="text-[12px] text-[#6f6f6f]">
                  {client.projectName}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Team Members Who Worked On This Case Study */}
      {workedTeam.length > 0 && (
        <section className="mx-auto max-w-[1520px] px-6 pb-20">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[30px] font-bold leading-[1.15] md:text-[36px]">
                The People Behind,
              </span>
              <span className="font-serif-italic mt-1 block text-[30px] font-normal leading-[1.15] md:text-[36px]">
                Every Winning Campaign.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {workedTeam.map((member) => (
              <div key={member.id} className="flex flex-col">
                <div className="aspect-[4/4.6] w-full overflow-hidden rounded-[16px] bg-[#f2f2f2]">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="size-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center text-[22px] font-semibold text-[#6f6f6f]">
                      {member.name.charAt(0)}
                    </div>
                  )}
                </div>
                <h3 className="mt-2.5 text-[13px] font-semibold text-[#111111]">
                  {member.name}
                </h3>
                {member.role && (
                  <p className="mt-0.5 text-[11px] text-[#777777]">
                    {member.role}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Case Studies */}
      {relatedClients.length > 0 && (
        <section className="mx-auto max-w-[1520px] px-6 pb-20">
          <div className="mb-10 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[30px] font-bold leading-[1.15] md:text-[36px]">
                Related
              </span>
              <span className="font-serif-italic block text-[30px] font-normal leading-[1.15] md:text-[36px]">
                Case Studies
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleRelated.map((rel, idx) => {
              const relLogo = buildCdnUrl(
                rel.projectLogoTransparent || rel.projectLogo
              );
              const relTag =
                rel.services?.[0]?.label?.trim() ||
                rel.projectIndustry?.[0]?.label?.trim() ||
                "Case Study";
              const relDesc = stripHtml(rel.landingDescription);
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
                          alt={rel.projectName || "Related client"}
                          className="h-[34px] w-auto max-w-[160px] object-contain"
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

                    {relDesc && (
                      <p className="mt-4 line-clamp-3 text-[13px] leading-[1.6] text-[#555555]">
                        {relDesc}
                      </p>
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
                    <Link
                      href={`/case-studies/${rel.slug}`}
                      className="inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-[12px] font-medium text-white transition hover:bg-black/85"
                    >
                      View Project
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {relatedPageCount > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {Array.from({ length: relatedPageCount }).map((_, pIdx) => (
                <button
                  key={pIdx}
                  type="button"
                  aria-label={`Show related case studies page ${pIdx + 1}`}
                  onClick={() => setRelatedPage(pIdx)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${pIdx === safeRelatedPage
                      ? "w-6 bg-[#111111]"
                      : "w-2 bg-black/20 hover:bg-black/40"
                    }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Bottom CTA */}
      <section className="mx-auto max-w-[900px] px-6 pb-20 pt-4 text-center">
        <h2 className="text-[#111111]">
          <span className="block text-[30px] font-bold leading-[1.15] md:text-[38px]">
            Ready to Make Your Next Move?
          </span>
          <span className="font-serif-italic mt-1 block text-[30px] font-normal leading-[1.15] md:text-[38px]">
            Let&apos;s make it meaningful.
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-[560px] text-[14px] leading-[1.6] text-[#6f6f6f]">
          Have an ambitious idea, a business challenge, or a vision for
          what&apos;s next? Let&apos;s bring the right strategy, creativity,
          technology, and AI together to turn it into reality.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/#contact"
            className="rounded-full bg-[#111111] px-6 py-3 text-[13px] font-medium text-white shadow-sm transition hover:bg-black/85"
          >
            Book a Strategy Call
          </Link>
          <span className="font-serif-italic text-[14px] text-[#6f6f6f]">
            30 minutes. No pressure. Just possibilities.
          </span>
        </div>
      </section>
    </div>
  );
}
