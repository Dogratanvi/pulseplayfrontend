"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useAllActiveAdvisers } from "@/apollo/actions";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { ActionPill } from "@/components/home/ActionPill";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { FALLBACK_ADVISORS } from "@/lib/advisors";
import { buildCdnUrl, stripHtml } from "@/lib/media";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AdvisorsListingClient() {
  const { data } = useAllActiveAdvisers();
  const reduceMotion = useReducedMotion();

  const advisors = useMemo(() => {
    const remote = (data?.getAllActiveAdviser ?? []).filter(
      (a) => a && a.status !== false && a.name?.trim() && a.slug?.trim()
    );
    return remote.length > 0 ? remote : FALLBACK_ADVISORS;
  }, [data]);

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* Centered Hero */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-4 px-6 pb-12 pt-10 text-center md:px-10 md:pb-16 md:pt-14">
        <span className="inline-flex items-center rounded-full border border-black/[0.06] bg-white/90 px-4 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#333333] uppercase shadow-[0_3px_12px_rgba(0,0,0,0.05)] backdrop-blur-sm">
          Global Advisors
        </span>
        <h1 className="max-w-[820px] text-[#111111]">
          <span className="block text-[36px] font-bold leading-[1.14] tracking-[-0.02em] md:text-[50px] xl:text-[58px]">
            Advisors &amp; Mentors
          </span>
          <span className="font-serif-italic mt-1 block text-[38px] font-normal leading-[1.14] md:text-[52px] xl:text-[58px]">
            Steering Global Strategy.
          </span>
        </h1>
        <p className="max-w-[680px] text-[15px] font-normal leading-[25px] text-[#6f6f6f] md:text-[16.5px] md:leading-[28px]">
          PulsePlay Digital&apos;s global advisors and mentors guide our team on
          global expansion, digital platforms, AI innovation, and enterprise
          technology offerings for our clients.
        </p>
      </section>

      {/* Advisors Showcase */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 md:px-10 md:pb-24">
        {advisors.length === 1 ? (
          /* Featured editorial layout when a single advisor is active */
          advisors.map((advisor) => {
            const imgSrc = buildCdnUrl(advisor.avatar);
            const excerpt = stripHtml(advisor.about);

            return (
              <motion.article
                key={advisor.slug}
                initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="group grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[26px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_18px_48px_-24px_rgba(17,17,17,0.12)] backdrop-blur-sm md:p-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12"
              >
                <Link
                  href={`/about-us/advisors/${advisor.slug}`}
                  className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[20px] bg-[#f4f2ef]"
                >
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={advisor.name}
                      className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#ece7df] to-[#dcd5c9] text-[48px] font-bold text-[#111111]/30">
                      {advisor.name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                  />
                </Link>

                <div className="flex flex-col items-start gap-4">
                  <span className="inline-flex items-center rounded-full border border-black/[0.08] bg-[#FAF4EE] px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#5c5f66] uppercase">
                    Advisory Board
                  </span>

                  <div>
                    <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] md:text-[38px]">
                      {advisor.name}
                    </h2>
                    {advisor.designation && (
                      <p className="mt-2 text-[15px] font-semibold leading-[1.45] text-[#555860] md:text-[16.5px]">
                        {advisor.designation}
                      </p>
                    )}
                  </div>

                  {excerpt && (
                    <p className="line-clamp-5 text-[15px] leading-[26px] text-[#5c5f66] md:text-[15.5px] md:leading-[27px]">
                      {excerpt}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <ActionPill href={`/about-us/advisors/${advisor.slug}`}>
                      View Profile
                    </ActionPill>

                    {advisor.social?.linkedin && (
                      <a
                        href={advisor.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-[48px] items-center gap-2 rounded-full border border-black/[0.1] bg-white px-5 text-[14px] font-semibold text-[#111111] transition hover:border-black/25 hover:bg-[#faf9f7]"
                      >
                        <svg
                          className="size-4 text-[#0A66C2]"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                        </svg>
                        <span>LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advisors.map((advisor, idx) => {
              const imgSrc = buildCdnUrl(advisor.avatar);
              const isBeige = idx % 2 === 1;
              return (
                <motion.div
                  key={advisor.slug}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: EASE_OUT }}
                >
                  <Link
                    href={`/about-us/advisors/${advisor.slug}`}
                    className={`group flex h-full flex-col overflow-hidden rounded-[22px] p-4 shadow-[0_12px_36px_-18px_rgba(17,17,17,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-18px_rgba(17,17,17,0.18)] ${
                      isBeige
                        ? "border border-[#E8DCCE] bg-[#F7EFE6]"
                        : "border border-black/[0.06] bg-white"
                    }`}
                  >
                    <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[16px]">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={advisor.name}
                          className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#ece7df] to-[#dcd5c9] text-[36px] font-bold text-[#111111]/30">
                          {advisor.name.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                        <h2 className="text-[20px] font-bold leading-[1.2]">
                          {advisor.name}
                        </h2>
                        {advisor.designation && (
                          <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.4] text-white/85">
                            {advisor.designation}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between px-1 pb-1">
                      <span className="text-[13px] font-semibold text-[#111111]">
                        View Profile
                      </span>
                      <FaArrowRight className="size-3.5 text-[#111111]" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

