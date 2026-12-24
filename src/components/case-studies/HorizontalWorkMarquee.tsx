"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { buildCdnUrl, extractYouTubeId, isPlayableVideoUrl } from "@/lib/media";
import type { WorkTickerItem } from "./VerticalWorkTicker";

interface HorizontalWorkMarqueeProps {
  items: WorkTickerItem[];
  projectName: string;
}

export function HorizontalWorkMarquee({
  items,
  projectName,
}: HorizontalWorkMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [activeVideo, setActiveVideo] = useState<WorkTickerItem | null>(null);

  const validItems = useMemo(
    () =>
      items.filter(
        (item) => item.mediaType !== "video" || isPlayableVideoUrl(item.url)
      ),
    [items]
  );

  // Repeat items enough times so the -50% horizontal loop has zero empty gaps
  const trackItems = useMemo(() => {
    if (validItems.length === 0) return [];
    const filled = [...validItems];
    while (filled.length < 6) {
      filled.push(...validItems);
    }
    return filled;
  }, [validItems]);

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  const renderCard = (
    item: WorkTickerItem,
    idx: number,
    isClone: boolean
  ) => {
    const ytId =
      item.mediaType === "video" ? extractYouTubeId(item.url) : null;
    const thumbSrc = item.thumbnail
      ? buildCdnUrl(item.thumbnail)
      : ytId
        ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
        : "";

    return (
      <div
        key={`${item.url}-${idx}-${isClone ? "clone" : "orig"}`}
        aria-hidden={isClone || undefined}
        className={`group/card relative h-[360px] w-[360px] shrink-0 overflow-hidden rounded-[16px] border border-black/[0.06] shadow-xs sm:h-[420px] sm:w-[420px] ${
          item.mediaType === "video" ? "bg-[#111111]" : "bg-white"
        }`}
      >
        {item.mediaType === "video" ? (
          <button
            type="button"
            onClick={() => setActiveVideo(item)}
            aria-label={`Play ${item.caption || "video"}`}
            className="relative size-full cursor-pointer"
          >
            {thumbSrc ? (
              <img
                src={thumbSrc}
                alt={item.caption || `${projectName} video ${idx + 1}`}
                loading="lazy"
                className="size-full object-cover transition-transform duration-300 group-hover/card:scale-105"
              />
            ) : (
              <video
                src={buildCdnUrl(item.url)}
                preload="metadata"
                muted
                playsInline
                className="size-full object-cover"
              />
            )}
            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover/card:bg-black/30">
              <span className="flex size-12 items-center justify-center rounded-full bg-white/95 text-[16px] text-[#111111] shadow-lg transition-transform group-hover/card:scale-110">
                ▶
              </span>
            </span>
          </button>
        ) : (
          <img
            src={buildCdnUrl(item.url)}
            alt={item.caption || `${projectName} work ${idx + 1}`}
            loading="lazy"
            className="block size-full object-cover transition-transform duration-300 group-hover/card:scale-[1.03]"
          />
        )}

        {(item.views || item.caption) && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-2.5 pt-6 text-white">
            {item.views && (
              <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm">
                {item.views}
              </span>
            )}
            {item.caption && (
              <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-white/95">
                {item.caption}
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  const videoModal =
    activeVideo && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.caption || `${projectName} video`}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
              className="fixed right-5 top-5 z-[10000] flex size-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[18px] font-bold text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition hover:scale-105 hover:bg-[#111111] hover:text-white md:right-7 md:top-7"
            >
              ✕
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-[920px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-[#111111] shadow-[0_32px_90px_rgba(0,0,0,0.5)]"
            >
              {(() => {
                const ytId = extractYouTubeId(activeVideo.url);
                return ytId ? (
                  <div className="aspect-[16/9] w-full bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                      title={activeVideo.caption || `${projectName} video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="size-full border-0"
                    />
                  </div>
                ) : (
                  <video
                    src={buildCdnUrl(activeVideo.url)}
                    poster={
                      activeVideo.thumbnail
                        ? buildCdnUrl(activeVideo.thumbnail)
                        : undefined
                    }
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[80vh] w-full bg-black object-contain"
                  />
                );
              })()}
            </div>
          </div>,
          document.body
        )
      : null;

  if (validItems.length === 0) return null;

  if (prefersReducedMotion) {
    return (
      <>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {validItems.map((item, idx) => renderCard(item, idx, false))}
        </div>
        {videoModal}
      </>
    );
  }

  const duration = Math.max(22, trackItems.length * 4.5);

  return (
    <>
      <div
        className="relative overflow-hidden py-2"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <style jsx>{`
          @keyframes ppd-marquee-left {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }
        `}</style>

        <div
          className="flex w-max items-center gap-4 will-change-transform"
          style={{
            animationName: "ppd-marquee-left",
            animationDuration: `${duration}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationPlayState:
              hovered || activeVideo ? "paused" : "running",
          }}
        >
          {trackItems.map((item, idx) => renderCard(item, idx, false))}
          {trackItems.map((item, idx) => renderCard(item, idx, true))}
        </div>
      </div>
      {videoModal}
    </>
  );
}

