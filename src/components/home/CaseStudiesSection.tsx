"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";

interface CaseStudy {
  id: string;
  tag: string;
  brand: string;
  logo: string;
  description: string;
  bgClass: string;
  accentColor: string;
  metrics: { value: string; label: string }[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "rezolve",
    tag: "AI & Commerce",
    brand: "Rezolve AI",
    logo: "/images/home/41195.png",
    description:
      "Rezolve AI empowers global retail brands with conversational commerce and real-time AI engagement across web and mobile touchpoints.",
    bgClass: "bg-[#ebe8f7]",
    accentColor: "text-[#3f3568]",
    metrics: [
      { value: "4.2x", label: "engagement uplift" },
      { value: "45%", label: "faster checkout flow" },
      { value: "98%", label: "uptime across regions" },
    ],
  },
  {
    id: "imc",
    tag: "Website",
    brand: "India Mobile Congress",
    logo: "/images/home/94509.png",
    description:
      "India Mobile Congress (IMC) is the largest telecom, media and technology forum in South Asia, jointly organised by the Department of Telecommunications (DoT)",
    bgClass: "bg-[#d3e7f2]",
    accentColor: "text-[#184898]",
    metrics: [
      { value: "7+", label: "integrated digital solutions" },
      { value: "5+", label: "digitised workflows" },
      { value: "99%", label: "website availability" },
    ],
  },
  {
    id: "suvetah",
    tag: "Digital Marketing",
    brand: "Suvetah",
    logo: "/images/home/c1fa9.png",
    description:
      "Suvetah is a sustainable textile and fabric brand dedicated to eco-friendly fashion and responsible production.",
    bgClass: "bg-[#e8dccb]",
    accentColor: "text-[#665440]",
    metrics: [
      { value: "20K", label: "audience reached" },
      { value: "120%", label: "growth in website visits" },
      { value: "80K", label: "total interactions" },
    ],
  },
  {
    id: "vtiger",
    tag: "Website",
    brand: "Vtiger CRM",
    logo: "/images/home/df590.png",
    description:
      "Vtiger started in 2004 with offices in San Francisco, California and Bangalore, India. At that time Vtiger rallied a community together to democratize CRM software through open source CRM.",
    bgClass: "bg-[#cfe8da]",
    accentColor: "text-[#365e48]",
    metrics: [
      { value: "12K+", label: "qualified leads generated" },
      { value: "3.5x", label: "return on ad spend" },
      { value: "65%", label: "organic traffic growth" },
    ],
  },
  {
    id: "mmcm",
    tag: "Brand & Strategy",
    brand: "Meta Materials Circular Markets",
    logo: "/images/home/c472f.png",
    description:
      "MMCM builds circular supply-chain infrastructure and digital transparency tools for sustainable industrial materials.",
    bgClass: "bg-[#f5e3e0]",
    accentColor: "text-[#7a3b34]",
    metrics: [
      { value: "3x", label: "enterprise inquiries" },
      { value: "60%", label: "faster content delivery" },
      { value: "100%", label: "brand consistency" },
    ],
  },
];

function getWrappedOffset(index: number, activeIndex: number, length: number) {
  let offset = index - activeIndex;
  const half = Math.floor(length / 2);
  if (offset > half) offset -= length;
  if (offset < -half) offset += length;
  return offset;
}

export function CaseStudiesSection() {
  // Center Suvetah (index 2) by default so left = IMC, center = Suvetah, right = Vtiger
  const [activeIndex, setActiveIndex] = useState(2);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CASE_STUDIES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative w-full overflow-hidden bg-white py-[80px] xl:py-[110px]"
    >
      <div className="mx-auto flex max-w-[1520px] flex-col items-center gap-[36px] px-6">
        <Reveal
          variant="up"
          className="flex max-w-[900px] flex-col items-center gap-[14px] text-center"
        >
          <h2 id="case-studies-heading" className="text-[#111111]">
            <AnimatedSplitText
              text="Beyond the Brief,"
              className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
            />
            <InteractiveItalicText
              delay={0.2}
              className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
            >
              Real Stories. Real Impact.
            </InteractiveItalicText>
          </h2>
          <p className="text-[16px] font-normal leading-[26px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
            Every partnership starts with a challenge and creates an
            opportunity. Explore the stories, strategies, and outcomes behind
            the brands we&apos;ve helped move forward.
          </p>
        </Reveal>
      </div>

      {/* Centered coverflow carousel (full width) */}
      <Reveal variant="card" delay={120} className="relative mt-[36px] w-full">
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative flex h-[380px] w-full items-center justify-center overflow-hidden sm:h-[410px]"
        >
          {CASE_STUDIES.map((cs, idx) => {
            const offset = getWrappedOffset(
              idx,
              activeIndex,
              CASE_STUDIES.length
            );
            const isCenter = offset === 0;

            let positionStyle = "";
            if (offset === 0) {
              positionStyle =
                "z-30 translate-x-0 scale-100 opacity-100 shadow-[0_20px_50px_rgba(17,17,17,0.12)]";
            } else if (offset === -1) {
              positionStyle =
                "z-20 -translate-x-[85%] scale-[0.84] opacity-75 hover:opacity-90 cursor-pointer";
            } else if (offset === 1) {
              positionStyle =
                "z-20 translate-x-[85%] scale-[0.84] opacity-75 hover:opacity-90 cursor-pointer";
            } else if (offset < -1) {
              positionStyle =
                "z-10 -translate-x-[155%] scale-[0.72] opacity-0 pointer-events-none";
            } else {
              positionStyle =
                "z-10 translate-x-[155%] scale-[0.72] opacity-0 pointer-events-none";
            }

            return (
              <article
                key={cs.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                className={`absolute flex w-[90vw] lg:w-[44vw] flex-col justify-between rounded-[20px] p-7 transition-all duration-500 ease-out sm:p-9 ${cs.bgClass} ${positionStyle}`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-4">
                    <img
                      src={cs.logo}
                      alt={cs.brand}
                      className="h-[32px] w-auto object-contain sm:h-[36px]"
                    />
                    <span className="rounded-full bg-white/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2b2b2b]">
                      {cs.tag}
                    </span>
                  </div>

                  <p className="line-clamp-3 text-[15px] font-normal leading-[24px] text-[#2b2b2b] sm:text-[16px] sm:leading-[26px]">
                    {cs.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-6">
                  <div className="grid grid-cols-3 gap-4 sm:gap-6">
                    {cs.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex flex-col gap-1 transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span
                          className={`text-[30px] font-bold leading-[1.05] sm:text-[38px] ${cs.accentColor}`}
                        >
                          {metric.value}
                        </span>
                        <span className="text-[12px] font-medium leading-[16px] text-[#3a3a3a] sm:text-[13px]">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div>
                    <Link
                      href="#contact"
                      onClick={(e) => {
                        if (!isCenter) e.preventDefault();
                      }}
                      className="group/btn relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#1e1e1e] px-5 py-2.5 text-[13px] font-medium text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#333333] active:scale-[0.97]"
                    >
                      <span className="relative z-10">View Project</span>
                      <span
                        aria-hidden="true"
                        className="relative z-10 inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Soft edge fade matching screenshot */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-24 bg-gradient-to-r from-white/85 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-24 bg-gradient-to-l from-white/85 to-transparent lg:block"
          />
        </div>

        {/* Carousel indicator dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {CASE_STUDIES.map((cs, idx) => (
            <button
              key={cs.id}
              type="button"
              aria-label={`Highlight ${cs.brand} case study`}
              onClick={() => setActiveIndex(idx)}
              className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${idx === activeIndex
                ? "w-[26px] bg-[#111111]"
                : "w-[6px] bg-black/25 hover:bg-black/45"
                }`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
