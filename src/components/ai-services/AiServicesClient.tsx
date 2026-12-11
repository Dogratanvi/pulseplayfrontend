"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import {
  AiServiceVisualCard,
  AtmosphericBokehBackdrop,
} from "./AiServiceVisualCards";
import { AiServicesLowerSections } from "./AiServicesLowerSections";

export interface AiServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

const AI_SERVICES: AiServiceItem[] = [
  {
    id: "ai-agents-copilots",
    title: "AI Agents & Copilots",
    description:
      "Deliver intelligent AI solutions to your clients without the cost and complexity of building an in-house AI team. We design, develop, and support AI agents that fit real business needs.",
    href: "/ai-services/ai-agents-copilots",
  },
  {
    id: "business-process-automation",
    title: "Business Process Automation",
    description:
      "Reduce repetitive work, simplify hand-offs and connect business operations with reliable automation—delivered through your agency.",
    href: "/ai-services/business-process-automation",
  },
  {
    id: "ai-chatbots-virtual-assistants",
    title: "AI Chatbots & Virtual Assistants",
    description:
      "Help your clients respond faster, guide website visitors and manage common enquiries with conversational AI built around their business.",
    href: "/ai-services/ai-chatbots-virtual-assistants",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    description:
      "Deliver connected workflows that move information between apps, trigger actions and reduce manual effort—without adding in-house development overhead.",
    href: "/ai-services/workflow-automation",
  },
  {
    id: "rag-knowledge-assistants",
    title: "RAG & Knowledge Assistants",
    description:
      "Help your clients make documents, policies and product information easier to search through AI-powered knowledge experiences.",
    href: "/ai-services/rag-knowledge-assistants",
  },
  {
    id: "ai-integrations-api-automation",
    title: "AI Integrations & API Automation",
    description:
      "Bring AI capabilities into websites, applications and business systems through practical API integrations and automated workflows.",
    href: "/ai-services/ai-integrations-api-automation",
  },
];

export function AiServicesClient() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const updateActiveFromScroll = () => {
      const viewportAnchor = window.innerHeight * 0.45;
      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - viewportAnchor);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToService = (index: number) => {
    const target = itemRefs.current[index];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    setActiveIndex(index);
  };

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      {/* Soft ambient pastel radial glow */}
      <AmbientPastelBg />

      {/* Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1160px] flex-col items-center px-6 pb-16 pt-12 text-center md:pt-16 lg:pb-24 lg:pt-20">
        <span className="rounded-full border border-black/[0.08] bg-[#f5f5f7]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.9px] text-[#222222] uppercase backdrop-blur-sm">
          AI SERVICES
        </span>

        <h1 className="mt-5 text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[52px] xl:text-[62px]">
            Intelligence That Works,
          </span>
          <span className="font-serif-italic mt-1 block text-[42px] font-normal leading-[1.12] md:text-[56px] xl:text-[66px]">
            Innovation That Scales.
          </span>
        </h1>

        <p className="mt-5 max-w-[660px] text-[15px] font-normal leading-[1.7] text-[#6b6b6b] md:text-[17px]">
          We build intelligent AI agents, automate complex workflows, and
          develop custom AI-powered software that helps businesses operate
          smarter, innovate faster, and achieve measurable growth.
        </p>

        <div className="mt-7">
          <ActionPill
            href="/contact"
            className="h-[46px] px-[26px] text-[15px]"
          >
            Talk to Our AI Experts
          </ActionPill>
        </div>

        {/* Hero Atmospheric Visual Frame (aligned flush with AI Services container) */}
        <div className="relative mt-12 w-full overflow-hidden rounded-[28px] shadow-[0_28px_80px_-24px_rgba(17,17,17,0.16)] md:mt-16">
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:h-[520px] xl:h-[560px]">
            <AtmosphericBokehBackdrop activeIndex={0} />
            {/* Signature crisp inner white frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[16px] rounded-[20px] border-[1.5px] border-white/60 sm:inset-[26px] md:inset-[34px]"
            />
          </div>
        </div>
      </section>

      {/* Aveno-style Sticky Scroll AI Services Showcase */}
      <section
        aria-label="AI Services"
        className="relative z-10 mx-auto max-w-[1160px] px-6 py-12 lg:py-24"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Left Column: Scrolling Service Narrative Blocks */}
          <div className="flex flex-col gap-16 lg:col-span-5 lg:gap-0">
            {AI_SERVICES.map((service, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`scroll-mt-32 transition-opacity duration-500 lg:flex lg:min-h-[66vh] lg:flex-col lg:justify-center lg:py-16 ${
                    isActive
                      ? "lg:opacity-100"
                      : "lg:cursor-pointer lg:opacity-35 lg:hover:opacity-70"
                  }`}
                >
                  <div className="max-w-[400px]">
                    <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111] md:text-[34px]">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-[15px] font-normal leading-[1.68] text-[#666666]">
                      {service.description}
                    </p>
                    <div className="mt-7">
                      <ActionPill
                        href={service.href}
                        className="h-[44px] px-[22px] text-[14px]"
                      >
                        Explore More
                      </ActionPill>
                    </div>
                  </div>

                  {/* Mobile / Tablet inline visual card */}
                  <div className="relative mt-8 overflow-hidden rounded-[22px] p-4 shadow-[0_18px_45px_-16px_rgba(17,17,17,0.16)] sm:p-10 lg:hidden">
                    <AtmosphericBokehBackdrop activeIndex={idx} />
                    <div className="relative z-10 flex items-center justify-center py-2 sm:py-4">
                      <AiServiceVisualCard index={idx} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Visual Stage (exact Aveno Ops sticky behavior) */}
          <div className="hidden lg:sticky lg:top-[116px] lg:col-span-7 lg:block">
            <div className="relative flex h-[580px] w-full items-center justify-center overflow-hidden rounded-[28px] p-8 shadow-[0_24px_65px_-20px_rgba(17,17,17,0.18)] xl:h-[630px] xl:p-12">
              <AtmosphericBokehBackdrop activeIndex={activeIndex} />

              {/* Animated Floating UI Card */}
              <div className="relative z-10 flex w-full items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 20, scale: 0.96, filter: "blur(4px)" }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -18, scale: 0.96, filter: "blur(4px)" }
                    }
                    transition={{
                      duration: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex w-full justify-center"
                  >
                    <AiServiceVisualCard index={activeIndex} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Subtle Interactive Step Progress Dots */}
              <div
                aria-label="Service showcase progress"
                className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/40 bg-white/30 px-3 py-1.5 backdrop-blur-md"
              >
                {AI_SERVICES.map((svc, i) => (
                  <button
                    key={svc.id}
                    type="button"
                    aria-label={`Jump to ${svc.title}`}
                    onClick={() => scrollToService(i)}
                    className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${
                      activeIndex === i
                        ? "w-5 bg-[#111111]"
                        : "w-[6px] bg-white/80 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AiServicesLowerSections />
    </div>
  );
}

