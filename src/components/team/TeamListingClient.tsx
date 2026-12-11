"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useAllActiveTeamMember } from "@/apollo/actions";
import { TiltCard } from "@/components/home/PremiumMotion";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { compareTeamMembers } from "@/components/home/TeamSection";
import { buildCdnUrl } from "@/lib/media";

const ITEMS_PER_PAGE = 8;

const PAGINATION_COLORS = [
  { bg: "#FFCD05", text: "#111111", glow: "rgba(255, 205, 5, 0.35)" },
  { bg: "#00A651", text: "#FFFFFF", glow: "rgba(0, 166, 81, 0.32)" },
  { bg: "#00A2CE", text: "#FFFFFF", glow: "rgba(0, 162, 206, 0.32)" },
  { bg: "#EE2A7B", text: "#FFFFFF", glow: "rgba(238, 42, 123, 0.32)" },
] as const;

export function TeamListingClient() {
  const { data, loading } = useAllActiveTeamMember();
  const reduceMotion = useReducedMotion();
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef<HTMLElement>(null);

  const members = useMemo(
    () =>
      [...(data?.getAllActiveTeamMember ?? [])]
        .filter((m) => m.slug)
        .sort(compareTeamMembers),
    [data]
  );

  const totalPages = Math.max(1, Math.ceil(members.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedMembers = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return members.slice(start, start + ITEMS_PER_PAGE);
  }, [members, safePage]);

  const goToPage = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(next);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative w-full overflow-hidden bg-white">
      <AmbientPastelBg />

      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[20px] px-6 pb-12 pt-10 text-center md:px-10 md:pt-14">
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            The People Behind the Vision,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            The Minds Behind the Magic.
          </span>
        </h1>
        <p className="max-w-[820px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Meet the strategists, creators, designers, and technologists bringing
          ideas to life. A diverse team united by creativity, innovation, and a
          shared ambition to build what&apos;s next.
        </p>
      </section>

      <section
        ref={gridRef}
        className="relative z-10 mx-auto max-w-[1440px] scroll-mt-[96px] px-6 pb-[110px] pt-4 md:px-10"
      >
        {loading && members.length === 0 ? (
          <div className="flex h-[360px] items-center justify-center">
            <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
          </div>
        ) : members.length === 0 ? (
          <p className="py-20 text-center text-[16px] text-[#6f6f6f]">
            Team profiles will appear here once they are published.
          </p>
        ) : (
          <>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
              {paginatedMembers.map((member, index) => {
                const img = buildCdnUrl(
                  member.memberCover || member.memberAvatar
                );
                const name = member.memberName?.trim() || "Team member";
                return (
                  <motion.li
                    key={member.id}
                    style={{ transformPerspective: 1000 }}
                    initial={
                      reduceMotion
                        ? undefined
                        : { opacity: 0, y: 28, rotateX: 8 }
                    }
                    animate={
                      reduceMotion
                        ? undefined
                        : { opacity: 1, y: 0, rotateX: 0 }
                    }
                    transition={{
                      duration: 0.5,
                      delay: Math.min(index * 0.04, 0.28),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TiltCard className="rounded-[18px] border border-black/[0.06] bg-white/80 p-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.04)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(0,0,0,0.1)]">
                      <Link
                        href={`/team/${member.slug}`}
                        className="group flex flex-col gap-3.5 rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                      >
                        <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[14px] bg-[#f3eee8]">
                          {img && (
                            <img
                              src={img}
                              alt={name}
                              loading="lazy"
                              className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                            />
                          )}
                        </div>
                        <div className="px-1.5 pb-1">
                          <p className="text-[16px] font-semibold leading-[1.3] text-[#111111] md:text-[17px]">
                            {name}
                          </p>
                          {member.memberDesignation && (
                            <p className="mt-1 text-[13px] leading-[1.4] text-[#777777]">
                              {member.memberDesignation}
                            </p>
                          )}
                        </div>
                      </Link>
                    </TiltCard>
                  </motion.li>
                );
              })}
            </ul>

            {totalPages > 1 && (
              <nav
                aria-label="Team pagination"
                className="mt-14 flex flex-col items-center gap-4"
              >
                <div className="relative inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/90 p-2 shadow-[0_12px_36px_rgba(0,0,0,0.06)] backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    aria-label="Previous page"
                    className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium text-[#111111] transition hover:bg-black/[0.05] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    ‹ Prev
                  </button>

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, idx) => {
                      const pageNum = idx + 1;
                      const isActive = pageNum === safePage;
                      const palette =
                        PAGINATION_COLORS[idx % PAGINATION_COLORS.length];
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => goToPage(pageNum)}
                          aria-label={`Page ${pageNum}`}
                          aria-current={isActive ? "page" : undefined}
                          style={
                            isActive
                              ? {
                                backgroundColor: palette.bg,
                                color: palette.text,
                                boxShadow: `0 6px 18px ${palette.glow}`,
                              }
                              : {
                                borderColor: `${palette.bg}66`,
                              }
                          }
                          className={`flex size-10 cursor-pointer items-center justify-center rounded-full border text-[14px] font-semibold transition-all duration-200 hover:-translate-y-0.5 ${isActive
                            ? "scale-105 border-transparent"
                            : "bg-white text-[#111111] hover:shadow-sm"
                            }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    aria-label="Next page"
                    className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13.5px] font-medium text-[#111111] transition hover:bg-black/[0.05] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    Next ›
                  </button>
                </div>

                {/* Four-color PulsePlay progress bar indicator */}
                <div className="flex items-center gap-1.5">
                  {PAGINATION_COLORS.map((c, idx) => (
                    <span
                      key={c.bg}
                      style={{ backgroundColor: c.bg }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${(safePage - 1) % PAGINATION_COLORS.length === idx
                        ? "w-7 opacity-100"
                        : "w-2 opacity-45"
                        }`}
                    />
                  ))}
                </div>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  );
}

