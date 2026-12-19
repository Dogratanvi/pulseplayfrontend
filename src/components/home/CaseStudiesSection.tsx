"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { Reveal } from "./Reveal";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";

interface CaseStudy {
  id: string;
  tag: string;
  brand: string;
  logo: string;
  description: string;
  bgColor: string;
  sideBgColor: string;
  accentColor: string;
  href: string;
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
    bgColor: "#ebe6f7",
    sideBgColor: "#ebe6f7",
    accentColor: "#3f3568",
    href: "/case-studies",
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
    bgColor: "#d8eaf7",
    sideBgColor: "#d8eaf7",
    accentColor: "#184898",
    href: "/case-studies",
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
    bgColor: "#efe5d5",
    sideBgColor: "#efe5d5",
    accentColor: "#614e3a",
    href: "/case-studies",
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
    bgColor: "#d6efe2",
    sideBgColor: "#d6efe2",
    accentColor: "#365e48",
    href: "/case-studies",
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
    bgColor: "#f5e3e0",
    sideBgColor: "#f5e3e0",
    accentColor: "#7a3b34",
    href: "/case-studies",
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
      <div className="mx-auto flex max-w-[1520px] flex-col items-center gap-[20px] px-6">
        <Reveal
          variant="up"
          className="flex max-w-[600px] flex-col items-center gap-[12px] text-center"
        >
          <h2 id="case-studies-heading" className="text-[#111111]">
            <AnimatedSplitText
              text="Beyond the Brief,"
              className="block text-[34px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[46px]"
            />
            <InteractiveItalicText
              delay={0.2}
              className="font-serif-italic mt-0.5 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[46px]"
            >
              Real Stories. Real Impact.
            </InteractiveItalicText>
          </h2>
          <p className="max-w-[520px] text-[14px] font-normal leading-[23px] text-[#6f6f6f] md:text-[15px] md:leading-[24px]">
            Every partnership starts with a challenge and creates an
            opportunity. Explore the stories, strategies, and outcomes behind
            the brands we&apos;ve helped move forward.
          </p>
        </Reveal>
      </div>

      {/* Centered coverflow carousel matching screenshot */}
      <Reveal variant="card" delay={120} className="relative mt-[36px] w-full">
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={(e) => {
            setIsHovered(true);
            (e.currentTarget as HTMLDivElement).dataset.touchX = String(
              e.touches[0]?.clientX ?? ""
            );
          }}
          onTouchEnd={(e) => {
            setIsHovered(false);
            const startX = Number(
              (e.currentTarget as HTMLDivElement).dataset.touchX
            );
            const endX = e.changedTouches[0]?.clientX;
            if (!Number.isFinite(startX) || typeof endX !== "number") return;
            const diff = startX - endX;
            if (Math.abs(diff) < 35) return;
            if (diff > 0) {
              setActiveIndex((prev) => (prev + 1) % CASE_STUDIES.length);
            } else {
              setActiveIndex(
                (prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length
              );
            }
          }}
          className="relative flex w-full items-center justify-center overflow-hidden px-4 py-2 md:min-h-[395px] md:px-0 md:py-0"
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
                "z-30 translate-x-0 scale-100 opacity-100 shadow-[0_24px_60px_rgba(17,17,17,0.12)]";
            } else if (offset === -1) {
              positionStyle =
                "z-20 -translate-x-[84%] scale-[0.9] opacity-55 hover:opacity-75 cursor-pointer lg:-translate-x-[88%]";
            } else if (offset === 1) {
              positionStyle =
                "z-20 translate-x-[84%] scale-[0.9] opacity-55 hover:opacity-75 cursor-pointer lg:translate-x-[88%]";
            } else if (offset < -1) {
              positionStyle =
                "z-10 -translate-x-[160%] scale-[0.78] opacity-0 pointer-events-none";
            } else {
              positionStyle =
                "z-10 translate-x-[160%] scale-[0.78] opacity-0 pointer-events-none";
            }

            if (isCenter) {
              // Center Featured Card: 2-column split matching screenshot
              return (
                <article
                  key={cs.id}
                  style={{
                    backgroundColor: cs.bgColor,
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(120,96,68,0.035) 0px, rgba(120,96,68,0.035) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(120,96,68,0.035) 0px, rgba(120,96,68,0.035) 1px, transparent 1px, transparent 4px)",
                  }}
                  className={`relative grid w-full grid-cols-1 gap-5 overflow-hidden rounded-[20px] border border-black/[0.06] p-5 transition-all duration-500 ease-out sm:grid-cols-[1.08fr_0.92fr] sm:gap-6 sm:p-8 md:absolute md:min-h-[340px] md:w-[66vw] lg:w-[46vw] ${positionStyle}`}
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

                  {/* Left column: Tag pill, Logo, Description, CTA */}
                  <div className="relative z-10 flex flex-col justify-between gap-6">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-medium text-[#2b2b2b] shadow-[0_2px_6px_rgba(0,0,0,0.04)]">
                        {cs.tag}
                      </span>

                      <div className="mt-4">
                        <img
                          src={cs.logo}
                          alt={cs.brand}
                          className="h-[28px] w-auto object-contain sm:h-[32px]"
                        />
                      </div>

                      <p className="mt-5 text-[14px] font-normal leading-[22px] text-[#3a3630] sm:text-[15px] sm:leading-[24px]">
                        {cs.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={cs.href}
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-[12.5px] font-medium text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#333333] active:scale-[0.97]"
                      >
                        <span>View Case Study</span>
                        <FaArrowRight className="size-3" />
                      </Link>
                    </div>
                  </div>

                  {/* Right column: Bordered vertical metrics box */}
                  <div className="relative z-10 grid grid-cols-3 gap-3 rounded-[12px] border border-black/[0.09] bg-white/20 px-4 py-4 backdrop-blur-[1px] sm:flex sm:flex-col sm:justify-between sm:gap-4 sm:px-6 sm:py-5">
                    {cs.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col">
                        <span
                          style={{ color: cs.accentColor }}
                          className="text-[22px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[34px] md:text-[36px]"
                        >
                          {metric.value}
                        </span>
                        <span className="mt-1 text-[11px] font-semibold leading-[14px] text-[#2b2620] sm:text-[12.5px] sm:leading-[16px]">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            }

            // Side preview cards (Left & Right): Shown on tablet/desktop only so mobile stays clean & unclipped
            return (
              <article
                key={cs.id}
                onClick={() => setActiveIndex(idx)}
                style={{ backgroundColor: cs.sideBgColor }}
                className={`absolute hidden min-h-[300px] w-[88vw] flex-col justify-between rounded-[20px] p-7 transition-all duration-500 ease-out sm:p-9 md:flex md:w-[64vw] lg:w-[48vw] ${positionStyle}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <img
                      src={cs.logo}
                      alt={cs.brand}
                      className="h-[30px] w-auto object-contain opacity-80"
                    />
                    <span className="rounded-full bg-white/75 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#2b2b2b]">
                      {cs.tag}
                    </span>
                  </div>

                  <p className="line-clamp-2 text-[13.5px] font-normal leading-[21px] text-[#2b2b2b]/80">
                    {cs.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-5">
                  <div className="grid grid-cols-3 gap-4">
                    {cs.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col gap-0.5">
                        <span
                          style={{ color: cs.accentColor }}
                          className="text-[28px] font-bold leading-[1.05] sm:text-[34px]"
                        >
                          {metric.value}
                        </span>
                        <span className="text-[11.5px] font-medium leading-[16px] text-[#3a3a3a]/85">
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

          {/* Soft edge fade matching screenshot */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-20 bg-gradient-to-r from-white/80 to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-20 bg-gradient-to-l from-white/80 to-transparent lg:block"
          />
        </div>

        {/* Carousel indicator dots */}
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {CASE_STUDIES.map((cs, idx) => (
            <button
              key={cs.id}
              type="button"
              aria-label={`Highlight ${cs.brand} case study`}
              onClick={() => setActiveIndex(idx)}
              className={`h-[5px] cursor-pointer rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-[26px] bg-[#1e1e1e]"
                  : "w-[5px] bg-[#1e1e1e]/40 hover:bg-[#1e1e1e]/70"
              }`}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
