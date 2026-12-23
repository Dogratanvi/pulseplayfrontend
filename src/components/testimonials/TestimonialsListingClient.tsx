"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { usePublicTestimonials } from "@/apollo/actions";
import type { PublicTestimonial } from "@/apollo/queries";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { DEFAULT_FAQS, FaqSection } from "@/components/shared/FaqSection";
import { buildCdnUrl, extractYouTubeId, stripHtml } from "@/lib/media";

const PAGE_SIZE = 10;

export function getTestimonialSlug(item: PublicTestimonial): string {
  return item.slug?.trim() || item.id?.trim() || "";
}

interface Video3DCardProps {
  name: string;
  designation?: string;
  company?: string;
  img: string;
  videoUrl: string;
  index: number;
}

function Video3DCard({
  name,
  designation,
  company,
  img,
  videoUrl,
  index,
}: Video3DCardProps) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const ytId = videoUrl ? extractYouTubeId(videoUrl) : null;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [13, -13]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-13, 13]),
    springConfig
  );
  const imgX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [8, -8]),
    springConfig
  );
  const imgY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [8, -8]),
    springConfig
  );

  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.34), rgba(255,255,255,0.06) 42%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    pointerX.set(relX - 0.5);
    pointerY.set(relY - 0.5);
    glareX.set(relX * 100);
    glareY.set(relY * 100);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const subtitle = designation || company || "";

  return (
    <motion.li
      style={{ perspective: 1100 }}
      initial={
        reduceMotion ? undefined : { opacity: 0, y: 34, rotateX: 12, scale: 0.96 }
      }
      whileInView={
        reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0, scale: 1 }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: (index % 4) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={isPlaying ? undefined : handleMouseMove}
        onMouseLeave={isPlaying ? undefined : handleMouseLeave}
        style={
          reduceMotion || isPlaying
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        whileHover={
          reduceMotion || isPlaying
            ? undefined
            : {
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
              }
        }
        className="group relative aspect-[4/5] w-full rounded-[20px] shadow-[0_14px_36px_rgba(0,0,0,0.09)] transition-shadow duration-300 hover:shadow-[0_28px_60px_rgba(0,0,0,0.22)]"
      >
        {isPlaying ? (
          <div className="relative size-full overflow-hidden rounded-[20px] bg-black ring-1 ring-black/[0.08]">
            {ytId ? (
              <iframe
                src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                title={`${name} testimonial video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full border-0"
              />
            ) : (
              <video
                src={buildCdnUrl(videoUrl)}
                poster={img || undefined}
                controls
                autoPlay
                playsInline
                className="size-full object-cover"
              />
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${name} testimonial video`}
            className="relative block size-full cursor-pointer rounded-[20px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            style={reduceMotion ? undefined : { transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[20px] bg-[#ebe6df] ring-1 ring-black/[0.06]">
              {img ? (
                <motion.img
                  src={img}
                  alt={name}
                  loading="lazy"
                  style={reduceMotion ? undefined : { x: imgX, y: imgY }}
                  className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-gradient-to-br from-[#ece7df] to-[#dcd5c9] text-[42px] font-bold text-[#111111]/30">
                  {name.slice(0, 1).toUpperCase()}
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/85 via-black/42 to-transparent transition-opacity duration-300 group-hover:from-black/92"
              />

              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              )}
            </div>

            <div
              style={reduceMotion ? undefined : { transform: "translateZ(34px)" }}
              className="pointer-events-none absolute right-3.5 top-3.5 flex size-10 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-md transition-transform duration-300 group-hover:scale-110"
            >
              <svg
                className="ml-0.5 size-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </div>

            <div
              style={reduceMotion ? undefined : { transform: "translateZ(38px)" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-5 pt-8 text-left"
            >
              {company && company.toLowerCase() !== name.toLowerCase() && (
                <span className="mb-1.5 inline-block max-w-full truncate rounded-full bg-white/15 px-2.5 py-0.5 text-[10.5px] font-medium text-white/95 backdrop-blur-md">
                  {company}
                </span>
              )}
              <p className="text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] md:text-[17px]">
                {name}
              </p>
              {subtitle && (
                <p className="mt-0.5 line-clamp-2 text-[12px] font-normal leading-[1.35] text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] md:text-[12.5px]">
                  {subtitle}
                </p>
              )}
            </div>
          </button>
        )}
      </motion.div>
    </motion.li>
  );
}

const STICKY_PALETTE = [
  { bg: "#EAE4FF", fold: "#D0C4FA", rotate: -2.0 },
  { bg: "#F7E9D6", fold: "#E5CFAF", rotate: 1.7 },
  { bg: "#DFF1F2", fold: "#BCE0E2", rotate: -1.5 },
  { bg: "#F5E5EC", fold: "#E4C5D4", rotate: 1.9 },
  { bg: "#E9E7DF", fold: "#D4D0C2", rotate: -1.6 },
];

interface WrittenBigCardProps {
  slug: string;
  name: string;
  designation?: string;
  company?: string;
  quote: string;
  img: string;
  hasVideo: boolean;
  index: number;
}

function WrittenBigCard({
  slug,
  name,
  designation,
  company,
  quote,
  img,
  hasVideo,
  index,
}: WrittenBigCardProps) {
  const reduceMotion = useReducedMotion();
  const note = STICKY_PALETTE[index % STICKY_PALETTE.length];

  return (
    <motion.div
      initial={
        reduceMotion
          ? undefined
          : {
              opacity: 0,
              y: 36,
              rotate: note.rotate * 2,
              scale: 0.94,
            }
      }
      whileInView={
        reduceMotion
          ? undefined
          : {
              opacity: 1,
              y: 0,
              rotate: note.rotate,
              scale: 1,
            }
      }
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -10,
              rotate: 0,
              scale: 1.03,
              zIndex: 20,
              transition: { type: "spring", stiffness: 320, damping: 20 },
            }
      }
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        type: "spring",
        stiffness: 210,
        damping: 20,
        delay: (index % 3) * 0.05,
      }}
      className="relative mb-8 break-inside-avoid"
    >
      <Link
        href={`/testimonials/${slug}`}
        style={{
          backgroundColor: note.bg,
          clipPath:
            "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)",
        }}
        className="group relative flex flex-col justify-between p-7 pt-8 shadow-[0_14px_30px_rgba(17,17,17,0.08)] transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(17,17,17,0.16)] sm:p-8 sm:pt-9"
      >
        {/* Top-right folded paper corner (dog-ear) */}
        <span
          aria-hidden="true"
          style={{
            borderBottomColor: note.fold,
          }}
          className="pointer-events-none absolute right-0 top-0 size-0 border-b-[34px] border-r-[34px] border-r-transparent shadow-[-3px_3px_6px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:scale-110"
        />

        {/* Top company pill + optional video badge */}
        <div className="mb-4 flex items-center justify-between gap-2 pr-7">
          {company && company.toLowerCase() !== name.toLowerCase() ? (
            <span className="inline-flex max-w-[200px] truncate rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-[#111218] backdrop-blur-xs">
              {company}
            </span>
          ) : (
            <span />
          )}

          {hasVideo && (
            <span
              aria-label="Includes video"
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white"
            >
              <svg
                className="ml-0.5 size-3"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </span>
          )}
        </div>

        {/* Full Written Testimonial Text */}
        <p className="whitespace-pre-line text-[14.5px] font-normal leading-[1.7] text-[#141518]">
          {quote}
        </p>

        {/* Bottom Client Footer (small photo + name + designation) */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/[0.08] pt-4">
          <div className="flex min-w-0 items-center gap-3">
            {img ? (
              <img
                src={img}
                alt={name}
                loading="lazy"
                className="size-10 shrink-0 rounded-full border-2 border-white/80 object-cover object-top shadow-xs"
              />
            ) : (
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-[13px] font-bold text-[#111218]">
                {name.slice(0, 1).toUpperCase()}
              </span>
            )}
            <div className="min-w-0">
              <h3 className="truncate text-[14.5px] font-bold leading-[1.25] text-[#111218]">
                {name}
              </h3>
              {designation && (
                <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-[16px] text-[#141518]/75">
                  {designation}
                </p>
              )}
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[#111218] transition-transform duration-200 group-hover:translate-x-0.5">
            <span>View</span>
            <FaArrowRight className="size-3" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function TestimonialsListingClient() {
  const { data, loading } = usePublicTestimonials();
  const [filterMode, setFilterMode] = useState<"All" | "Video" | "Written">(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allTestimonials = useMemo(() => {
    const raw = data?.getTestimonialClientWeb ?? [];
    return raw.filter(
      (item) =>
        item.status !== false &&
        Boolean(getTestimonialSlug(item)) &&
        (item.testimonialName?.trim() ||
          item.testimonialDescription?.trim() ||
          item.youtubeUrl?.trim())
    );
  }, [data]);

  const searched = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allTestimonials;
    return allTestimonials.filter((item) => {
      const name = stripHtml(item.testimonialName).toLowerCase();
      const role = stripHtml(item.testimoniaDesignation).toLowerCase();
      const company = stripHtml(item.caseStudies?.label).toLowerCase();
      const desc = stripHtml(item.testimonialDescription).toLowerCase();
      return (
        name.includes(q) ||
        role.includes(q) ||
        company.includes(q) ||
        desc.includes(q)
      );
    });
  }, [allTestimonials, searchQuery]);

  const videoItems = useMemo(
    () => searched.filter((item) => Boolean(item.youtubeUrl?.trim())),
    [searched]
  );

  const writtenItems = useMemo(
    () => searched.filter((item) => Boolean(item.testimonialDescription?.trim())),
    [searched]
  );

  const visibleWritten = writtenItems.slice(0, visibleCount);
  const hasMoreWritten = visibleCount < writtenItems.length;

  const showVideoSection =
    (filterMode === "All" || filterMode === "Video") && videoItems.length > 0;
  const showWrittenSection =
    (filterMode === "All" || filterMode === "Written") &&
    writtenItems.length > 0;

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[18px] px-6 pb-10 pt-10 text-center md:px-10 md:pt-14">
        <span className="inline-flex items-center rounded-full border border-black/[0.06] bg-white/95 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#333333] uppercase shadow-[0_3px_14px_rgba(0,0,0,0.06)] backdrop-blur-sm">
          CLIENT STORIES | TESTIMONIALS
        </span>

        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[62px] xl:leading-[1.12]">
            The Trust We&apos;ve Earned,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[62px] xl:leading-[1.15]">
            Hear It From Our Clients.
          </span>
        </h1>
        <p className="max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Every partnership has a story. Discover how trust, collaboration, and
          shared ambition translate into lasting relationships and meaningful
          outcomes.
        </p>
      </section>

      {/* Filter Bar + Content */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-[100px] pt-4 md:px-10">
        <div className="sticky top-[78px] z-30 mb-10 flex flex-col items-stretch justify-between gap-4 rounded-[20px] border border-black/[0.07] bg-white/95 px-4 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.06)] backdrop-blur-md sm:flex-row sm:items-center md:top-[96px] xl:top-[104px]">
          <div className="flex flex-wrap items-center gap-2">
            {(["All", "Video", "Written"] as const).map((tab) => {
              const active = filterMode === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFilterMode(tab);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-medium transition-all ${
                    active
                      ? "border-[#111111] bg-[#111111] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
                      : "border-black/[0.08] bg-white text-[#494c52] hover:border-black/25 hover:text-[#111111]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-[260px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search clients or stories..."
              aria-label="Search testimonials"
              className="h-[38px] w-full rounded-full border border-black/[0.08] bg-white px-4 text-[13px] text-[#111218] placeholder:text-[#858792] outline-none transition focus:border-black/25 focus:shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
            />
          </div>
        </div>

        {loading && allTestimonials.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[260px] w-full animate-pulse rounded-[20px] bg-[#f1eee9]"
              />
            ))}
          </div>
        ) : !showVideoSection && !showWrittenSection ? (
          <div className="py-16 text-center">
            <p className="text-[17px] font-semibold text-[#111111]">
              No testimonials found
            </p>
            <p className="mt-1.5 text-[14px] text-[#6f6f6f]">
              Try adjusting your filter or search query.
            </p>
            {(searchQuery || filterMode !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setFilterMode("All");
                  setSearchQuery("");
                  setVisibleCount(PAGE_SIZE);
                }}
                className="mt-5 cursor-pointer rounded-full bg-[#111111] px-5 py-2 text-[13px] font-semibold text-white transition hover:opacity-90"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-16">
            {/* Video Testimonials: Big 3D Portrait Cards */}
            {showVideoSection && (
              <div>
                {filterMode === "All" && (
                  <h2 className="mb-6 text-[24px] font-bold tracking-[-0.015em] text-[#111111] md:text-[28px]">
                    Video{" "}
                    <span className="font-serif-italic font-normal">
                      Stories
                    </span>
                  </h2>
                )}
                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {videoItems.map((item, idx) => {
                    const slug = getTestimonialSlug(item);
                    const name = stripHtml(item.testimonialName) || "Client";
                    const role = stripHtml(item.testimoniaDesignation);
                    const company = stripHtml(item.caseStudies?.label);
                    const avatar = buildCdnUrl(item.testimonialImage);
                    const ytId = item.youtubeUrl
                      ? extractYouTubeId(item.youtubeUrl)
                      : null;
                    const img =
                      avatar ||
                      (ytId
                        ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                        : "");

                    return (
                      <Video3DCard
                        key={item.id || `${slug}-${idx}`}
                        name={name}
                        designation={role}
                        company={company}
                        img={img}
                        videoUrl={item.youtubeUrl || ""}
                        index={idx}
                      />
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Written Testimonials */}
            {showWrittenSection && (
              <div>
                {filterMode === "All" && (
                  <h2 className="mb-6 text-[24px] font-bold tracking-[-0.015em] text-[#111111] md:text-[28px]">
                    Written{" "}
                    <span className="font-serif-italic font-normal">
                      Testimonials
                    </span>
                  </h2>
                )}

                <div className="columns-1 gap-8 px-1 py-2 md:columns-2 lg:columns-3">
                  {visibleWritten.map((item, idx) => {
                    const slug = getTestimonialSlug(item);
                    const name = stripHtml(item.testimonialName) || "Client";
                    const role = stripHtml(item.testimoniaDesignation);
                    const company = stripHtml(item.caseStudies?.label);
                    const quote = stripHtml(item.testimonialDescription);
                    const img = buildCdnUrl(item.testimonialImage);

                    return (
                      <WrittenBigCard
                        key={item.id || `${slug}-${idx}`}
                        slug={slug}
                        name={name}
                        designation={role}
                        company={company}
                        quote={quote}
                        img={img}
                        hasVideo={Boolean(item.youtubeUrl?.trim())}
                        index={idx}
                      />
                    );
                  })}
                </div>

                {hasMoreWritten && (
                  <div className="mt-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) => prev + PAGE_SIZE)
                      }
                      className="relative inline-flex h-[44px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-7 text-[14px] font-semibold text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]"
                      />
                      <span className="relative z-10 whitespace-nowrap">
                        Load More
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      <FaqSection borderTop items={DEFAULT_FAQS} />
    </div>
  );
}
