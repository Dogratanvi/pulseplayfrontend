"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ActionPill } from "@/components/home/ActionPill";
import { HomeFaqSection } from "@/components/home/ContactAndFaqSection";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import {
  PODCAST_CATEGORIES,
  PODCAST_EPISODES,
  type PodcastCategory,
} from "./podcastData";

/**
 * Interactive Podcast listing page featuring category filter pills,
 * soft blue-tinted episode rows with Spotify embeds and YouTube links,
 * and a stacked FAQ section.
 */
export function PodcastClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<PodcastCategory>("All");
  const reduceMotion = useReducedMotion();

  const filteredEpisodes = useMemo(() => {
    if (selectedCategory === "All") return PODCAST_EPISODES;
    return PODCAST_EPISODES.filter((episode) =>
      episode.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[20px] px-6 pb-8 pt-10 text-center md:px-10 md:pt-14">
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            The People Who Build Communities,

          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            The Stories Behind Them.

          </span>
        </h1>
        <p className="max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Discover conversations with community founders, owners, leaders and changemakers as they share their experiences, challenges, ideas and lessons from building thriving communities. Real people, honest perspectives and insights worth sharing.
        </p>
      </section>

      {/* Episode List */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-2 md:px-10">
        {/* Sticky Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Podcast Categories"
          className="sticky top-[78px] z-30 mx-auto mb-8 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-black/[0.07] bg-white/95 px-4 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.06)] backdrop-blur-md md:top-[96px] xl:top-[104px]"
        >
          {PODCAST_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-medium tracking-[0.3px] transition ${isActive
                  ? "bg-[#111111] text-white shadow-xs"
                  : "border border-[#e2dcd0] bg-white/85 text-[#4a4a4a] hover:bg-[#f4f1ea]"
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <motion.div
          layout={!reduceMotion}
          className="flex flex-col gap-5"
        >
          <AnimatePresence mode={reduceMotion ? "sync" : "popLayout"}>
            {filteredEpisodes.map((item) => (
              <motion.article
                key={item.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                }
                className="rounded-[16px] border border-[#dce6f7] bg-gradient-to-r from-[#eef4fc] via-[#f3f6fc] to-[#ebf2fc] px-6 py-5 shadow-[0_6px_22px_-12px_rgba(24,72,152,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-14px_rgba(24,72,152,0.18)]"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-6">
                  {/* Left Column: Speaker Info */}
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.avatar}
                      alt={item.speakerName}
                      loading="lazy"
                      className="size-[58px] shrink-0 rounded-full border-2 border-white object-cover shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <a
                        href={item.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-[14px] font-semibold text-[#2563eb] hover:underline"
                      >
                        {item.speakerName}
                      </a>
                      <p className="text-[12px] font-medium text-[#3a3a3a]">
                        {item.role}
                      </p>
                      <p className="text-[11.5px] text-[#5c5c5c]">
                        {item.company}
                      </p>
                      <p className="mt-1.5 text-[12px] font-medium leading-[1.4] text-[#222222]">
                        {item.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Vertical Divider */}
                  <div
                    aria-hidden="true"
                    className="hidden h-[96px] w-px shrink-0 bg-black/[0.08] lg:block"
                  />

                  {/* Middle Column: Spotify Embed Player */}
                  <div className="w-full shrink-0 overflow-hidden rounded-[12px] bg-[#ececec] lg:w-[340px] xl:w-[380px]">
                    <iframe
                      src={item.spotifyEmbedUrl}
                      width="100%"
                      height="152"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      title={`${item.speakerName} - Spotify Episode`}
                      className="block w-full border-0"
                    />
                  </div>

                  {/* Right Column: Watch Episode CTA */}
                  <div className="shrink-0 lg:pl-2">
                    <a
                      href={item.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-black/[0.1] bg-white px-6 py-2.5 text-[13px] font-semibold text-[#111111] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                    >
                      Watch Episode
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More CTA */}
        <div className="mt-12 flex justify-center">
          <ActionPill
            href="https://thrivingcommunities.in/podcast/"
            external
            className="px-8"
          >
            View More
          </ActionPill>
        </div>
      </section>

      {/* Stacked FAQ Section */}
      <div className="relative z-10 border-t border-black/[0.06] bg-white pt-10">
        <HomeFaqSection />
      </div>
    </div>
  );
}

