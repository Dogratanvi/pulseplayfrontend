"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useAllClientsWeb } from "@/apollo/actions";
import type { CaseStudyClient } from "@/apollo/queries";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { getClientIndustries } from "@/lib/caseStudies";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import { Reveal } from "./Reveal";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";

interface CaseStudyMetric {
  eyebrow?: string;
  value: string;
  label: string;
  subLabel?: string;
}

interface CaseStudyCard {
  id: string;
  tag: string;
  brand: string;
  logo: string;
  logoBgColor: string;
  isDarkLogoBg: boolean;
  description: string;
  bgColor: string;
  sideBgColor: string;
  accentColor: string;
  href: string;
  metrics: CaseStudyMetric[];
}

// Static pastel card background & accent themes (always used for cards)
const STATIC_CARD_THEMES = [
  {
    bgColor: "#ebe6f7",
    sideBgColor: "#ebe6f7",
    accentColor: "#3f3568",
  },
  {
    bgColor: "#d8eaf7",
    sideBgColor: "#d8eaf7",
    accentColor: "#184898",
  },
  {
    bgColor: "#efe5d5",
    sideBgColor: "#efe5d5",
    accentColor: "#614e3a",
  },
  {
    bgColor: "#d6efe2",
    sideBgColor: "#d6efe2",
    accentColor: "#365e48",
  },
  {
    bgColor: "#f5e3e0",
    sideBgColor: "#f5e3e0",
    accentColor: "#7a3b34",
  },
] as const;

// Static fallback KPI sets used whenever a case study has no KPI metrics configured in backend
const STATIC_KPI_SETS: CaseStudyMetric[][] = [
  [
    { value: "4.2x", label: "engagement uplift" },
    { value: "45%", label: "faster checkout flow" },
    { value: "98%", label: "uptime across regions" },
  ],
  [
    { value: "7+", label: "integrated digital solutions" },
    { value: "5+", label: "digitised workflows" },
    { value: "99%", label: "website availability" },
  ],
  [
    { value: "20K", label: "audience reached" },
    { value: "120%", label: "growth in website visits" },
    { value: "80K", label: "total interactions" },
  ],
  [
    { value: "12K+", label: "qualified leads generated" },
    { value: "3.5x", label: "return on ad spend" },
    { value: "65%", label: "organic traffic growth" },
  ],
  [
    { value: "3x", label: "enterprise inquiries" },
    { value: "60%", label: "faster content delivery" },
    { value: "100%", label: "brand consistency" },
  ],
];

/** Parse hex or rgb() color and compute WCAG relative luminance (0 = black, 1 = white). */
function getColorLuminance(raw?: string | null): number | null {
  const str = raw?.trim();
  if (!str) return null;

  let r = 0;
  let g = 0;
  let b = 0;

  const hexMatch = str.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    const hex = hexMatch[1];
    if (hex.length === 3) {
      r = Number.parseInt(hex[0] + hex[0], 16);
      g = Number.parseInt(hex[1] + hex[1], 16);
      b = Number.parseInt(hex[2] + hex[2], 16);
    } else {
      r = Number.parseInt(hex.slice(0, 2), 16);
      g = Number.parseInt(hex.slice(2, 4), 16);
      b = Number.parseInt(hex.slice(4, 6), 16);
    }
  } else {
    const rgbMatch = str.match(
      /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i
    );
    if (!rgbMatch) return null;
    r = Number(rgbMatch[1]);
    g = Number(rgbMatch[2]);
    b = Number(rgbMatch[3]);
  }

  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/** Default to a clean white plaque; pure-white logos are handled separately via pixel detection. */
function resolveLogoPlaqueBg(_clientColorTheme?: string | null): {
  logoBgColor: string;
  isDarkLogoBg: boolean;
} {
  return {
    logoBgColor: "#ffffff",
    isDarkLogoBg: false,
  };
}

function getStaticFallbackMetrics(
  client: Pick<CaseStudyClient, "slug" | "projectName">,
  index: number
): CaseStudyMetric[] {
  const key = `${client.slug ?? ""} ${client.projectName ?? ""}`.toLowerCase();
  if (key.includes("rezolve")) return STATIC_KPI_SETS[0];
  if (key.includes("india mobile congress") || /\bimc\b/.test(key)) {
    return STATIC_KPI_SETS[1];
  }
  if (key.includes("suvetah")) return STATIC_KPI_SETS[2];
  if (key.includes("vtiger")) return STATIC_KPI_SETS[3];
  if (key.includes("meta materials") || key.includes("mmcm")) {
    return STATIC_KPI_SETS[4];
  }
  return STATIC_KPI_SETS[index % STATIC_KPI_SETS.length];
}

const FALLBACK_CASE_STUDIES: CaseStudyCard[] = [
  {
    id: "rezolve",
    tag: "AI & Commerce",
    brand: "Rezolve AI",
    logo: "/images/home/41195.png",
    logoBgColor: "#ffffff",
    isDarkLogoBg: false,
    description:
      "Rezolve AI empowers global retail brands with conversational commerce and real-time AI engagement across web and mobile touchpoints.",
    ...STATIC_CARD_THEMES[0],
    href: "/case-studies",
    metrics: STATIC_KPI_SETS[0],
  },
  {
    id: "imc",
    tag: "Website",
    brand: "India Mobile Congress",
    logo: "/images/home/94509.png",
    logoBgColor: "#ffffff",
    isDarkLogoBg: false,
    description:
      "India Mobile Congress (IMC) is the largest telecom, media and technology forum in South Asia, jointly organised by the Department of Telecommunications (DoT)",
    ...STATIC_CARD_THEMES[1],
    href: "/case-studies",
    metrics: STATIC_KPI_SETS[1],
  },
  {
    id: "suvetah",
    tag: "Digital Marketing",
    brand: "Suvetah",
    logo: "/images/home/c1fa9.png",
    logoBgColor: "#ffffff",
    isDarkLogoBg: false,
    description:
      "Suvetah is a sustainable textile and fabric brand dedicated to eco-friendly fashion and responsible production.",
    ...STATIC_CARD_THEMES[2],
    href: "/case-studies",
    metrics: STATIC_KPI_SETS[2],
  },
  {
    id: "vtiger",
    tag: "Website",
    brand: "Vtiger CRM",
    logo: "/images/home/df590.png",
    logoBgColor: "#ffffff",
    isDarkLogoBg: false,
    description:
      "Vtiger started in 2004 with offices in San Francisco, California and Bangalore, India. At that time Vtiger rallied a community together to democratize CRM software through open source CRM.",
    ...STATIC_CARD_THEMES[3],
    href: "/case-studies",
    metrics: STATIC_KPI_SETS[3],
  },
  {
    id: "mmcm",
    tag: "Brand & Strategy",
    brand: "Meta Materials Circular Markets",
    logo: "/images/home/c472f.png",
    logoBgColor: "#ffffff",
    isDarkLogoBg: false,
    description:
      "MMCM builds circular supply-chain infrastructure and digital transparency tools for sustainable industrial materials.",
    ...STATIC_CARD_THEMES[4],
    href: "/case-studies",
    metrics: STATIC_KPI_SETS[4],
  },
];

function resolveClientMetrics(
  client: CaseStudyClient,
  index: number
): CaseStudyMetric[] {
  const rawList = client.kpi?.kpi !== false ? (client.kpi?.list ?? []) : [];
  const dynamicMetrics: CaseStudyMetric[] = rawList
    .filter((item) => Boolean(item?.number?.trim()))
    .slice(0, 3)
    .map((item) => {
      const heading = item.heading?.trim() || "";
      const caption1 = item.text?.trim() || "";
      const caption2 = item.subText?.trim() || "";

      return {
        eyebrow: caption1 && heading ? heading : "",
        value: item.number!.trim(),
        label: caption1 || heading || caption2 || "Measurable impact",
        subLabel: caption1 && caption2 ? caption2 : "",
      };
    });

  if (dynamicMetrics.length > 0) {
    return dynamicMetrics;
  }

  return getStaticFallbackMetrics(client, index);
}

function getWrappedOffset(index: number, activeIndex: number, length: number) {
  if (length <= 1) return 0;
  let offset = index - activeIndex;
  const half = Math.floor(length / 2);
  if (offset > half) offset -= length;
  if (offset < -half) offset += length;
  return offset;
}

export function CaseStudiesSection() {
  const { data } = useAllClientsWeb();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});
  const [detectedWhiteLogos, setDetectedWhiteLogos] = useState<
    Record<string, boolean>
  >({});

  const stageRef = useRef<HTMLDivElement>(null);
  const lastPageScrollTsRef = useRef<number>(0);
  const pointerMovedInsideRef = useRef<boolean>(false);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    moved: boolean;
  }>({ active: false, startX: 0, moved: false });

  const caseStudies = useMemo<CaseStudyCard[]>(() => {
    const apiClients = (data?.getAllClientsWeb ?? []).filter(
      (c) =>
        c.status !== false &&
        Boolean(c.slug?.trim()) &&
        c.kpi?.showOnHome === true
    );

    if (apiClients.length === 0) {
      return FALLBACK_CASE_STUDIES;
    }

    return apiClients.map((client, idx) => {
      const theme = STATIC_CARD_THEMES[idx % STATIC_CARD_THEMES.length];
      const brand = client.projectName?.trim() || "Case Study";
      const tag =
        client.services?.[0]?.label?.trim() ||
        getClientIndustries(client)[0] ||
        "Case Study";

      // Prefer primary full-color / transparent brand logo over faint B&W marquee silhouette
      const logo = buildCdnUrl(
        client.projectLogoTransparent ||
        client.projectLogo ||
        client.blackAndWhiteLogo?.logo
      );

      const { logoBgColor, isDarkLogoBg } = resolveLogoPlaqueBg(
        client.clientColorTheme
      );

      const description =
        stripHtml(client.projectDescription) ||
        stripHtml(client.landingDescription) ||
        `Explore how PulsePlay Digital partnered with ${brand} to build scalable digital experiences and drive measurable business impact.`;

      return {
        id: client.id,
        tag,
        brand,
        logo,
        logoBgColor,
        isDarkLogoBg,
        description,
        bgColor: theme.bgColor,
        sideBgColor: theme.sideBgColor,
        accentColor: theme.accentColor,
        href: `/case-studies/${client.slug!.trim()}`,
        metrics: resolveClientMetrics(client, idx),
      };
    });
  }, [data]);

  const totalCount = caseStudies.length;
  const safeActiveIndex = totalCount > 0 ? activeIndex % totalCount : 0;

  const stepNext = useCallback(() => {
    if (totalCount <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalCount);
  }, [totalCount]);

  const stepPrev = useCallback(() => {
    if (totalCount <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalCount) % totalCount);
  }, [totalCount]);

  // Offscreen pixel luminance check for mounted slides without a dark clientColorTheme:
  // if a transparent PNG happens to be pure white pixels, automatically give it a dark contrast plaque
  useEffect(() => {
    if (typeof window === "undefined" || totalCount === 0) return;

    const nearby = caseStudies.filter((_, idx) => {
      const offset = getWrappedOffset(idx, safeActiveIndex, totalCount);
      return Math.abs(offset) <= 2;
    });

    nearby.forEach((cs) => {
      if (
        !cs.logo ||
        cs.isDarkLogoBg ||
        detectedWhiteLogos[cs.id] !== undefined
      ) {
        return;
      }

      // Skip cross-origin canvas probing to avoid CORS console errors when CDN lacks Access-Control-Allow-Origin
      let isSameOrigin = false;
      try {
        isSameOrigin =
          new URL(cs.logo, window.location.origin).origin ===
          window.location.origin;
      } catch {
        isSameOrigin = false;
      }
      if (!isSameOrigin) {
        setDetectedWhiteLogos((prev) =>
          prev[cs.id] === false ? prev : { ...prev, [cs.id]: false }
        );
        return;
      }

      const probe = new Image();
      probe.crossOrigin = "anonymous";
      probe.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = 36;
          canvas.height = 36;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          ctx.drawImage(probe, 0, 0, 36, 36);
          const { data: px } = ctx.getImageData(0, 0, 36, 36);
          let visibleCount = 0;
          let brightSum = 0;
          let transparentCount = 0;

          for (let i = 0; i < px.length; i += 4) {
            const a = px[i + 3];
            if (a < 35) {
              transparentCount++;
              continue;
            }
            visibleCount++;
            brightSum += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
          }

          const isMostlyWhiteOnTransparent =
            visibleCount > 12 &&
            transparentCount > 40 &&
            brightSum / visibleCount > 228;

          setDetectedWhiteLogos((prev) =>
            prev[cs.id] === isMostlyWhiteOnTransparent
              ? prev
              : { ...prev, [cs.id]: isMostlyWhiteOnTransparent }
          );
        } catch {
          // Ignore cross-origin canvas read restrictions silently
        }
      };
      probe.src = cs.logo;
    });
  }, [caseStudies, safeActiveIndex, totalCount, detectedWhiteLogos]);

  // Track window page-scroll activity so passing cursor during fast page scroll doesn't hijack page scroll
  useEffect(() => {
    const onWinScroll = () => {
      lastPageScrollTsRef.current = Date.now();
      pointerMovedInsideRef.current = false;
    };
    window.addEventListener("scroll", onWinScroll, { passive: true });
    return () => window.removeEventListener("scroll", onWinScroll);
  }, []);

  // Desktop Mouse Wheel & Trackpad Horizontal/Vertical Scroll on the Slider Stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || totalCount <= 1) return;

    let accum = 0;
    let lockUntil = 0;
    let lastEventTs = 0;

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const isHorizontal = absX > absY && absX > 2;

      // If vertical wheel fires while the user is actively scrolling the whole page from outside, let page scroll continue
      const pageJustScrolled =
        Date.now() - lastPageScrollTsRef.current < 180 &&
        !pointerMovedInsideRef.current;
      if (!isHorizontal && pageJustScrolled) {
        return;
      }

      const primaryDelta = isHorizontal ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 2) return;

      // Prevent vertical page jump while scrolling through slides over the slider stage
      e.preventDefault();

      const now = Date.now();
      if (now - lastEventTs > 180) {
        accum = 0;
      }
      lastEventTs = now;

      if (now < lockUntil) return;

      accum += primaryDelta;
      if (Math.abs(accum) >= 28) {
        if (accum > 0) {
          stepNext();
        } else {
          stepPrev();
        }
        accum = 0;
        lockUntil = now + 340;
      }
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [totalCount, stepNext, stepPrev]);

  // Auto-advance when idle
  useEffect(() => {
    if (isHovered || totalCount <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCount);
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered, totalCount]);

  // Keep indicator dots neat & centered even if API returns dozens of case studies
  const visibleDotIndices = useMemo(() => {
    const MAX_DOTS = 11;
    if (totalCount <= MAX_DOTS) {
      return Array.from({ length: totalCount }, (_, i) => i);
    }
    const half = Math.floor(MAX_DOTS / 2);
    return Array.from({ length: MAX_DOTS }, (_, i) => {
      const offset = i - half;
      return (safeActiveIndex + offset + totalCount) % totalCount;
    });
  }, [totalCount, safeActiveIndex]);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative w-full overflow-hidden bg-white py-[80px] xl:py-[110px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[20px] px-6 md:px-10">
        <Reveal
          variant="up"
          className="flex max-w-[880px] flex-col items-center gap-[12px] text-center"
        >
          <h2 id="case-studies-heading" className="text-[#111111]">
            <AnimatedSplitText
              text="Turning Vision Into Value,"
              className="block text-[34px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[46px]"
            />
            <InteractiveItalicText
              delay={0.2}
              className="font-serif-italic mt-0.5 block text-[36px] font-normal leading-[1.15] md:whitespace-nowrap md:text-[44px] xl:text-[46px]"
            >
              Results That Matter. Impact That Lasts.
            </InteractiveItalicText>
          </h2>
          <p className="max-w-[520px] text-[14px] font-normal leading-[23px] text-[#6f6f6f] md:text-[15px] md:leading-[24px]">
            Every partnership starts with a challenge and creates an
            opportunity. Explore the stories, strategies, and outcomes behind
            the brands we&apos;ve helped move forward.
          </p>
        </Reveal>
      </div>

      {/* Centered coverflow carousel (supports mouse wheel, click-drag, touch swipe & click) */}
      <Reveal variant="card" delay={120} className="relative mt-[36px] w-full">
        <div
          ref={stageRef}
          onMouseEnter={() => {
            setIsHovered(true);
            pointerMovedInsideRef.current = true;
          }}
          onMouseMove={(e) => {
            pointerMovedInsideRef.current = true;
            if (!dragStateRef.current.active) return;
            const diff = dragStateRef.current.startX - e.clientX;
            if (Math.abs(diff) > 10) {
              dragStateRef.current.moved = true;
            }
          }}
          onMouseDown={(e) => {
            if (e.button !== 0) return;
            dragStateRef.current = {
              active: true,
              startX: e.clientX,
              moved: false,
            };
          }}
          onMouseUp={(e) => {
            if (!dragStateRef.current.active) return;
            const diff = dragStateRef.current.startX - e.clientX;
            dragStateRef.current.active = false;
            if (Math.abs(diff) >= 40) {
              if (diff > 0) stepNext();
              else stepPrev();
            }
          }}
          onMouseLeave={() => {
            setIsHovered(false);
            pointerMovedInsideRef.current = false;
            dragStateRef.current.active = false;
          }}
          onTouchStart={(e) => {
            setIsHovered(true);
            (e.currentTarget as HTMLDivElement).dataset.touchX = String(
              e.touches[0]?.clientX ?? ""
            );
          }}
          onTouchEnd={(e) => {
            setIsHovered(false);
            if (totalCount <= 1) return;
            const startX = Number(
              (e.currentTarget as HTMLDivElement).dataset.touchX
            );
            const endX = e.changedTouches[0]?.clientX;
            if (!Number.isFinite(startX) || typeof endX !== "number") return;
            const diff = startX - endX;
            if (Math.abs(diff) < 35) return;
            if (diff > 0) stepNext();
            else stepPrev();
          }}
          className="relative flex w-full select-none items-center justify-center overflow-hidden px-4 py-2 md:min-h-[410px] md:cursor-grab md:px-0 md:py-0 md:active:cursor-grabbing"
        >
          {caseStudies.map((cs, idx) => {
            const offset = getWrappedOffset(idx, safeActiveIndex, totalCount);

            if (Math.abs(offset) > 2) {
              return null;
            }

            const isCenter = offset === 0;
            const showLogo = Boolean(cs.logo) && !brokenLogos[cs.id];
            const useDarkPlaque =
              cs.isDarkLogoBg || Boolean(detectedWhiteLogos[cs.id]);
            const effectiveLogoBg = useDarkPlaque
              ? cs.isDarkLogoBg
                ? cs.logoBgColor
                : "#18181b"
              : "#ffffff";

            let positionStyle = "";
            if (offset === 0) {
              positionStyle =
                "z-30 translate-x-0 scale-100 opacity-100 shadow-none";
            } else if (offset === -1) {
              positionStyle =
                "z-20 -translate-x-[84%] scale-[0.9] opacity-65 hover:opacity-85 cursor-pointer lg:-translate-x-[88%]";
            } else if (offset === 1) {
              positionStyle =
                "z-20 translate-x-[84%] scale-[0.9] opacity-65 hover:opacity-85 cursor-pointer lg:translate-x-[88%]";
            } else if (offset < -1) {
              positionStyle =
                "z-10 -translate-x-[160%] scale-[0.78] opacity-0 pointer-events-none";
            } else {
              positionStyle =
                "z-10 translate-x-[160%] scale-[0.78] opacity-0 pointer-events-none";
            }

            if (isCenter) {
              return (
                <article
                  key={cs.id}
                  style={{
                    backgroundColor: cs.bgColor,
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(120,96,68,0.035) 0px, rgba(120,96,68,0.035) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(120,96,68,0.035) 0px, rgba(120,96,68,0.035) 1px, transparent 1px, transparent 4px)",
                  }}
                  className={`relative grid w-full grid-cols-1 gap-5 overflow-hidden rounded-[20px] border border-black/[0.06] p-5 transition-all duration-500 ease-out sm:grid-cols-[1.08fr_0.92fr] sm:gap-6 sm:p-8 md:absolute md:min-h-[356px] md:w-[66vw] lg:w-[46vw] ${positionStyle}`}
                >
                  {/* Subtle organic wave lines overlay */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 660 360"
                    fill="none"
                    className="pointer-events-none absolute inset-0 size-full opacity-45"
                  >
                    <path
                      d="M-40 280 C 120 220, 260 340, 420 260 C 540 200, 620 240, 700 180"
                      stroke="rgba(130, 102, 70, 0.16)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M-40 120 C 140 60, 290 190, 480 90 C 580 40, 650 80, 720 40"
                      stroke="rgba(255, 255, 255, 0.45)"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Left column: Tag pill, High-Contrast Logo Plaque, Description, CTA */}
                  <div className="relative z-10 flex flex-col justify-between gap-5">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-medium text-[#2b2b2b] shadow-[0_2px_6px_rgba(0,0,0,0.04)]">
                        {cs.tag}
                      </span>

                      <div className="mt-3.5">
                        {showLogo ? (
                          <div
                            style={{ backgroundColor: effectiveLogoBg }}
                            className={`inline-flex min-h-[56px] max-w-[240px] items-center justify-center rounded-[14px] px-4 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:min-h-[62px] ${useDarkPlaque
                              ? "border border-white/15"
                              : "border border-black/[0.06]"
                              }`}
                          >
                            <img
                              src={cs.logo}
                              alt={cs.brand}
                              draggable={false}
                              onError={() =>
                                setBrokenLogos((prev) => ({
                                  ...prev,
                                  [cs.id]: true,
                                }))
                              }
                              className="max-h-[40px] w-auto max-w-[200px] object-contain sm:max-h-[46px]"
                            />
                          </div>
                        ) : (
                          <h3 className="text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#111111] sm:text-[24px]">
                            {cs.brand}
                          </h3>
                        )}
                      </div>

                      <p className="mt-4 line-clamp-4 text-[14px] font-normal leading-[22px] text-[#3a3630] sm:text-[15px] sm:leading-[24px]">
                        {cs.description}
                      </p>
                    </div>

                    <div className="pt-1">
                      <Link
                        href={cs.href}
                        onClick={(e) => {
                          if (dragStateRef.current.moved) {
                            e.preventDefault();
                          }
                        }}
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-[12.5px] font-medium text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#333333] active:scale-[0.97]"
                      >
                        <span>View Case Study</span>
                        <FaArrowRight className="size-3" />
                      </Link>
                    </div>
                  </div>

                  {/* Right column: Bordered vertical KPI metrics box */}
                  <div className="relative z-10 grid grid-cols-3 gap-3 rounded-[12px] border border-black/[0.09] bg-white/20 px-4 py-4 backdrop-blur-[1px] sm:flex sm:flex-col sm:justify-between sm:gap-4 sm:px-6 sm:py-5">
                    {cs.metrics.map((metric, mIdx) => (
                      <div
                        key={`${metric.value}-${metric.label}-${mIdx}`}
                        className="flex flex-col"
                      >
                        {metric.eyebrow && (
                          <span className="mb-0.5 text-[9.5px] font-semibold tracking-[0.08em] text-[#4a453e]/80 uppercase">
                            {metric.eyebrow}
                          </span>
                        )}
                        <span
                          style={{ color: cs.accentColor }}
                          className="text-[22px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[34px] md:text-[36px]"
                        >
                          {metric.value}
                        </span>
                        <span className="mt-1 text-[11px] font-semibold leading-[14px] text-[#2b2620] sm:text-[12.5px] sm:leading-[16px]">
                          {metric.label}
                        </span>
                        {metric.subLabel && (
                          <span className="font-serif-italic mt-0.5 hidden text-[11.5px] leading-[14px] text-[#4a453e] sm:inline">
                            {metric.subLabel}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              );
            }

            // Side preview cards (Left & Right): Shown on tablet/desktop only
            return (
              <article
                key={cs.id}
                onClick={() => {
                  if (!dragStateRef.current.moved) {
                    setActiveIndex(idx);
                  }
                }}
                style={{ backgroundColor: cs.sideBgColor }}
                className={`absolute hidden min-h-[312px] w-[88vw] flex-col justify-between rounded-[20px] p-7 transition-all duration-500 ease-out sm:p-8 md:flex md:w-[64vw] lg:w-[48vw] ${positionStyle}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    {showLogo ? (
                      <div
                        style={{ backgroundColor: effectiveLogoBg }}
                        className={`inline-flex min-h-[48px] max-w-[195px] items-center justify-center rounded-[12px] px-3.5 py-2 shadow-[0_3px_10px_rgba(0,0,0,0.05)] ${useDarkPlaque
                          ? "border border-white/15"
                          : "border border-black/[0.06]"
                          }`}
                      >
                        <img
                          src={cs.logo}
                          alt={cs.brand}
                          draggable={false}
                          onError={() =>
                            setBrokenLogos((prev) => ({
                              ...prev,
                              [cs.id]: true,
                            }))
                          }
                          className="max-h-[34px] w-auto max-w-[165px] object-contain"
                        />
                      </div>
                    ) : (
                      <span className="text-[18px] font-bold text-[#111111]">
                        {cs.brand}
                      </span>
                    )}
                    <span className="shrink-0 rounded-full bg-white/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#2b2b2b]">
                      {cs.tag}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-[13.5px] font-normal leading-[21px] text-[#2b2b2b]/85">
                    {cs.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-5">
                  <div className="grid grid-cols-3 gap-4">
                    {cs.metrics.map((metric, mIdx) => (
                      <div
                        key={`${metric.value}-${metric.label}-${mIdx}`}
                        className="flex flex-col gap-0.5"
                      >
                        <span
                          style={{ color: cs.accentColor }}
                          className="text-[28px] font-bold leading-[1.05] sm:text-[34px]"
                        >
                          {metric.value}
                        </span>
                        <span className="line-clamp-2 text-[11.5px] font-medium leading-[16px] text-[#3a3a3a]/85">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <span className="inline-flex items-center justify-center rounded-full bg-[#1e1e1e]/40 px-4 py-2 text-[12px] font-medium text-white">
                      View Case Study
                    </span>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Soft edge fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-20 bg-gradient-to-r from-white/80 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-20 bg-gradient-to-l from-white/80 to-transparent lg:block"
          />
        </div>

        {/* Carousel indicator dots with prev/next arrows */}
        {totalCount > 1 && (
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous case study"
              onClick={stepPrev}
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

            <div className="flex items-center gap-1.5">
              {visibleDotIndices.map((dotIdx) => {
                const cs = caseStudies[dotIdx];
                const isCurrent = dotIdx === safeActiveIndex;
                return (
                  <button
                    key={`dot-${cs.id}`}
                    type="button"
                    aria-label={`Highlight ${cs.brand} case study`}
                    onClick={() => setActiveIndex(dotIdx)}
                    className={`h-[5px] cursor-pointer rounded-full transition-all duration-300 ${isCurrent
                      ? "w-[26px] bg-[#1e1e1e]"
                      : "w-[5px] bg-[#1e1e1e]/40 hover:bg-[#1e1e1e]/70"
                      }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next case study"
              onClick={stepNext}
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
      </Reveal>
    </section>
  );
}
