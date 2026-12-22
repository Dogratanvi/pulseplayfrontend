"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useAdviserBySlug } from "@/apollo/actions";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { ActionPill } from "@/components/home/ActionPill";
import { FaArrowLeft } from "@/components/shared/FaArrow";
import { findFallbackAdvisorBySlug } from "@/lib/advisors";
import { buildCdnUrl, extractYouTubeId } from "@/lib/media";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AdvisorDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useAdviserBySlug(slug);
  const reduceMotion = useReducedMotion();
  const [playVideo, setPlayVideo] = useState(false);

  const advisor =
    data?.getAdviserActiveBySlug ?? findFallbackAdvisorBySlug(slug);

  if (loading && !advisor) {
    return (
      <div className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden bg-white">
        <AmbientPastelBg />
        <span className="relative z-10 size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!advisor) {
    return (
      <div className="relative flex min-h-[60vh] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-white px-6 text-center">
        <AmbientPastelBg />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h1 className="text-[32px] font-bold text-[#111111]">
            Advisor Not Found
          </h1>
          <p className="max-w-[440px] text-[15px] text-[#6f6f6f]">
            We couldn&apos;t find the advisor profile you&apos;re looking for.
          </p>
          <ActionPill href="/about-us/advisors">Back to Advisors</ActionPill>
        </div>
      </div>
    );
  }

  const imgSrc = buildCdnUrl(advisor.avatar);
  const videoUrl = advisor.videoUrl?.trim() || "";
  const ytId = videoUrl ? extractYouTubeId(videoUrl) : null;
  const social = advisor.social;

  const socialLinks = [
    { label: "LinkedIn", href: social?.linkedin?.trim() },
    { label: "Twitter / X", href: social?.twitter?.trim() },
    { label: "Instagram", href: social?.instagram?.trim() },
    { label: "Facebook", href: social?.facebook?.trim() },
    { label: "YouTube", href: social?.youtube?.trim() },
    { label: "Medium", href: social?.medium?.trim() },
    { label: "Portfolio", href: social?.portfolio?.trim() },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-8 md:px-10 md:pb-24 md:pt-12">
        {/* Back Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/about-us/advisors"
            className="group inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/90 px-4 py-2 text-[13px] font-semibold text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition hover:border-black/20"
          >
            <FaArrowLeft className="size-3" />
            <span>All Advisors</span>
          </Link>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[400px_1fr] lg:gap-14 xl:grid-cols-[440px_1fr] xl:gap-16">
          {/* Left Sticky Portrait & Social Card */}
          <motion.aside
            initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:sticky lg:top-[110px]"
          >
            <div className="overflow-hidden rounded-[22px] border border-black/[0.06] bg-white p-3.5 shadow-[0_18px_48px_-20px_rgba(17,17,17,0.16)]">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[16px]">
                {imgSrc ? (
                  <img
                    src={imgSrc}
                    alt={advisor.name}
                    className="size-full object-cover object-top"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#ece7df] to-[#dcd5c9] text-[48px] font-bold text-[#111111]/30">
                    {advisor.name.slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 px-1 pb-1">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-black/[0.09] bg-[#FAF9F7] px-4 py-2 text-[12.5px] font-semibold text-[#111111] transition hover:border-black/25 hover:bg-white"
                    >
                      {item.label === "LinkedIn" && (
                        <svg
                          className="size-3.5 text-[#0A66C2]"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                        </svg>
                      )}
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>

          {/* Right Bio & Featured Video */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="flex flex-col gap-7"
          >
            <div>
              <span className="inline-flex items-center rounded-full border border-black/[0.08] bg-[#FAF4EE] px-3.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#5c5f66] uppercase">
                Global Advisor
              </span>
              <h1 className="mt-3 text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#111111] md:text-[48px] xl:text-[52px]">
                {advisor.name}
              </h1>
              {advisor.designation && (
                <p className="font-serif-italic mt-2 text-[22px] font-normal leading-[1.3] text-[#45484f] md:text-[26px]">
                  {advisor.designation}
                </p>
              )}
            </div>

            {/* Biography Card (White) */}
            {advisor.about?.trim() && (
              <div className="rounded-[22px] border border-black/[0.06] bg-white/95 px-6 py-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] backdrop-blur-sm md:px-9 md:py-8">
                <h2 className="mb-4 text-[18px] font-bold tracking-[-0.01em] text-[#111111]">
                  About {advisor.name.split(/\s+/)[0]}
                </h2>
                <div
                  className="text-[15px] leading-[1.85] text-[#45484f] md:text-[16px] [&_p+p]:mt-4 [&_p:empty]:hidden [&_strong]:font-semibold [&_strong]:text-[#111111]"
                  dangerouslySetInnerHTML={{ __html: advisor.about }}
                />
              </div>
            )}

            {/* Featured Video / Interview Card (Warm Beige) */}
            {ytId && (
              <div className="rounded-[22px] border border-[#E8DCCE] bg-[#F7EFE6] p-6 shadow-[0_8px_30px_rgba(15,23,42,0.035)] md:p-8">
                <h2 className="mb-4 text-[18px] font-bold tracking-[-0.01em] text-[#111111]">
                  Featured Conversation
                </h2>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#111218] shadow-[0_12px_32px_rgba(15,23,42,0.12)]">
                  {playVideo ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                      title={`Conversation with ${advisor.name}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="size-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayVideo(true)}
                      aria-label={`Play video with ${advisor.name}`}
                      className="group relative flex size-full cursor-pointer items-center justify-center overflow-hidden"
                    >
                      <img
                        src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                        alt={`Watch conversation with ${advisor.name}`}
                        className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/10"
                      />
                      <span className="relative z-10 flex size-16 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-[0_12px_32px_rgba(0,0,0,0.32)] transition-transform duration-200 group-hover:scale-110">
                        <svg
                          className="ml-0.5 size-6"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M8 5.14v14l11-7-11-7z" />
                        </svg>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Direct CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <ActionPill href="/contact">Connect With Our Team</ActionPill>
              <Link
                href="/about-us/advisors"
                className="text-[14px] font-semibold text-[#555860] underline-offset-4 transition hover:text-[#111111] hover:underline"
              >
                Back to Advisors
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

