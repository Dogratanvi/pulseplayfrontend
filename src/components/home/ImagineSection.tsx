"use client";

import { useEffect, useRef, useState } from "react";
import { ActionPill } from "./ActionPill";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";

interface PillarItem {
  title: string;
  images: string[];
  gradient: string;
  columns: string[][];
}

const PILLARS: PillarItem[] = [
  {
    title: "Imagine",
    images: ["/images/home/6f336.png", "/images/home/50609.png"],
    gradient: "from-[#0b6ea8] to-[#114e82]",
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
    columns: [
      [
        "Brand Identity",
        "Brand Experience",
        "Brand Transformation",
        "UI / UX Design",
        "AI-Powered Creative Design",
        "Generative AI & Visual Content",
        "Videos & Motion Design",
      ],
    ],
  },
  {
    title: "Build",
    images: ["/images/home/3ba1b.png"],
    gradient: "from-[#cfe8da] to-[#42ff9e]",
    columns: [
      [
        "Custom Products",
        "Headless CMS",
        "Websites",
        "Mobile Apps",
        "Conversational LLM AI",
        "AI Agents & Agentic AI",
        "Generative AI Applications",
        "API & AI Integration",
        "QA",
        "DevOps",
      ],
    ],
  },
  {
    title: "Perform",
    images: ["/images/home/80bd6.png"],
    gradient: "from-[#d3e7f2] to-[#b3ceff]",
    columns: [
      [
        "Performance Marketing",
        "Omni-Channel Marketing",
        "Programmatic Guaranteed",
        "Martech, Adtech / Ad Ops",
        "Paid Social",
        "Paid Search",
        "ChatGPT Advertising",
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

export function ImagineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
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
              text="Human Imagination."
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
              {PILLARS.map((pillar) => (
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
                className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${
                  idx === mobileActiveIdx
                    ? "w-[26px] bg-[#111111]"
                    : "w-[6px] bg-[#111111]/30 hover:bg-[#111111]/60"
                }`}
              />
            ))}
          </div>
        </Reveal>

        {/* Desktop 4-Pillar smooth flex-grow accordion (hover & click) */}
        <Reveal variant="card" delay={100} className="hidden w-full lg:block">
        <div className="flex w-full flex-col gap-[14px] lg:h-[470px] lg:flex-row">
          {PILLARS.map((pillar, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <button
                key={pillar.title}
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                style={{
                  flexGrow: isOpen ? 5.6 : 1,
                  flexBasis: 0,
                }}
                className={`group relative flex min-w-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[12px] text-left transition-[flex-grow,height,min-height] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[flex-grow] ${
                  isOpen ? "min-h-[380px] lg:min-h-0" : "h-[92px] lg:h-full"
                }`}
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
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                ))}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isOpen
                      ? "bg-gradient-to-t from-black/75 via-black/30 to-black/10"
                      : "bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                  }`}
                />

                {/* Expanded content — always mounted so there is zero layout/DOM snap */}
                <div
                  aria-hidden={!isOpen}
                  className={`relative z-10 flex flex-col gap-[12px] px-[28px] py-[26px] text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-[34px] ${
                    pillar.columns.length > 1 ? "lg:min-w-[560px]" : "lg:min-w-[360px]"
                  } ${
                    isOpen
                      ? "translate-y-0 opacity-100 delay-150"
                      : "pointer-events-none translate-y-4 opacity-0 delay-0"
                  }`}
                >
                  <h3 className="text-[30px] font-semibold uppercase leading-[normal] md:text-[36px]">
                    {pillar.title}
                  </h3>
                  <div
                    className={`grid gap-x-10 gap-y-1 text-[15px] font-medium leading-[25px] text-white/95 md:text-[16px] md:leading-[26px] ${
                      pillar.columns.length > 1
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

                {/* Collapsed vertical title — always mounted & cross-faded */}
                <div
                  aria-hidden={isOpen}
                  className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-4 transition-opacity duration-300 lg:items-end lg:pb-[26px] ${
                    isOpen ? "opacity-0" : "opacity-100 delay-150"
                  }`}
                >
                  <div className="flex items-center justify-center lg:h-[124px] lg:w-[34px]">
                    <span className="text-[20px] font-semibold uppercase leading-[normal] text-[#f3f3f3] lg:-rotate-90 lg:whitespace-nowrap lg:text-[24px]">
                      {pillar.title}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
