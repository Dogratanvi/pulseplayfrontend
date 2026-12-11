"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { AtmosphericBokehBackdrop } from "./AiServiceVisualCards";
import {
  DiagramCustomAgent,
  DiagramMultiAgent,
  DiagramTeamCopilots,
  DiagramToolIntegration,
} from "./AiAgentsDeliverableVisuals";
import { AiAgentsProcessVisual } from "./AiAgentsProcessVisuals";

export interface AiServiceStat {
  value: string;
  suffix?: string;
  label: string;
}

export interface AiServiceDeliverable {
  title: string;
  description: string;
  visual?: ReactNode;
}

export interface AiServiceProcessStep {
  title: string;
  description: string;
  visual?: ReactNode;
}

export interface AiServiceDetailConfig {
  badge: string;
  heroTitleBold: string;
  heroTitleItalic: string;
  heroDescription: string;
  heroCtaLabel?: string;
  heroImage?: string;
  heroImageAlt?: string;
  stats: AiServiceStat[];
  deliverablesHeadingBold?: string;
  deliverablesHeadingItalic: string;
  deliverablesSubtitle: string;
  deliverables: AiServiceDeliverable[];
  processHeadingBold?: string;
  processHeadingItalic?: string;
  processSubtitle: string;
  processSteps: AiServiceProcessStep[];
}

const DEFAULT_DELIVERABLE_VISUALS = [
  <DiagramCustomAgent key="d0" />,
  <DiagramTeamCopilots key="d1" />,
  <DiagramMultiAgent key="d2" />,
  <DiagramToolIntegration key="d3" />,
];

export function AiServiceDetailTemplate({
  config,
}: {
  config: AiServiceDetailConfig;
}) {
  return (
    <div className="relative w-full overflow-x-clip bg-white">
      {/* Ambient pastel radial glow */}
      <AmbientPastelBg />

      {/* Section 1: Hero + 3 KPI Cards */}
      <section className="relative z-10 mx-auto max-w-[1160px] px-6 pb-16 pt-12 md:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full border border-black/[0.08] bg-[#f4f4f6]/90 px-3.5 py-1.5 text-[10.5px] font-semibold tracking-[0.8px] text-[#222222] uppercase backdrop-blur-sm">
              {config.badge}
            </span>

            <h1 className="mt-5 text-[#111111]">
              <span className="block text-[36px] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[44px] xl:text-[48px]">
                {config.heroTitleBold}
              </span>
              <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.12] sm:text-[48px] xl:text-[52px]">
                {config.heroTitleItalic}
              </span>
            </h1>

            <p className="mt-5 max-w-[500px] text-[15px] font-normal leading-[1.68] text-[#666666]">
              {config.heroDescription}
            </p>

            <div className="mt-7">
              <ActionPill
                href="/contact"
                className="h-[46px] px-[24px] text-[14.5px]"
              >
                {config.heroCtaLabel ?? "Book a Strategy Call"}
              </ActionPill>
            </div>
          </div>

          {/* Right Framed Artwork */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[24px] border-[7px] border-white bg-white shadow-[0_24px_65px_-22px_rgba(17,17,17,0.16)]">
              <img
                src={config.heroImage ?? "/images/ai-services/ai-agents-hero.png"}
                alt={config.heroImageAlt ?? config.heroTitleBold}
                className="aspect-[16/11] w-full rounded-[17px] object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 3 KPI Stat Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:mt-16">
          {config.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[20px] border border-black/[0.05] bg-white/95 px-7 py-6 shadow-[0_14px_38px_-18px_rgba(17,17,17,0.1)] backdrop-blur-sm"
            >
              <div className="flex items-baseline text-[#111111]">
                <span className="text-[38px] font-bold leading-none tracking-[-0.03em] sm:text-[42px]">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="font-serif-italic ml-0.5 text-[40px] font-normal leading-none sm:text-[44px]">
                    {stat.suffix}
                  </span>
                )}
              </div>
              <p className="font-serif-italic mt-3 text-[15px] text-[#555555]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 2: Engineered Deliverables */}
      <section
        aria-labelledby="deliverables-heading"
        className="relative z-10 mx-auto max-w-[1160px] px-6 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[680px] text-center">
          <h2 id="deliverables-heading" className="text-[#111111]">
            <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[40px] xl:text-[44px]">
              {config.deliverablesHeadingBold ?? "Engineered Deliverables for"}
            </span>
            <span className="font-serif-italic mt-0.5 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
              {config.deliverablesHeadingItalic}
            </span>
          </h2>
          <p className="mt-4 text-[14.5px] font-normal leading-[1.65] text-[#6b6b6b] md:text-[15.5px]">
            {config.deliverablesSubtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {config.deliverables.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: (idx % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col rounded-[22px] border border-black/[0.07] bg-white p-5 shadow-[0_6px_26px_-14px_rgba(17,17,17,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(17,17,17,0.12)] sm:p-6"
            >
              {item.visual ??
                DEFAULT_DELIVERABLE_VISUALS[
                  idx % DEFAULT_DELIVERABLE_VISUALS.length
                ]}
              <div className="mt-5 px-1">
                <h3 className="text-[19px] font-bold leading-[1.25] tracking-[-0.01em] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] font-normal leading-[1.65] text-[#6b6b6b]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Section 3: How We Make It Happen / Delivery Approach */}
      <section
        aria-labelledby="how-we-make-it-happen-heading"
        className="relative z-10 mx-auto max-w-[1160px] px-6 pb-24 pt-10 lg:pb-32"
      >
        <div className="mx-auto max-w-[700px] text-center">
          <h2 id="how-we-make-it-happen-heading" className="text-[#111111]">
            <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[40px] xl:text-[44px]">
              {config.processHeadingBold ?? "How We Make It Happen,"}
            </span>
            <span className="font-serif-italic mt-0.5 block text-[34px] font-normal leading-[1.15] md:text-[42px] xl:text-[46px]">
              {config.processHeadingItalic ?? "From Ideas to Impact."}
            </span>
          </h2>
          <p className="mt-4 text-[14.5px] font-normal leading-[1.65] text-[#6b6b6b] md:text-[15.5px]">
            {config.processSubtitle}
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-6">
          {config.processSteps.map((step, idx) => {
            const visualFirst = idx % 2 === 0;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[20px] border border-black/[0.07] bg-white p-5 shadow-[0_6px_26px_-16px_rgba(17,17,17,0.08)] sm:p-7"
              >
                <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 lg:gap-10">
                  {/* Animated Visual Block */}
                  <div
                    className={`relative flex min-h-[250px] w-full items-center justify-center overflow-hidden rounded-[14px] p-4 sm:min-h-[300px] sm:p-7 md:col-span-6 ${
                      visualFirst ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <AtmosphericBokehBackdrop activeIndex={idx} />
                    <div className="relative z-10 flex w-full items-center justify-center">
                      {step.visual ?? <AiAgentsProcessVisual index={idx} />}
                    </div>
                  </div>

                  {/* Text Block */}
                  <div
                    className={`md:col-span-6 ${
                      visualFirst
                        ? "md:order-2 md:pl-4 lg:pl-6"
                        : "md:order-1 md:pr-4 lg:pr-6"
                    }`}
                  >
                    <h3 className="max-w-[360px] text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111111] md:text-[26px]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[400px] text-[14.5px] font-normal leading-[1.65] text-[#6b6b6b]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

