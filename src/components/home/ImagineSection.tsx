"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useAllServices } from "@/apollo/actions";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";

interface PillarItem {
  title: string;
  images: string[];
  gradient: string;
  pigment: string;
  pigmentSecondary: string;
  serviceMatcher: RegExp;
  columns: string[][];
}

const PILLARS: PillarItem[] = [
  {
    title: "Imagine",
    images: ["/images/home/6f336.png", "/images/home/50609.png"],
    gradient: "from-[#0b6ea8] to-[#114e82]",
    pigment: "rgba(56, 189, 248, 0.42)",
    pigmentSecondary: "rgba(37, 99, 235, 0.28)",
    serviceMatcher: /strategy/i,
    columns: [
      [
        "Blue Sky Thinking",
        "Moon Shot Framework",
        "Art of the Possible",
        "Design Thinking",
        "Personas",
        "UX",
      ],
    ],
  },
  {
    title: "Design",
    images: ["/images/home/4f469.png"],
    gradient: "from-[#fde7ea] to-[#f9b8d3]",
    pigment: "rgba(244, 114, 182, 0.42)",
    pigmentSecondary: "rgba(192, 132, 252, 0.3)",
    serviceMatcher: /creative|branding/i,
    columns: [
      [
        "AI-Powered Creative Design",
        "Generative AI & Visual Content",
        "Brand Identity",
        "Brand Experience",
        "Brand Transformation",
        "UI / UX Design",
        "Videos & Motion Design",
      ],
    ],
  },
  {
    title: "Build",
    images: ["/images/home/3ba1b.png"],
    gradient: "from-[#cfe8da] to-[#42ff9e]",
    pigment: "rgba(52, 211, 153, 0.42)",
    pigmentSecondary: "rgba(16, 185, 129, 0.26)",
    serviceMatcher: /digital.*technology|website\s*design|web\s*development/i,
    columns: [
      [
        "Generative AI Development",
        "AI Agents & Automation",
        "Data & AI Infrastructure",
        "AI Development",
        "Custom Products",
        "Headless CMS",
        "Websites",
        "Mobile Apps",
        "Quality Assurance, Security Testing & Optimisation",
        "Cloud & DevOps Engineering",
      ],
    ],
  },
  {
    title: "Perform",
    images: ["/images/home/80bd6.png"],
    gradient: "from-[#d3e7f2] to-[#b3ceff]",
    pigment: "rgba(96, 165, 250, 0.42)",
    pigmentSecondary: "rgba(99, 102, 241, 0.32)",
    serviceMatcher: /performance/i,
    columns: [
      [
        "Performance Marketing",
        "Omni-Channel Marketing",
        "Programmatic Guaranteed",
        "Martech, Adtech / Ad Ops",
        "Paid Social",
        "Paid Search",
        "Paid Ads",
      ],
      [
        "SEO / Content Marketing",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "Social Media Marketing",
        "Influencer Marketing",
        "CX / CRM / CDP",
        "PR & Communications",
      ],
    ],
  },
];

function PillarWatercolorCard({
  pillar,
  isOpen,
  filterId,
  href,
  onActivate,
}: {
  pillar: PillarItem;
  isOpen: boolean;
  filterId: string;
  href: string;
  onActivate: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  // Normalized pointer coordinates (-0.5..0.5) for multi-plane parallax
  const pointerNormX = useMotionValue(0);
  const pointerNormY = useMotionValue(0);

  // Pixel-like percentage coordinates (0..100) for spring-driven watercolor brush center
  const brushXPct = useMotionValue(50);
  const brushYPct = useMotionValue(55);

  // Brush reveal radius in % — opens wide on active card, blooms on hover, recedes when idle
  const brushRadiusTarget = useMotionValue(isOpen ? 130 : 0);

  const springParallax = { stiffness: 120, damping: 22, mass: 0.55 };
  const springBrush = { stiffness: 95, damping: 20, mass: 0.7 };

  const parallaxBgX = useSpring(pointerNormX, springParallax);
  const parallaxBgY = useSpring(pointerNormY, springParallax);
  const smoothBrushX = useSpring(brushXPct, springBrush);
  const smoothBrushY = useSpring(brushYPct, springBrush);
  const smoothRadius = useSpring(brushRadiusTarget, {
    stiffness: 70,
    damping: 18,
    mass: 0.85,
  });

  useEffect(() => {
    if (reduceMotion) {
      brushRadiusTarget.set(isOpen ? 140 : 0);
      return;
    }
    if (isOpen) {
      brushRadiusTarget.set(isHovered ? 145 : 122);
    } else {
      brushRadiusTarget.set(isHovered ? 72 : 0);
    }
  }, [isOpen, isHovered, brushRadiusTarget, reduceMotion]);

  const bgTransform = useMotionTemplate`translate3d(${parallaxBgX}px, ${parallaxBgY}px, 0) scale(${isOpen || isHovered ? 1.09 : 1.04
    })`;

  const maskGradient = useMotionTemplate`radial-gradient(circle ${smoothRadius}% at ${smoothBrushX}% ${smoothBrushY}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 44%, rgba(0,0,0,0.35) 72%, rgba(0,0,0,0) 100%)`;

  const pigmentGlow = useMotionTemplate`radial-gradient(circle at ${smoothBrushX}% ${smoothBrushY}%, ${pillar.pigment} 0%, ${pillar.pigmentSecondary} 34%, rgba(0,0,0,0) 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    brushXPct.set(relX * 100);
    brushYPct.set(relY * 100);

    // Parallax offset scaled to subtle diorama drift
    pointerNormX.set((0.5 - relX) * 26);
    pointerNormY.set((0.5 - relY) * 18);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsHovered(true);
    handlePointerMove(e);
    onActivate();
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerNormX.set(0);
    pointerNormY.set(0);
    brushXPct.set(50);
    brushYPct.set(55);
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate();
        }
      }}
      style={{
        flexGrow: isOpen ? 5.6 : 1,
        flexBasis: 0,
      }}
      className={`group relative flex min-w-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[12px] text-left transition-[flex-grow,height,min-height,box-shadow] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[flex-grow] ${isOpen
        ? "min-h-[380px] shadow-[0_24px_60px_-24px_rgba(17,24,39,0.45)] lg:min-h-0"
        : "h-[92px] lg:h-full"
        }`}
    >
      {/* Gradient underpainting */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-b ${pillar.gradient}`}
      />

      {/* Layer 1: Soft washed under-layer with pointer parallax */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { transform: bgTransform }}
        className="pointer-events-none absolute inset-[-6%] transition-[filter] duration-700 ease-out"
      >
        {pillar.images.map((imgSrc, i) => (
          <img
            key={`base-${imgSrc}`}
            src={imgSrc}
            alt={i === 0 ? pillar.title : ""}
            aria-hidden={i > 0}
            className="absolute inset-0 size-full object-cover [filter:saturate(0.62)_brightness(0.84)_contrast(0.95)]"
          />
        ))}
      </motion.div>

      {/* Layer 2: Organic watercolor brush-revealed vibrant layer (displaced edges) */}
      <motion.div
        aria-hidden="true"
        style={
          reduceMotion
            ? { opacity: isOpen ? 1 : 0 }
            : {
              WebkitMaskImage: maskGradient,
              maskImage: maskGradient,
              filter: `url(#${filterId})`,
            }
        }
        className="pointer-events-none absolute inset-[-8%] transition-opacity duration-500"
      >
        <motion.div
          style={reduceMotion ? undefined : { transform: bgTransform }}
          className="absolute inset-0"
        >
          {pillar.images.map((imgSrc) => (
            <img
              key={`wet-${imgSrc}`}
              src={imgSrc}
              alt=""
              className="absolute inset-0 size-full object-cover [filter:saturate(1.26)_contrast(1.07)_brightness(1.05)]"
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Layer 3: Pointer-following watercolor pigment bloom */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            background: pigmentGlow,
            opacity: isHovered ? 0.9 : isOpen ? 0.35 : 0,
          }}
          className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-500"
        />
      )}

      {/* Layer 4: Subtle cold-press watercolor paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.6) 0.6px, transparent 0.6px), radial-gradient(rgba(0,0,0,0.5) 0.6px, transparent 0.6px)",
          backgroundSize: "6px 6px",
          backgroundPosition: "0 0, 3px 3px",
        }}
      />

      {/* Contrast vignette for readable typography */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${isOpen
          ? "bg-gradient-to-t from-black/78 via-black/30 to-black/10"
          : "bg-gradient-to-t from-black/58 via-black/18 to-transparent"
          }`}
      />

      {/* Expanded content — always mounted so there is zero layout/DOM snap */}
      <div
        aria-hidden={!isOpen}
        className={`relative z-10 flex flex-col gap-[12px] px-[28px] py-[26px] text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-[34px] ${pillar.columns.length > 1 ? "lg:min-w-[560px]" : "lg:min-w-[360px]"
          } ${isOpen
            ? "translate-y-0 opacity-100 delay-150"
            : "pointer-events-none translate-y-4 opacity-0 delay-0"
          }`}
      >
        <h3 className="text-[30px] font-semibold uppercase leading-[normal] md:text-[36px]">
          {pillar.title}
        </h3>
        <div
          className={`grid gap-x-10 gap-y-1 text-[15px] font-medium leading-[25px] text-white/95 md:text-[16px] md:leading-[26px] ${pillar.columns.length > 1
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-1"
            }`}
        >
          {pillar.columns.map((col, colIdx) => (
            <ul key={colIdx} className="space-y-0.5">
              {col.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Circular redirect arrow (visible on open/hover) */}
      <Link
        href={href}
        onClick={(e) => e.stopPropagation()}
        aria-label={`Explore ${pillar.title} services`}
        className={`absolute right-5 top-5 z-20 flex size-11 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#111111] ${isOpen
          ? "translate-y-0 scale-100 opacity-100 delay-150"
          : "pointer-events-none -translate-y-1 scale-90 opacity-0 delay-0"
          }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 14L14 6M14 6H7.5M14 6V12.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>

      {/* Collapsed vertical title — always mounted & cross-faded */}
      <div
        aria-hidden={isOpen}
        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-4 transition-opacity duration-300 lg:items-end lg:pb-[26px] ${isOpen ? "opacity-0" : "opacity-100 delay-150"
          }`}
      >
        <div className="flex items-center justify-center lg:h-[124px] lg:w-[34px]">
          <span className="text-[20px] font-semibold uppercase leading-[normal] text-[#f3f3f3] lg:-rotate-90 lg:whitespace-nowrap lg:text-[24px]">
            {pillar.title}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ImagineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const rawFilterId = useId().replace(/:/g, "");
  const watercolorFilterId = `pp-watercolor-${rawFilterId}`;
  const { data: servicesData } = useAllServices();

  const pillarHrefs = useMemo(() => {
    const services = servicesData?.getAllServices ?? [];
    return PILLARS.map((pillar) => {
      const matched = services.find((svc) => {
        if (!svc.slug) return false;
        const haystack = `${svc.servicesName ?? ""} ${svc.slug}`;
        return pillar.serviceMatcher.test(haystack);
      });
      return matched?.slug ? `/services/${matched.slug}` : "/services";
    });
  }, [servicesData]);

  // Start with all cards closed; first card opens smoothly when section reaches viewport
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hasAutoOpened = useRef(false);
  const mobileActiveIdx = activeIndex ?? 0;

  const handleMobileTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleMobileTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(diff) < 35) return;
    if (diff > 0) {
      setActiveIndex((mobileActiveIdx + 1) % PILLARS.length);
    } else {
      setActiveIndex((mobileActiveIdx - 1 + PILLARS.length) % PILLARS.length);
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAutoOpened.current) {
          hasAutoOpened.current = true;
          setTimeout(() => {
            setActiveIndex(0);
          }, 220);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="imagine-heading"
      className="relative w-full overflow-hidden bg-white pb-[80px] pt-[50px] xl:pb-[120px]"
    >
      {/* Hidden SVG fractal displacement filter for organic watercolor brush edges */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
        width="0"
        height="0"
      >
        <defs>
          <filter
            id={watercolorFilterId}
            x="-12%"
            y="-12%"
            width="124%"
            height="124%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.024"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-0 top-[70px] h-[600px] w-[52%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.8) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          className="absolute right-0 top-0 h-[660px] w-[52%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(211,231,242,0.8) 0%, rgba(211,231,242,0) 70%)",
          }}
        />
        <div
          className="absolute left-[32%] top-[220px] h-[440px] w-[42%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.75) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[30px] px-6 md:px-10">
        <Reveal variant="up" className="flex flex-col items-center gap-[15px] text-center">
          <h2 id="imagine-heading" className="text-[#111111]">
            <AnimatedSplitText
              text="Human Imagination,"
              className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
            />
            <InteractiveItalicText
              className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
            >
              Agentic Intelligence.
            </InteractiveItalicText>
          </h2>
          <p className="max-w-[740px] text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            Where human creativity meets autonomous intelligence — transforming
            bold ideas into intelligent experiences and outcomes.
          </p>
        </Reveal>

        {/* Mobile Touch-Swipe Slider with Indicator Dots */}
        <Reveal variant="card" delay={100} className="w-full lg:hidden">
          <div
            onTouchStart={handleMobileTouchStart}
            onTouchEnd={handleMobileTouchEnd}
            className="relative w-full overflow-hidden rounded-[16px]"
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(-${mobileActiveIdx * 100}%, 0, 0)`,
              }}
            >
              {PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="relative flex min-h-[400px] w-full shrink-0 flex-col justify-end overflow-hidden rounded-[16px] text-left"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-b ${pillar.gradient}`}
                  />
                  {pillar.images.map((imgSrc, i) => (
                    <img
                      key={imgSrc}
                      src={imgSrc}
                      alt={i === 0 ? pillar.title : ""}
                      aria-hidden={i > 0}
                      className="absolute inset-0 size-full object-cover"
                    />
                  ))}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10"
                  />
                  <Link
                    href={pillarHrefs[idx] ?? "/services"}
                    aria-label={`Explore ${pillar.title} services`}
                    className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition hover:bg-white hover:text-[#111111]"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 14L14 6M14 6H7.5M14 6V12.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                  <div className="relative z-10 flex flex-col gap-[10px] px-6 py-6 text-white">
                    <h3 className="text-[28px] font-semibold uppercase leading-tight">
                      {pillar.title}
                    </h3>
                    <div className="grid grid-cols-1 gap-y-1 text-[14.5px] font-medium leading-[23px] text-white/95 sm:grid-cols-2 sm:gap-x-6">
                      {pillar.columns.map((col, colIdx) => (
                        <ul key={colIdx} className="space-y-0.5">
                          {col.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Slider Dots */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {PILLARS.map((pillar, idx) => (
              <button
                key={pillar.title}
                type="button"
                aria-label={`Show ${pillar.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${idx === mobileActiveIdx
                  ? "w-[26px] bg-[#111111]"
                  : "w-[6px] bg-[#111111]/30 hover:bg-[#111111]/60"
                  }`}
              />
            ))}
          </div>
        </Reveal>

        {/* Desktop 4-Pillar watercolor brush-reveal accordion (hover & click) */}
        <Reveal variant="card" delay={100} className="hidden w-full lg:block">
          <div className="flex w-full flex-col gap-[14px] lg:h-[470px] lg:flex-row">
            {PILLARS.map((pillar, idx) => (
              <PillarWatercolorCard
                key={pillar.title}
                pillar={pillar}
                isOpen={activeIndex === idx}
                filterId={watercolorFilterId}
                href={pillarHrefs[idx] ?? "/services"}
                onActivate={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
