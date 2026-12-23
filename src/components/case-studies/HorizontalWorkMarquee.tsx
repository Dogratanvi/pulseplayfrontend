"use client";

import { useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { buildCdnUrl, extractYouTubeId } from "@/lib/media";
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
  const [playingVideos, setPlayingVideos] = useState<Set<string>>(
    () => new Set()
  );

  // Repeat items enough times so the -50% horizontal loop has zero empty gaps
  const trackItems = useMemo(() => {
    if (items.length === 0) return [];
    const filled = [...items];
    while (filled.length < 6) {
      filled.push(...items);
    }
    return filled;
  }, [items]);

  const renderCard = (
    item: WorkTickerItem,
    idx: number,
    isClone: boolean
  ) => {
    const videoKey = `hmarquee-${idx}-${isClone ? "c" : "o"}`;
    const ytId =
      item.mediaType === "video" ? extractYouTubeId(item.url) : null;
    const isPlaying = playingVideos.has(videoKey);
    const thumbSrc = item.thumbnail
      ? buildCdnUrl(item.thumbnail)
      : ytId
        ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
        : "";

    return (
      <div
        key={`${item.url}-${idx}-${isClone ? "clone" : "orig"}`}
        aria-hidden={isClone || undefined}
        className={`group/card relative shrink-0 overflow-hidden rounded-[16px] border border-black/[0.06] shadow-xs ${
          item.mediaType === "video"
            ? "h-[300px] w-[210px] bg-[#111111] sm:h-[340px] sm:w-[240px]"
            : "h-[260px] w-[260px] bg-white sm:h-[280px] sm:w-[280px]"
        }`}
      >
        {item.mediaType === "video" ? (
          ytId ? (
            isPlaying ? (
              <iframe
                src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                title={item.caption || `${projectName} video ${idx + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() =>
                  setPlayingVideos((prev) => {
                    const next = new Set(prev);
                    next.add(videoKey);
                    return next;
                  })
                }
                aria-label={`Play ${item.caption || "video"}`}
                className="relative size-full cursor-pointer"
              >
                {thumbSrc && (
                  <img
                    src={thumbSrc}
                    alt={item.caption || `${projectName} video ${idx + 1}`}
                    className="size-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                  />
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover/card:bg-black/30">
                  <span className="flex size-12 items-center justify-center rounded-full bg-white/95 text-[16px] text-[#111111] shadow-lg transition-transform group-hover/card:scale-110">
                    ▶
                  </span>
                </span>
              </button>
            )
          ) : (
            <video
              src={buildCdnUrl(item.url)}
              poster={thumbSrc || undefined}
              controls
              playsInline
              className="size-full object-cover"
            />
          )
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

  if (prefersReducedMotion) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-2">
        {items.map((item, idx) => renderCard(item, idx, false))}
      </div>
    );
  }

  const duration = Math.max(22, trackItems.length * 4.5);
  const hasPlayingVideo = playingVideos.size > 0;

  return (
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
          animation: `ppd-marquee-left ${duration}s linear infinite`,
          animationPlayState: hovered || hasPlayingVideo ? "paused" : "running",
        }}
      >
        {trackItems.map((item, idx) => renderCard(item, idx, false))}
        {trackItems.map((item, idx) => renderCard(item, idx, true))}
      </div>
    </div>
  );
}

