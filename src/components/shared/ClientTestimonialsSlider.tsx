"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePublicTestimonials } from "@/apollo/actions";
import { buildCdnUrl, extractYouTubeId, stripHtml } from "@/lib/media";

interface ClientTestimonialsSliderProps {
  heading?: string;
  subHeading?: string;
}

export function ClientTestimonialsSlider({
  heading = "The Trust We've Earned,",
  subHeading = "Hear It From Our Clients.",
}: ClientTestimonialsSliderProps) {
  const { data } = usePublicTestimonials();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const dragStartXRef = useRef<number | null>(null);

  const items = useMemo(() => {
    const raw = data?.getTestimonialClientWeb ?? [];
    return raw.filter(
      (t) =>
        t.status !== false &&
        Boolean(
          t.testimonialName?.trim() ||
            t.testimonialDescription?.trim() ||
            t.youtubeUrl?.trim()
        )
    );
  }, [data]);

  const total = items.length;
  if (total === 0) return null;

  const safeIdx = activeIndex < total ? activeIndex : 0;
  const current = items[safeIdx];

  const goTo = (nextIdx: number) => {
    const normalized = ((nextIdx % total) + total) % total;
    setActiveIndex(normalized);
    setIsPlaying(false);
    setExpanded(false);
  };

  const handleNext = () => goTo(safeIdx + 1);
  const handlePrev = () => goTo(safeIdx - 1);

  const ytId = current.youtubeUrl
    ? extractYouTubeId(current.youtubeUrl)
    : null;
  const customThumb = current.testimonialImage
    ? buildCdnUrl(current.testimonialImage)
    : "";
  const previewSrc =
    customThumb || (ytId ? `https://i.ytimg.com/vi/${ytId}/hq720.jpg` : "");
  const fullDesc = stripHtml(current.testimonialDescription) || "";
  const isLongDesc = fullDesc.length > 260;

  return (
    <section
      id="client-testimonials"
      className="relative mx-auto max-w-[1440px] scroll-mt-[112px] px-6 py-16 md:px-10 md:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-[320px] max-w-[1000px] rounded-full bg-gradient-to-r from-[#f7e7d8]/50 via-transparent to-[#e8eef8]/50 blur-3xl"
      />

      <div className="relative mb-8 text-center">
        <h2 className="text-[#111111]">
          <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
            {heading}
          </span>
          <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
            {subHeading}
          </span>
        </h2>
      </div>

      {/* Warm Peach Testimonial Card (matching Case Study detail design) */}
      <div
        onPointerDown={(e) => {
          dragStartXRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartXRef.current === null || total <= 1) return;
          const diff = dragStartXRef.current - e.clientX;
          dragStartXRef.current = null;
          if (Math.abs(diff) < 45) return;
          if (diff > 0) handleNext();
          else handlePrev();
        }}
        onPointerCancel={() => {
          dragStartXRef.current = null;
        }}
        onTouchStart={(e) => {
          dragStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (dragStartXRef.current === null || total <= 1) return;
          const endX = e.changedTouches[0]?.clientX ?? dragStartXRef.current;
          const diff = dragStartXRef.current - endX;
          dragStartXRef.current = null;
          if (Math.abs(diff) < 45) return;
          if (diff > 0) handleNext();
          else handlePrev();
        }}
        className="relative mx-auto grid max-w-[960px] cursor-grab grid-cols-1 items-center gap-8 rounded-[20px] bg-[#fbf3ec] p-6 touch-pan-y select-none active:cursor-grabbing md:grid-cols-[0.85fr_1.15fr] md:p-10"
      >
        <div
          className={`relative mx-auto aspect-[4/5] w-full max-w-[290px] overflow-hidden rounded-[18px] sm:max-w-[310px] ${
            isPlaying ? "bg-black" : "bg-[#efeafd]"
          }`}
        >
          {isPlaying && current.youtubeUrl ? (
            ytId ? (
              <iframe
                src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                title={current.testimonialName || "Client testimonial video"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full border-0"
              />
            ) : (
              <video
                src={buildCdnUrl(current.youtubeUrl)}
                poster={previewSrc || undefined}
                controls
                autoPlay
                playsInline
                className="size-full object-cover"
              />
            )
          ) : (
            <>
              {previewSrc ? (
                <img
                  src={previewSrc}
                  alt={current.testimonialName || "Client testimonial"}
                  onError={(e) => {
                    if (
                      !customThumb &&
                      ytId &&
                      !e.currentTarget.dataset.fallback
                    ) {
                      e.currentTarget.dataset.fallback = "1";
                      e.currentTarget.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
                    }
                  }}
                  className="size-full object-cover object-top"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-[#efeafd] px-4 text-center text-[15px] font-semibold text-[#666666]">
                  {current.testimonialName || "Client"}
                </div>
              )}

              {current.youtubeUrl && (
                <button
                  type="button"
                  aria-label="Play testimonial video"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlaying(true);
                  }}
                  className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/15 transition hover:bg-black/25"
                >
                  <span className="flex size-14 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition hover:scale-105">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-0.5"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </>
          )}
        </div>

        <div className="flex flex-col items-start gap-4">
          {fullDesc && (
            <div>
              <p
                className={`text-[15px] leading-[1.7] text-[#3a3a3a] md:text-[16px] ${
                  expanded ? "" : "line-clamp-6"
                }`}
              >
                {fullDesc}
              </p>

              {isLongDesc && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpanded((prev) => !prev);
                  }}
                  className="mt-2 cursor-pointer text-[13.5px] font-semibold text-[#111111] underline underline-offset-4 transition-opacity hover:opacity-75"
                >
                  {expanded ? "Show less" : "Read more"}
                </button>
              )}
            </div>
          )}

          <div className="mt-1">
            <p className="text-[15px] font-bold text-[#111111]">
              {current.testimonialName}
            </p>
            {(current.testimoniaDesignation || current.company) && (
              <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#666666]">
                {[current.testimoniaDesignation, current.company]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}
          </div>

          {current.slug && (
            <Link
              href={`/testimonials/${current.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="mt-1 text-[12.5px] font-semibold text-[#111111] underline-offset-4 hover:underline"
            >
              View full story ↗
            </Link>
          )}
        </div>
      </div>

      {/* Slider Controls: Prev Arrow + Dots + Next Arrow */}
      {total > 1 && (
        <div className="relative mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={handlePrev}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {items.slice(0, 8).map((item, idx) => (
              <button
                key={item.id || idx}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => goTo(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === safeIdx
                    ? "w-6 bg-[#111111]"
                    : "w-2 bg-black/20 hover:bg-black/40"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={handleNext}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
