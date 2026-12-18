"use client";

import { useEffect, useRef, useState } from "react";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { extractYouTubeId } from "@/lib/media";

interface BrandMilestone {
  year: string;
  name: string;
  tagline: string;
  logo: string;
  showcaseImage: string;
  url: string;
  videoUrl: string;
}

const BRANDS: BrandMilestone[] = [
  {
    year: "2021",
    name: "Himalayas Digital",
    tagline: "Free classified ads across Himachal Pradesh.",
    logo: "/images/about/himalayas-digital.png",
    showcaseImage: "/images/about/showcase-himalayas.jpg",
    url: "https://himalayas.digital",
    videoUrl: "https://www.youtube.com/watch?v=lxMgzLWJ19Q",
  },
  {
    year: "2022",
    name: "PulsePlay Films",
    tagline: "AI-powered cinematic storytelling for brands.",
    logo: "/images/about/pulseplay-films.png",
    showcaseImage: "/images/about/showcase-films.jpg",
    url: "https://pulseplayfilms.com",
    videoUrl: "https://www.youtube.com/watch?v=OdTMmv85V0E",
  },
  {
    year: "2023",
    name: "PulsePlay Academy",
    tagline: "Live-projects-based digital skills courses in Dharamshala.",
    logo: "/images/about/pulseplay-academy.png",
    showcaseImage: "/images/about/showcase-academy.jpg",
    url: "https://pulseplayacademy.com",
    videoUrl: "https://www.youtube.com/watch?v=UgIp6wA82-w",
  },
  {
    year: "2024",
    name: "Thrico",
    tagline: "White-label platform to build your own branded community.",
    logo: "/images/about/thrico.png",
    showcaseImage: "/images/about/showcase-thrico.jpg",
    url: "https://thrico.com",
    videoUrl: "https://www.youtube.com/watch?v=BMThAGOuzYI",
  },
  {
    year: "2026",
    name: "Thriving Communities",
    tagline: "Podcast network and community platform for creators.",
    logo: "/images/about/thriving-communities.png",
    showcaseImage: "/images/about/showcase-thriving.jpg",
    url: "https://thrivingcommunities.in/",
    videoUrl: "https://www.youtube.com/watch?v=nMudgOV8aho",
  },
  {
    year: "2026",
    name: "Pulse100x",
    tagline: "Full-stack delivery partner for digital agencies.",
    logo: "/images/about/pulse100x.png",
    showcaseImage: "/images/about/showcase-pulse100x.jpg",
    url: "https://pulse100x.com",
    videoUrl: "https://www.youtube.com/shorts/LLG8cUGA4Lw",
  },
];

interface TimelineGeometry {
  width: number;
  height: number;
  isDesktop: boolean;
  railX: number;
  curveEndY: number;
  dotYs: number[];
  pathD: string;
}

export function LineOfBusinessClient() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const dotAnchorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const parallaxImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const activePathRef = useRef<SVGPathElement>(null);

  const [playingVideos, setPlayingVideos] = useState<Set<number>>(
    () => new Set()
  );
  const [geo, setGeo] = useState<TimelineGeometry | null>(null);
  const [pathLength, setPathLength] = useState(0);
  const [drawLength, setDrawLength] = useState(0);
  const [tipY, setTipY] = useState(0);

  // Measure full-width container & dot positions for sweeping curved SVG path
  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const measure = () => {
      const rect = container.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      if (!W || !H) return;

      const isDesktop = W >= 768;
      const railX = isDesktop ? 76 : 18;
      const centerX = W / 2;

      const dotYs = dotAnchorRefs.current.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top - rect.top + r.height / 2;
      });

      const firstDotY = dotYs[0] || (isDesktop ? 340 : 120);
      const lastDotY = dotYs[dotYs.length - 1] || H - 80;
      const curveEndY = isDesktop ? Math.max(firstDotY - 40, 260) : 40;

      // Full-width sweeping S-curve from center-top into far-left vertical spine
      const pathD = isDesktop
        ? `M ${centerX} 0 C ${centerX} ${curveEndY * 0.62}, ${railX} ${curveEndY * 0.22}, ${railX} ${curveEndY} L ${railX} ${lastDotY + 90}`
        : `M ${railX} 0 L ${railX} ${lastDotY + 40}`;

      setGeo({
        width: W,
        height: H,
        isDesktop,
        railX,
        curveEndY,
        dotYs,
        pathD,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Measure SVG total path length whenever pathD updates
  useEffect(() => {
    const pathEl = activePathRef.current;
    if (!pathEl) return;
    setPathLength(pathEl.getTotalLength());
  }, [geo?.pathD]);

  // Continuous bidirectional scroll animations (works both scrolling down AND up)
  useEffect(() => {
    const container = timelineRef.current;
    const pathEl = activePathRef.current;
    if (!container || !pathEl || !geo || pathLength <= 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // 1. Update scroll-drawn SVG timeline tip
      const anchorY = vh * 0.56;
      const currentY = anchorY - rect.top;
      const maxY = (geo.dotYs[geo.dotYs.length - 1] || geo.height) + 90;
      const clampedY = Math.max(0, Math.min(currentY, maxY));

      setTipY(clampedY);

      let lo = 0;
      let hi = pathLength;
      for (let i = 0; i < 14; i++) {
        const mid = (lo + hi) / 2;
        const pt = pathEl.getPointAtLength(mid);
        if (pt.y < clampedY) {
          lo = mid;
        } else {
          hi = mid;
        }
      }
      setDrawLength((lo + hi) / 2);

      // 2. Bidirectional live scroll animation on every card, image & text block
      if (!prefersReducedMotion) {
        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const cardRect = card.getBoundingClientRect();
          const cardCenter = cardRect.top + cardRect.height / 2;

          // distance: -1 (above viewport center) -> 0 (dead center) -> +1 (below viewport center)
          const rawDist = (cardCenter - vh * 0.52) / (vh * 0.62);
          const dist = Math.max(-1.35, Math.min(1.35, rawDist));
          const absDist = Math.abs(dist);

          // Focus factor: 1 at center, smoothly drops toward 0 at top/bottom edges
          const focus = Math.max(0, 1 - absDist * 0.85);
          const easedFocus = focus * focus * (3 - 2 * focus); // smoothstep

          const scale = 0.88 + easedFocus * 0.12;
          const translateY = dist * 46;
          const rotateX = dist * -7;
          const opacity = 0.22 + easedFocus * 0.78;

          card.style.transform = `perspective(1200px) translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg)`;
          card.style.opacity = opacity.toFixed(3);

          // Inner image counter-parallax glide
          const img = parallaxImgRefs.current[idx];
          if (img) {
            const imgOffsetY = dist * -30;
            img.style.transform = `translate3d(0, ${imgOffsetY.toFixed(1)}px, 0) scale(1.14)`;
          }

          // Left text block subtle synchronized slide & fade
          const textBlock = textBlockRefs.current[idx];
          if (textBlock) {
            const textY = dist * 20;
            const textOpacity = 0.3 + easedFocus * 0.7;
            textBlock.style.transform = `translate3d(0, ${textY.toFixed(1)}px, 0)`;
            textBlock.style.opacity = textOpacity.toFixed(3);
          }
        });
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geo, pathLength]);

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* Hero Header */}
      <section
        aria-labelledby="ventures-heading"
        className="relative z-10 flex w-full flex-col items-center px-6 pt-12 text-center md:pt-16"
      >
        <h1 id="ventures-heading" className="text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[50px] xl:text-[56px]">
            Six brands.
          </span>
          <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.12] md:text-[52px] xl:text-[58px]">
            One ecosystem.
          </span>
        </h1>

        <p className="mt-4 max-w-[560px] text-[14px] font-normal leading-[22px] text-[#6f6f6f] md:text-[15px] md:leading-[24px]">
          Explore the diverse portfolio of digital brands, creative studios,
          media platforms, and growth initiatives built under PulsePlay Digital.
        </p>

        {/* Centered PulsePlay Group Logo */}
        <div className="mt-7 flex items-center justify-center">
          <img
            src="/images/pulseplaygroup.svg"
            alt="PulsePlay Group"
            className="h-auto w-[170px] select-none object-contain md:w-[200px]"
          />
        </div>
      </section>

      {/* Full-Width Scroll-Drawn Curved Timeline + Bidirectional Animated Showcases */}
      <section className="relative z-10 w-full px-4 pb-24 pt-4 md:px-10 xl:px-16 md:pb-32">
        <div
          ref={timelineRef}
          className="relative w-full pt-[90px] md:pt-[290px]"
        >
          {/* Animated SVG Curved Track */}
          {geo && (
            <svg
              width={geo.width}
              height={geo.height}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 overflow-visible"
              fill="none"
            >
              {/* Light gray guide line ahead of scroll */}
              <path
                d={geo.pathD}
                stroke="rgba(17, 17, 17, 0.14)"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              {/* Crisp black line drawing itself on scroll */}
              <path
                ref={activePathRef}
                d={geo.pathD}
                stroke="#111111"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={pathLength || 1}
                strokeDashoffset={Math.max(0, pathLength - drawLength)}
              />
            </svg>
          )}

          {/* 6 Full-Width Brand Milestones */}
          <div className="relative z-10 flex flex-col gap-24 md:gap-36">
            {BRANDS.map((brand, idx) => {
              const dotY = geo?.dotYs[idx] ?? 0;
              const isReached = dotY > 0 && tipY >= dotY - 12;

              return (
                <article
                  key={brand.name}
                  className="grid w-full grid-cols-1 items-center gap-8 pl-10 md:grid-cols-[0.72fr_1.45fr] md:gap-12 md:pl-[112px] xl:gap-16"
                >
                  {/* Left Info Column + Timeline Year & Dot */}
                  <div
                    ref={(el) => {
                      dotAnchorRefs.current[idx] = el;
                    }}
                    className="relative flex flex-col items-start"
                  >
                    {/* Year label + Dot aligned directly on the railX (76px desktop / 18px mobile) */}
                    <div className="pointer-events-none absolute -left-[34px] top-1/2 flex -translate-y-1/2 items-center md:-left-[112px] md:w-[82px] md:justify-end">
                      <span
                        className={`mr-3 hidden text-[12px] font-medium tabular-nums transition-colors duration-300 md:inline-block ${
                          isReached ? "text-[#111111]" : "text-[#9ca3af]"
                        }`}
                      >
                        {brand.year}
                      </span>
                      <span
                        className={`relative flex size-[12px] shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isReached
                            ? "scale-110 border-[#111111] bg-[#111111] shadow-[0_0_0_5px_rgba(17,17,17,0.09)]"
                            : "border-black/25 bg-white"
                        }`}
                      />
                    </div>

                    {/* Continuously scroll-animated Text Content */}
                    <div
                      ref={(el) => {
                        textBlockRefs.current[idx] = el;
                      }}
                      className="flex flex-col items-start will-change-[transform,opacity]"
                    >
                      <span className="mb-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#858792] md:hidden">
                        {brand.year}
                      </span>

                      <h2 className="text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111111] md:text-[30px] xl:text-[34px]">
                        {brand.name}
                      </h2>

                      <p className="mt-2.5 max-w-[380px] text-[14px] leading-[22px] text-[#6f6f6f] md:text-[15.5px] md:leading-[25px]">
                        {brand.tagline}
                      </p>

                      <a
                        href={brand.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative mt-5 inline-flex h-[42px] items-center justify-center overflow-hidden rounded-full px-6 text-[13px] font-semibold text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_8px_16px_-6px_rgba(0,0,0,0.35)] transition hover:scale-[1.03] active:scale-[0.98]"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_1.5px_0px_0px_rgba(255,255,255,0.2),inset_0px_-1.5px_0px_0px_rgba(0,0,0,0.35)]"
                        />
                        <span className="relative z-10 whitespace-nowrap">
                          Visit Website
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Right Full-Scale Video Showcase Card (Continuous Bidirectional Scroll Motion) */}
                  {(() => {
                    const ytId = extractYouTubeId(brand.videoUrl);
                    const isPlaying = playingVideos.has(idx);

                    return (
                      <div
                        ref={(el) => {
                          cardRefs.current[idx] = el;
                        }}
                        className="group relative block aspect-[16/9.5] w-full overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#111111] shadow-[0_24px_60px_rgba(17,17,17,0.1)] will-change-[transform,opacity] hover:shadow-[0_32px_72px_rgba(17,17,17,0.16)]"
                      >
                        {isPlaying && ytId ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                            title={`${brand.name} showcase video`}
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
                            aria-label={`Play ${brand.name} video`}
                            className="relative size-full cursor-pointer text-left"
                          >
                            <img
                              ref={(el) => {
                                parallaxImgRefs.current[idx] = el;
                              }}
                              src={brand.showcaseImage}
                              alt={brand.name}
                              loading={idx === 0 ? "eager" : "lazy"}
                              className="size-full object-cover will-change-transform transition-[filter] duration-500 group-hover:brightness-[1.04]"
                              style={{
                                transform: "translate3d(0, 0, 0) scale(1.14)",
                              }}
                            />

                            {/* Subtle dark tint + centered Play button */}
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-300 group-hover:bg-black/30"
                            >
                              <span className="flex size-16 items-center justify-center rounded-full bg-white/95 pl-1 text-[20px] text-[#111111] shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-transform duration-300 group-hover:scale-110">
                                ▶
                              </span>
                            </span>

                            {/* Subtle hover light sheen */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                            />

                            {/* Top-Left Floating White Logo Badge */}
                            <div className="absolute left-5 top-5 flex h-[48px] min-w-[116px] items-center justify-center rounded-[12px] bg-white/95 px-4 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                              <img
                                src={brand.logo}
                                alt={`${brand.name} logo`}
                                className="max-h-[32px] max-w-[124px] object-contain"
                              />
                            </div>
                          </button>
                        )}
                      </div>
                    );
                  })()}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
