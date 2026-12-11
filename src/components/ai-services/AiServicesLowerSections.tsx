"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ActionPill } from "@/components/home/ActionPill";
import { AtmosphericBokehBackdrop } from "./AiServiceVisualCards";

/* -------------------------------------------------------------------------- */
/*  1. "Your AI Growth Partner, Built to Scale With You."                     */
/* -------------------------------------------------------------------------- */

const PARTNER_PILLS: { label: string; widthClass: string; icon: ReactNode }[] = [
  {
    label: "End-to-End Delivery",
    widthClass: "lg:w-[74%] lg:ml-auto",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="size-[16px] text-[#3f3f46]" aria-hidden="true">
        <rect x="3.2" y="3.2" width="13.6" height="13.6" rx="3" stroke="currentColor" strokeWidth="1.45" />
        <path d="M6.8 10.2 9 12.4 13.4 7.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Flexible Engagement",
    widthClass: "lg:w-[82%] lg:ml-auto",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="size-[16px] text-[#3f3f46]" aria-hidden="true">
        <circle cx="7.8" cy="7.2" r="2.4" stroke="currentColor" strokeWidth="1.45" />
        <path d="M3.5 15.6c0-2.2 1.9-3.9 4.3-3.9s4.3 1.7 4.3 3.9" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <circle cx="13.8" cy="8" r="1.9" stroke="currentColor" strokeWidth="1.35" />
        <path d="M13.2 11.9c1.8.2 3.3 1.6 3.3 3.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Scalable Teams",
    widthClass: "lg:w-[90%] lg:ml-auto",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="size-[16px] text-[#3f3f46]" aria-hidden="true">
        <ellipse cx="9.2" cy="5.6" rx="4.7" ry="2.1" stroke="currentColor" strokeWidth="1.4" />
        <path d="M4.5 5.6v4.1c0 1.15 2.1 2.1 4.7 2.1s4.7-.95 4.7-2.1V5.6" stroke="currentColor" strokeWidth="1.4" />
        <path d="M4.5 9.7v4.1c0 1.15 2.1 2.1 4.7 2.1 1 0 1.9-.15 2.65-.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M14.8 12.2v3.6M13 14h3.6" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Confidential & Secure",
    widthClass: "lg:w-[98%] lg:ml-auto",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="size-[16px] text-[#3f3f46]" aria-hidden="true">
        <rect x="4.5" y="8.8" width="11" height="7.7" rx="2.2" stroke="currentColor" strokeWidth="1.45" />
        <path d="M7.1 8.8V6.7a2.9 2.9 0 0 1 5.8 0v2.1" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      </svg>
    ),
  },
];

/* -------------------------------------------------------------------------- */
/*  2. "A Smarter Process, Built for Intelligent Results."                    */
/* -------------------------------------------------------------------------- */

const PROCESS_CARDS: { title: string; description: string; iconSrc: string }[] = [
  {
    title: "Discover",
    description: "Understand your goals and explore opportunities",
    iconSrc: "/images/ai-services/Discover.svg",
  },
  {
    title: "Design",
    description: "Create a solution blueprint and roadmap",
    iconSrc: "/images/ai-services/Design.svg",
  },
  {
    title: "Build",
    description: "Develop, test and iterate with your feedback",
    iconSrc: "/images/ai-services/Build.svg",
  },
  {
    title: "Deploy",
    description: "Launch and integrate into your environment",
    iconSrc: "/images/ai-services/Deploy.svg",
  },
  {
    title: "Optimize",
    description: "Monitor, improve and scale for more impact",
    iconSrc: "/images/ai-services/Optimize.svg",
  },
];

/* -------------------------------------------------------------------------- */
/*  3. "Works with the tools you already use." Brand Logos                    */
/* -------------------------------------------------------------------------- */

const ROW_ONE_TOOLS = [
  { name: "Notion", src: "/images/ai-services/tools/notion.svg" },
  { name: "Google Calendar", src: "/images/ai-services/tools/google-Calendar.svg" },
  { name: "Microsoft Teams", src: "/images/ai-services/tools/Microsoft-Teams.svg" },
  { name: "Slack", src: "/images/ai-services/tools/slack.svg" },
  { name: "Gmail", src: "/images/ai-services/tools/gmail.svg" },
];

const ROW_TWO_TOOLS = [
  { name: "Salesforce", src: "/images/ai-services/tools/Salesforce.svg" },
  { name: "HubSpot", src: "/images/ai-services/tools/HubSpot.svg" },
  { name: "Zendesk", src: "/images/ai-services/tools/z-icon.svg" },
  { name: "Jira", src: "/images/ai-services/tools/jira.svg" },
  { name: "Stripe", src: "/images/ai-services/tools/stripe.svg" },
];

export function AiServicesLowerSections() {
  return (
    <>
      {/* Section 1: Your AI Growth Partner Banner */}
      <section
        aria-labelledby="ai-growth-partner-heading"
        className="w-full bg-[#f7f7f9] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="relative overflow-hidden rounded-[22px] shadow-[0_22px_60px_-22px_rgba(17,17,17,0.14)]">
            {/* Banner backdrop: clean sky-blue left behind text, rich coral-orange right behind pills */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden bg-[#82caf5]"
            >
              <div
                className="animate-liquid-bg absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(115deg, #74c4f4 0%, #9cd4f7 32%, #cadfed 48%, #f0a774 72%, #e6662c 100%)",
                }}
              />
              {/* Left airy sky-blue current */}
              <div
                className="animate-liquid-a absolute -left-[10%] -top-[18%] h-[115%] w-[62%] rounded-full opacity-95 blur-[40px]"
                style={{
                  background:
                    "radial-gradient(ellipse at 35% 40%, #6ac0f3 0%, #9ad6f8 50%, rgba(154,214,248,0) 100%)",
                }}
              />
              {/* Bottom-left soft warm cream/mist */}
              <div
                className="animate-liquid-c absolute -bottom-[22%] -left-[6%] h-[58%] w-[48%] rounded-full blur-[38px]"
                style={{
                  background:
                    "radial-gradient(ellipse at 40% 60%, #f1dcc9 0%, rgba(241,220,201,0) 75%)",
                }}
              />
              {/* Center-right rich coral bloom behind the pills */}
              <div
                className="animate-liquid-b absolute left-[38%] -top-[18%] h-[90%] w-[46%] rounded-full opacity-90 blur-[42px]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, #d95224 0%, #ee7c40 46%, rgba(238,124,64,0) 100%)",
                }}
              />
              {/* Bottom-right vibrant terracotta-orange bloom */}
              <div
                className="animate-liquid-a absolute -bottom-[24%] right-[-4%] h-[96%] w-[56%] rounded-full opacity-95 blur-[42px]"
                style={{
                  background:
                    "radial-gradient(circle at 55% 55%, #dc4a1c 0%, #ef7b3c 48%, #f9be84 78%, rgba(249,190,132,0) 100%)",
                }}
              />
              {/* Top-right sky-blue pocket */}
              <div
                className="animate-liquid-b absolute -right-[8%] -top-[18%] h-[56%] w-[36%] rounded-full opacity-85 blur-[36px]"
                style={{
                  background:
                    "radial-gradient(circle, #7bc8f5 0%, #b3e0fa 55%, rgba(179,224,250,0) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 px-7 py-10 sm:px-12 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-14">
              {/* Left Content */}
              <div className="lg:col-span-6">
                <h2 id="ai-growth-partner-heading" className="text-[#111111]">
                  <span className="block text-[30px] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[36px] xl:text-[42px]">
                    Your AI Growth Partner,
                  </span>
                  <span className="font-serif-italic mt-1.5 block text-[34px] font-normal leading-[1.12] sm:text-[40px] xl:text-[46px]">
                    Built to Scale With You.
                  </span>
                </h2>
                <p className="mt-5 max-w-[390px] text-[14.5px] font-normal leading-[1.6] text-[#3a3f47]">
                  We help agencies and businesses build, deploy, and scale
                  custom AI solutions without expanding their in-house teams.
                </p>
                <div className="mt-7">
                  <ActionPill
                    href="/contact"
                    className="h-[46px] px-[24px] text-[14px]"
                  >
                    Talk to Our AI Experts
                  </ActionPill>
                </div>
              </div>

              {/* Right Staggered Feature Pills (flush right, stepped left) */}
              <div className="flex flex-col gap-3.5 lg:col-span-6">
                {PARTNER_PILLS.map((pill, idx) => (
                  <motion.div
                    key={pill.label}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex min-h-[54px] items-center gap-3 rounded-[16px] bg-white px-4 py-3 ring-[4px] ring-white/35 shadow-[0_14px_32px_-12px_rgba(17,17,17,0.16)] transition-transform duration-200 hover:-translate-y-0.5 sm:h-[60px] sm:gap-3.5 sm:rounded-[18px] sm:px-5 ${pill.widthClass}`}
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7]">
                      {pill.icon}
                    </span>
                    <span className="text-[14px] font-medium text-[#18181b]">
                      {pill.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: A Smarter Process, Built for Intelligent Results. */}
      <section
        aria-labelledby="ai-process-heading"
        className="w-full bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="mx-auto max-w-[660px] text-center">
            <h2 id="ai-process-heading" className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[40px] xl:text-[44px]">
                A Smarter Process,
              </span>
              <span className="font-serif-italic mt-0.5 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
                Built for Intelligent Results.
              </span>
            </h2>
            <p className="mt-4 text-[14.5px] font-normal leading-[1.65] text-[#6b6b6b] md:text-[15.5px]">
              From discovery to deployment, we follow a structured approach to
              build, integrate, and scale AI solutions that deliver measurable
              business impact.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col rounded-[16px] border border-black/[0.07] bg-white p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_-14px_rgba(17,17,17,0.12)]"
              >
                {/* Atmospheric Blurred Header Visual */}
                <div className="relative flex h-[112px] w-full items-center justify-center overflow-hidden rounded-[12px]">
                  <AtmosphericBokehBackdrop activeIndex={idx} variant="rich" />
                  {/* Figma 3D glassmorphic SVG icon */}
                  <img
                    src={card.iconSrc}
                    alt={card.title}
                    className="relative z-10 size-[72px] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col px-2 pb-2.5 pt-4">
                  <h3 className="text-[15px] font-bold text-[#111111]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] font-normal leading-[1.55] text-[#6b6b6b]">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Works with the tools you already use. */}
      <section
        aria-labelledby="ai-integrations-heading"
        className="w-full bg-white pb-24 pt-6 lg:pb-32 lg:pt-10"
      >
        <div className="mx-auto max-w-[1160px] px-6 text-center">
          <h2 id="ai-integrations-heading" className="text-[#111111]">
            <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[40px] xl:text-[44px]">
              Works with the tools
            </span>
            <span className="font-serif-italic mt-0.5 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
              you already use.
            </span>
          </h2>

          {/* Dual-row scrolling tool marquee */}
          <div className="relative mt-11 overflow-hidden">
            {/* Soft horizontal edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-24"
            />

            {/* Row 1 */}
            <div className="flex w-max animate-marquee gap-4 py-2">
              {[...ROW_ONE_TOOLS, ...ROW_ONE_TOOLS, ...ROW_ONE_TOOLS, ...ROW_ONE_TOOLS].map(
                (tool, idx) => (
                  <div
                    key={`r1-${tool.name}-${idx}`}
                    className="flex h-[68px] w-[160px] shrink-0 items-center justify-center rounded-[12px] border border-black/[0.03] bg-[#f7f7f9] px-5 transition-colors duration-200 hover:bg-[#f0f0f4]"
                  >
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="max-h-[30px] max-w-[104px] w-auto object-contain"
                    />
                  </div>
                )
              )}
            </div>

            {/* Row 2 (reverse direction) */}
            <div className="mt-3 flex w-max animate-marquee-reverse gap-4 py-2">
              {[...ROW_TWO_TOOLS, ...ROW_TWO_TOOLS, ...ROW_TWO_TOOLS, ...ROW_TWO_TOOLS].map(
                (tool, idx) => (
                  <div
                    key={`r2-${tool.name}-${idx}`}
                    className="flex h-[68px] w-[160px] shrink-0 items-center justify-center rounded-[12px] border border-black/[0.03] bg-[#f7f7f9] px-5 transition-colors duration-200 hover:bg-[#f0f0f4]"
                  >
                    <img
                      src={tool.src}
                      alt={tool.name}
                      className="max-h-[30px] max-w-[104px] w-auto object-contain"
                    />
                  </div>
                )
              )}
            </div>
          </div>

          <div className="mt-10">
            <ActionPill
              href="/contact"
              className="h-[44px] px-[24px] text-[14px]"
            >
              View All Integrations
            </ActionPill>
          </div>
        </div>
      </section>
    </>
  );
}

