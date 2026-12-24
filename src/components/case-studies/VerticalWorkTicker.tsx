"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { buildCdnUrl, extractYouTubeId, isPlayableVideoUrl } from "@/lib/media";

export interface WorkTickerItem {
  mediaType: "image" | "video";
  url: string;
  thumbnail: string;
  views: string;
  caption: string;
  width?: "desktop" | "mobile";
}

interface VerticalWorkTickerProps {
  items: WorkTickerItem[];
  projectName: string;
  columnsCount?: number;
}

function splitIntoColumns<T>(items: T[], count: number): T[][] {
  const cols: T[][] = Array.from({ length: count }, () => []);
  items.forEach((item, idx) => {
    cols[idx % count].push(item);
  });
  return cols.filter((c) => c.length > 0);
}

/**
 * Ensures each column has enough items so the seamless -50% Y-axis loop
 * always fills the visible viewport height with zero gaps.
 */
function padColumn<T>(col: T[], minItems = 4): T[] {
  if (col.length === 0) return [];
  const filled = [...col];
  while (filled.length < minItems) {
    filled.push(...col);
  }
  return filled;
}

export function VerticalWorkTicker({
  items,
  projectName,
  columnsCount,
}: VerticalWorkTickerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [colHeights, setColHeights] = useState<number[]>([]);
  const colTrackRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Filter out non-playable external video URLs (e.g. Instagram reel pages with no thumbnail)
  const validItems = useMemo(
    () =>
      items.filter(
        (item) => item.mediaType !== "video" || isPlayableVideoUrl(item.url)
      ),
    [items]
  );

  // Map each item reference back to its index in `validItems` for lightbox navigation
  const indexedItems = useMemo(
    () =>
      validItems.map((item, originalIndex) => ({ ...item, originalIndex })),
    [validItems]
  );

  const hasMixedWidths = useMemo(() => {
    const hasDesktop = indexedItems.some((i) => i.width !== "mobile");
    const hasMobile = indexedItems.some((i) => i.width === "mobile");
    return hasDesktop && hasMobile;
  }, [indexedItems]);

  const useTwoColWidthLayout = columnsCount === 2 && hasMixedWidths;

  const columnCount =
    columnsCount === 2
      ? 2
      : items.length >= 3
        ? 3
        : Math.max(1, items.length);

  const minPad = columnsCount === 2 ? 2 : 4;

  const columns = useMemo(() => {
    if (useTwoColWidthLayout) {
      const desktopItems = indexedItems.filter((i) => i.width !== "mobile");
      const mobileItems = indexedItems.filter((i) => i.width === "mobile");
      return [padColumn(desktopItems, minPad), padColumn(mobileItems, minPad)];
    }
    return splitIntoColumns(indexedItems, columnCount).map((col) =>
      padColumn(col, minPad)
    );
  }, [indexedItems, columnCount, useTwoColWidthLayout, minPad]);

  // Measure each column's scroll height so pixels-per-second stays constant
  // even when full-page website screenshots are very tall.
  useEffect(() => {
    if (typeof window === "undefined" || typeof ResizeObserver === "undefined") {
      return;
    }
    const updateHeights = () => {
      setColHeights((prev) => {
        const next = columns.map((_, idx) => {
          const el = colTrackRefs.current[idx];
          return el ? el.scrollHeight / 2 : 0;
        });
        const changed =
          next.length !== prev.length ||
          next.some((h, i) => Math.abs(h - (prev[i] || 0)) > 20);
        return changed ? next : prev;
      });
    };
    const observer = new ResizeObserver(updateHeights);
    columns.forEach((_, idx) => {
      const el = colTrackRefs.current[idx];
      if (el) observer.observe(el);
    });
    updateHeights();
    return () => observer.disconnect();
  }, [columns]);

  const activeItem =
    activeIndex !== null ? validItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % validItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + validItems.length) % validItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, validItems.length]);

  const renderCard = (
    item: WorkTickerItem & { originalIndex: number },
    colIdx: number,
    itemIdx: number,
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
      <button
        key={`${item.url}-${colIdx}-${itemIdx}-${isClone ? "clone" : "orig"}`}
        type="button"
        aria-hidden={isClone || undefined}
        tabIndex={isClone ? -1 : 0}
        onClick={() => setActiveIndex(item.originalIndex)}
        aria-label={`View ${item.caption || `${projectName} work ${item.originalIndex + 1}`}`}
        className={`group/card relative w-full shrink-0 cursor-pointer overflow-hidden rounded-[18px] border border-black/[0.06] text-left shadow-sm transition-shadow hover:shadow-md ${item.mediaType === "video"
          ? "aspect-[9/14] bg-[#111111]"
          : "bg-white"
          }`}
      >
        {item.mediaType === "video" ? (
          <>
            {thumbSrc ? (
              <img
                src={thumbSrc}
                alt={item.caption || `${projectName} video ${itemIdx + 1}`}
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
              <span className="flex size-14 items-center justify-center rounded-full bg-white/95 text-[18px] text-[#111111] shadow-lg transition-transform group-hover/card:scale-110">
                ▶
              </span>
            </span>
          </>
        ) : (
          <img
            src={buildCdnUrl(item.url)}
            alt={item.caption || `${projectName} work ${itemIdx + 1}`}
            loading="lazy"
            className="block h-auto w-full rounded-[14px] object-contain p-1.5 transition-transform duration-300 group-hover/card:scale-[1.03]"
          />
        )}

        {(item.views || item.caption) && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3.5 pb-3 pt-8 text-white">
            {item.views && (
              <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm">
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
      </button>
    );
  };

  const lightbox =
    activeItem && activeIndex !== null && typeof document !== "undefined"
      ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption || `${projectName} preview`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close preview"
            className="fixed right-5 top-5 z-[10000] flex size-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[18px] font-bold text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition hover:scale-105 hover:bg-[#111111] hover:text-white md:right-7 md:top-7"
          >
            ✕
          </button>

          {validItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + validItems.length) % validItems.length
                  );
                }}
                aria-label="Previous item"
                className="fixed left-4 top-1/2 z-[10000] flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition hover:scale-105 hover:bg-[#111111] hover:text-white md:left-7"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M12.5 5L7.5 10L12.5 15"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % validItems.length);
                }}
                aria-label="Next item"
                className="fixed right-4 top-1/2 z-[10000] flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition hover:scale-105 hover:bg-[#111111] hover:text-white md:right-7"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M7.5 5L12.5 10L7.5 15"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-[920px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-[#111111] shadow-[0_32px_90px_rgba(0,0,0,0.5)]"
          >
            {activeItem.mediaType === "video" ? (
              (() => {
                const ytId = extractYouTubeId(activeItem.url);
                return ytId ? (
                  <div className="aspect-[16/9] w-full bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                      title={activeItem.caption || `${projectName} video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="size-full border-0"
                    />
                  </div>
                ) : (
                  <video
                    src={buildCdnUrl(activeItem.url)}
                    poster={
                      activeItem.thumbnail
                        ? buildCdnUrl(activeItem.thumbnail)
                        : undefined
                    }
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[80vh] w-full bg-black object-contain"
                  />
                );
              })()
            ) : (
              <img
                src={buildCdnUrl(activeItem.url)}
                alt={activeItem.caption || `${projectName} preview`}
                className="max-h-[82vh] w-full bg-white object-contain"
              />
            )}

            {(activeItem.caption || activeItem.views) && (
              <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 bg-[#111111] px-5 py-3.5 text-white">
                <p className="text-[13.5px] text-white/90">
                  {activeItem.caption || projectName}
                </p>
                <span className="shrink-0 text-[12px] text-white/60">
                  {activeIndex + 1} / {validItems.length}
                </span>
              </div>
            )}
          </div>
        </div>,
        document.body
      )
      : null;

  // Fallback for users with reduced motion preference
  if (prefersReducedMotion) {
    return (
      <>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {indexedItems.map((item, idx) => renderCard(item, idx, idx, false))}
        </div>
        {lightbox}
      </>
    );
  }

  const fallbackDurations =
    columnsCount === 3 ? [48, 56, 52] : [220, 260, 240];
  // Constant visual speed in px/sec regardless of image height
  const targetSpeedPxPerSec = columnsCount === 3 ? 68 : 38;

  return (
    <>
      <div
        className={`relative overflow-hidden py-4 ${columnsCount === 2
          ? "px-6 sm:px-10 lg:px-12"
          : "px-6 sm:px-12 lg:px-20"
          }`}
        style={{
          perspective: columnsCount === 2 ? "1200px" : "1100px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <style jsx>{`
          @keyframes ppd-ticker-y-up {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(0, -50%, 0);
            }
          }
          @keyframes ppd-ticker-y-down {
            0% {
              transform: translate3d(0, -50%, 0);
            }
            100% {
              transform: translate3d(0, 0, 0);
            }
          }
        `}</style>

        <div
          className={`mx-auto grid h-[560px] gap-5 sm:h-[680px] lg:h-[760px] ${columnsCount === 2
            ? "max-w-full grid-cols-1 sm:grid-cols-[7fr_3fr]"
            : columns.length === 1
              ? "max-w-md grid-cols-1"
              : columns.length === 2
                ? "max-w-4xl grid-cols-2"
                : "max-w-[1160px] grid-cols-2 lg:grid-cols-3"
            }`}
          style={{
            transform:
              columnsCount === 2 ? "rotateX(12deg)" : "rotateX(14deg)",
            transformOrigin: columnsCount === 2 ? "center center" : "center top",
          }}
        >
          {columns.map((col, colIdx) => {
            const isReverse = colIdx % 2 === 1;
            const measuredHalfHeight = colHeights[colIdx] || 0;
            const duration =
              measuredHalfHeight > 100
                ? Math.max(24, measuredHalfHeight / targetSpeedPxPerSec)
                : fallbackDurations[colIdx % fallbackDurations.length];
            const isPaused = hoveredCol === colIdx || activeIndex !== null;

            return (
              <div
                key={colIdx}
                className="relative h-full"
                onMouseEnter={() => setHoveredCol(colIdx)}
                onMouseLeave={() => setHoveredCol(null)}
              >
                <div
                  ref={(el) => {
                    colTrackRefs.current[colIdx] = el;
                  }}
                  className="flex flex-col gap-5 will-change-transform"
                  style={{
                    animationName: isReverse
                      ? "ppd-ticker-y-down"
                      : "ppd-ticker-y-up",
                    animationDuration: `${duration}s`,
                    animationTimingFunction: "linear",
                    animationIterationCount: "infinite",
                    animationPlayState: isPaused ? "paused" : "running",
                  }}
                >
                  {col.map((item, idx) => renderCard(item, colIdx, idx, false))}
                  {col.map((item, idx) => renderCard(item, colIdx, idx, true))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {lightbox}
    </>
  );
}
