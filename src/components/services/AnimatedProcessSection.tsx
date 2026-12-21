"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { stripHtml } from "@/lib/media";

export interface ProcessStepItem {
  title?: string | null;
  description?: string | null;
  points?: (string | null)[] | null;
}

interface AnimatedProcessSectionProps {
  heading?: string | null;
  description?: string | null;
  items: ProcessStepItem[];
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Soft pastel gradients matching Home & Services cards
const PROCESS_CARD_GRADIENTS = [
  "from-[#f4f7f9] via-[#eef3f8] to-[#e9eef7]",
  "from-[#f3f6f4] via-[#eef4f1] to-[#e8f0ec]",
  "from-[#f5f7f3] via-[#f1f5ec] to-[#eaf0e5]",
  "from-[#faf6f1] via-[#f8f1e9] to-[#f4ebe1]",
  "from-[#fdf5f7] via-[#fbeff2] to-[#f8e7ec]",
  "from-[#f7f5fb] via-[#f2eff9] to-[#ebe6f6]",
  "from-[#f4f8f7] via-[#edf4f2] to-[#e5efec]",
  "from-[#f4f7fb] via-[#eef3f9] to-[#e7eef7]",
];

/**
 * Viewport Y coordinate of the reading line:
 * On desktop (>= 1024px), the sticky left panel sits at `top: 116px`.
 * Each right-hand card's node circle center sits ~46px below the card's top edge (`116 + 46 = 162px`),
 * so `185px` aligns the active card directly horizontally with the sticky left heading.
 */
function getAnchorViewportY(): number {
  if (typeof window === "undefined") return 185;
  const vh = window.innerHeight || 900;
  const isDesktop = window.innerWidth >= 1024;
  return isDesktop
    ? Math.min(195, Math.round(vh * 0.26))
    : Math.round(vh * 0.34);
}

interface RailGeometry {
  firstY: number;
  lastY: number;
  nodeYs: number[];
}

export function AnimatedProcessSection({
  heading,
  description,
  items,
}: AnimatedProcessSectionProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [railGeo, setRailGeo] = useState<RailGeometry | null>(null);
  const [fillHeight, setFillHeight] = useState<number>(0);

  const timelineRef = useRef<HTMLDivElement>(null);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const railGeoRef = useRef<RailGeometry | null>(null);

  const totalSteps = items.length;

  // Measure exact untransformed layout centers of all timeline node circles relative to timelineRef
  const measureNodes = useCallback(() => {
    const container = timelineRef.current;
    if (!container || totalSteps === 0) return;

    const ys: number[] = [];

    for (let i = 0; i < totalSteps; i++) {
      const article = articleRefs.current[i];
      const node = nodeRefs.current[i];
      if (!article || !node) {
        ys.push(0);
        continue;
      }
      ys.push(article.offsetTop + node.offsetTop + node.offsetHeight / 2);
    }

    if (ys.length > 0 && ys[0] > 0) {
      const nextGeo: RailGeometry = {
        firstY: ys[0],
        lastY: ys[ys.length - 1],
        nodeYs: ys,
      };
      railGeoRef.current = nextGeo;
      setRailGeo(nextGeo);
    }
  }, [totalSteps]);

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    measureNodes();
    const ro = new ResizeObserver(() => {
      measureNodes();
    });
    ro.observe(container);
    window.addEventListener("resize", measureNodes, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureNodes);
    };
  }, [measureNodes]);

  // Unified scroll loop driving BOTH the vertical line fill AND active left tab + active card
  useEffect(() => {
    const container = timelineRef.current;
    if (!container || totalSteps === 0) return;

    let rafId = 0;

    const syncTimelineWithScroll = () => {
      rafId = 0;
      const geo = railGeoRef.current;
      if (!geo || geo.nodeYs.length === 0) return;

      const cRect = container.getBoundingClientRect();
      const anchorY = getAnchorViewportY();
      let readingY = anchorY - cRect.top;

      const vh = window.innerHeight || 900;
      const docHeight = document.documentElement.scrollHeight || 0;
      const maxScroll = Math.max(0, docHeight - vh);
      if (maxScroll > 0 && window.scrollY >= maxScroll - 16) {
        readingY = Math.max(readingY, geo.lastY);
      }

      const trackLen = Math.max(0, geo.lastY - geo.firstY);
      const nextFill = Math.max(0, Math.min(readingY - geo.firstY, trackLen));
      setFillHeight(nextFill);

      let nextActive = 0;
      for (let i = 0; i < geo.nodeYs.length; i++) {
        if (readingY + 8 >= geo.nodeYs[i]) {
          nextActive = i;
        } else {
          break;
        }
      }

      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncTimelineWithScroll);
      }
    };

    syncTimelineWithScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalSteps, railGeo]);

  // Click on left tab or right card -> scroll that step's node directly to the reading anchor line
  const scrollToStep = (idx: number) => {
    const container = timelineRef.current;
    const geo = railGeoRef.current;
    if (container && geo && geo.nodeYs[idx] !== undefined) {
      const cTopDoc = container.getBoundingClientRect().top + window.scrollY;
      const nodeCenterDocY = cTopDoc + geo.nodeYs[idx];
      const targetScrollY = Math.max(0, nodeCenterDocY - getAnchorViewportY());
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(`svc-process-step-${idx}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const totalTrackHeight = railGeo
    ? Math.max(0, railGeo.lastY - railGeo.firstY)
    : 0;

  const stepRatio =
    totalSteps > 1
      ? totalTrackHeight > 0
        ? Math.round((fillHeight / totalTrackHeight) * 100)
        : Math.round((activeIndex / (totalSteps - 1)) * 100)
      : totalSteps === 1
        ? 100
        : 0;

  return (
    <section className="relative z-10 w-full overflow-x-clip bg-white py-20 md:py-28">
      <div className="relative mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 xl:gap-20">
          {/* LEFT: Sticky Heading & Interactive Stepper */}
          <div className="lg:sticky lg:top-[116px]">
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="flex flex-col items-start"
            >
              {heading?.trim() && (
                <h2 className="text-[30px] font-bold leading-[1.14] tracking-[-0.025em] text-[#111111] md:text-[38px] xl:text-[42px]">
                  {heading.trim()}
                </h2>
              )}

              {description?.trim() && (
                <p className="mt-3.5 max-w-[490px] text-[15px] leading-[26px] text-[#5c5f66] md:text-[16px]">
                  {stripHtml(description)}
                </p>
              )}

              {/* Live Step Progress & Interactive Stepper Card (Desktop) */}
              {totalSteps > 1 && (
                <div className="mt-8 hidden w-full max-w-[440px] overflow-hidden rounded-[20px] border border-[rgba(17,17,17,0.07)] bg-[#fafafb] p-5 shadow-[0_14px_36px_-18px_rgba(17,17,17,0.1)] lg:block">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-[#111111]">
                      Step {String(activeIndex + 1).padStart(2, "0")}{" "}
                      <span className="font-normal text-[#858792]">
                        / {String(totalSteps).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="font-mono text-[11.5px] font-semibold tabular-nums text-[#555555]">
                      {stepRatio}%
                    </span>
                  </div>

                  {/* Clean Charcoal Progress Bar */}
                  <div className="mt-2.5 h-[4px] w-full overflow-hidden rounded-full bg-black/[0.07]">
                    <div
                      style={{ width: `${stepRatio}%` }}
                      className="h-full rounded-full bg-[#111111] transition-[width] duration-150 ease-out"
                    />
                  </div>

                  {/* Clickable Step Index List */}
                  <div className="mt-4 flex flex-col gap-1">
                    {items.map((item, idx) => {
                      const isActive = activeIndex === idx;
                      const isPast = idx < activeIndex;
                      const stepNum = String(idx + 1).padStart(2, "0");

                      return (
                        <button
                          key={`nav-${item.title}-${idx}`}
                          type="button"
                          onClick={() => scrollToStep(idx)}
                          className={`group relative flex w-full cursor-pointer items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[13px] transition-colors ${
                            isActive
                              ? "font-semibold text-white"
                              : "font-medium text-[#525660] hover:bg-black/[0.04] hover:text-[#111111]"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="process-sidebar-pill"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-[12px] bg-[#111111] shadow-[0_8px_20px_rgba(17,17,17,0.16)]"
                            />
                          )}

                          <span className="relative z-10 flex items-center gap-2.5 truncate pr-2">
                            <span
                              className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tabular-nums transition-colors ${
                                isActive
                                  ? "bg-white/20 text-white"
                                  : isPast
                                    ? "bg-[#111111]/10 text-[#111111]"
                                    : "bg-black/[0.05] text-[#858792]"
                              }`}
                            >
                              {isPast ? "✓" : stepNum}
                            </span>
                            <span className="truncate">
                              {item.title?.trim() || `Step ${stepNum}`}
                            </span>
                          </span>

                          <span
                            aria-hidden="true"
                            className={`relative z-10 text-[11px] transition-transform duration-200 ${
                              isActive
                                ? "translate-x-0 text-white/80"
                                : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                            }`}
                          >
                            →
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Mobile / Tablet Compact Horizontal Pill Bar */}
              {totalSteps > 1 && (
                <div className="mt-6 flex w-full items-center gap-2 overflow-x-auto pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {items.map((item, idx) => {
                    const isActive = activeIndex === idx;
                    const stepNum = String(idx + 1).padStart(2, "0");
                    return (
                      <button
                        key={`mob-pill-${item.title}-${idx}`}
                        type="button"
                        onClick={() => scrollToStep(idx)}
                        className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                          isActive
                            ? "text-white"
                            : "border border-black/[0.08] bg-white text-[#4b4f58]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="process-mobile-pill"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-[#111111] shadow-[0_6px_16px_rgba(0,0,0,0.16)]"
                          />
                        )}
                        <span
                          className={`relative z-10 text-[10.5px] font-bold tabular-nums ${
                            isActive ? "text-white/75" : "text-[#9a9da6]"
                          }`}
                        >
                          {stepNum}
                        </span>
                        <span className="relative z-10 whitespace-nowrap">
                          {item.title?.trim() || `Step ${stepNum}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </div>

          {/* RIGHT: Scroll-Linked Pastel Process Cards */}
          {totalSteps > 0 && (
            <div ref={timelineRef} className="relative">
              {/* Node-to-Node Exact Vertical Spine */}
              {totalSteps > 1 && railGeo && totalTrackHeight > 0 && (
                <div
                  aria-hidden="true"
                  style={{
                    top: `${railGeo.firstY}px`,
                    height: `${totalTrackHeight}px`,
                  }}
                  className="pointer-events-none absolute left-[22px] w-[2px] -translate-x-1/2 rounded-full bg-black/[0.09] md:left-[26px]"
                >
                  <div
                    style={{
                      height: reduceMotion
                        ? `${totalTrackHeight}px`
                        : `${fillHeight}px`,
                    }}
                    className="w-full rounded-full bg-[#111111] transition-[height] duration-75 ease-out"
                  />
                </div>
              )}

              <div className="flex flex-col gap-5 md:gap-6">
                {items.map((item, idx) => {
                  const points = (item.points ?? []).filter((p) => p?.trim());
                  const stepNum = String(idx + 1).padStart(2, "0");
                  const isActive = activeIndex === idx;
                  const isPast = idx < activeIndex;
                  const gradient =
                    PROCESS_CARD_GRADIENTS[idx % PROCESS_CARD_GRADIENTS.length];

                  return (
                    <motion.article
                      key={`${item.title}-${idx}`}
                      id={`svc-process-step-${idx}`}
                      ref={(el) => {
                        articleRefs.current[idx] = el;
                      }}
                      initial={
                        reduceMotion ? undefined : { opacity: 0, y: 22 }
                      }
                      whileInView={
                        reduceMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(idx * 0.05, 0.2),
                        ease: EASE_OUT,
                      }}
                      onClick={() => scrollToStep(idx)}
                      className="group relative flex cursor-pointer items-start gap-4 md:gap-6"
                    >
                      {/* Animated Timeline Node */}
                      <div
                        ref={(el) => {
                          nodeRefs.current[idx] = el;
                        }}
                        className="relative z-10 mt-5 flex shrink-0 items-center justify-center"
                      >
                        <motion.div
                          animate={
                            reduceMotion
                              ? undefined
                              : { scale: isActive ? 1.08 : 1 }
                          }
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 24,
                          }}
                          className={`relative flex size-[44px] items-center justify-center rounded-full border text-[13px] font-bold tabular-nums transition-all duration-300 md:size-[52px] md:text-[14px] ${
                            isActive
                              ? "border-[#111111] bg-[#111111] text-white shadow-[0_10px_24px_rgba(17,17,17,0.2)]"
                              : isPast
                                ? "border-[#111111]/30 bg-white text-[#111111] shadow-[0_3px_10px_rgba(15,23,42,0.06)]"
                                : "border-black/[0.1] bg-white text-[#6f6f6f] shadow-[0_4px_12px_rgba(15,23,42,0.05)] group-hover:border-[#111111]/40 group-hover:text-[#111111]"
                          }`}
                        >
                          {isActive && !reduceMotion && (
                            <motion.span
                              layoutId="process-node-halo"
                              transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 28,
                              }}
                              className="pointer-events-none absolute -inset-[5px] rounded-full border border-[#111111]/20"
                            />
                          )}
                          <span>{isPast ? "✓" : stepNum}</span>
                        </motion.div>
                      </div>

                      {/* Soft Pastel Gradient Step Card matching Services cards */}
                      <motion.div
                        whileHover={reduceMotion ? undefined : { y: -3 }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 26,
                        }}
                        className={`relative flex-1 overflow-hidden rounded-[20px] border bg-gradient-to-br ${gradient} p-6 transition-all duration-300 md:p-7 ${
                          isActive
                            ? "border-[rgba(17,17,17,0.16)] shadow-[0_18px_42px_-16px_rgba(17,17,17,0.13)]"
                            : "border-[rgba(17,17,17,0.06)] shadow-[0_4px_18px_-12px_rgba(17,17,17,0.06)] hover:border-[rgba(17,17,17,0.14)] hover:shadow-[0_14px_32px_-14px_rgba(17,17,17,0.1)]"
                        }`}
                      >
                        {item.title?.trim() && (
                          <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#111111] md:text-[22px]">
                            {item.title.trim()}
                          </h3>
                        )}

                        {item.description?.trim() && (
                          <p className="mt-2.5 max-w-[680px] text-[14.5px] leading-[24px] text-[#494c52] md:text-[15px] md:leading-[25px]">
                            {stripHtml(item.description)}
                          </p>
                        )}

                        {points.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {points.map((point, ptIdx) => (
                              <li
                                key={ptIdx}
                                className="inline-flex items-center rounded-full border border-[rgba(17,17,17,0.08)] bg-white/80 px-3 py-1 text-[12px] font-medium leading-[16px] text-[#333333] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-xs"
                              >
                                {point!.trim()}
                              </li>
                            ))}
                          </ul>
                        )}
                      </motion.div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
