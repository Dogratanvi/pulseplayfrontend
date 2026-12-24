"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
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

// PulsePlay exact theme pastel palette (from AmbientPastelBg & Testimonials)
const THEME_SURFACES = [
  {
    bg: "#efeafd",
    glow: "rgba(220,214,244,0.85)",
    ring: "rgba(17,18,24,0.08)",
    label: "Discovery",
  },
  {
    bg: "#fbf3ec",
    glow: "rgba(249,220,196,0.85)",
    ring: "rgba(17,18,24,0.08)",
    label: "Strategy",
  },
  {
    bg: "#e8f5ee",
    glow: "rgba(207,232,218,0.85)",
    ring: "rgba(17,18,24,0.08)",
    label: "Structure",
  },
  {
    bg: "#edf3fb",
    glow: "rgba(209,226,248,0.85)",
    ring: "rgba(17,18,24,0.08)",
    label: "Craft",
  },
  {
    bg: "#fdeff3",
    glow: "rgba(248,214,226,0.85)",
    ring: "rgba(17,18,24,0.08)",
    label: "Refine",
  },
  {
    bg: "#f5f2eb",
    glow: "rgba(232,226,210,0.85)",
    ring: "rgba(17,18,24,0.08)",
    label: "Deliver",
  },
];

function renderAccentHeading(raw?: string | null) {
  const trimmed = raw?.trim() || "";
  if (!trimmed) return null;
  const words = trimmed.split(/\s+/);
  if (words.length >= 2) {
    const lastWord = words.pop();
    return (
      <>
        <span className="block text-[34px] font-bold leading-[1.15] text-[#111111] md:text-[42px] xl:text-[48px]">
          {words.join(" ")}
        </span>
        <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] text-[#111111] md:text-[44px] xl:text-[48px]">
          {lastWord}
        </span>
      </>
    );
  }
  return (
    <span className="block text-[34px] font-bold leading-[1.15] text-[#111111] md:text-[42px] xl:text-[48px]">
      {trimmed}
    </span>
  );
}

export function AnimatedProcessSection({
  heading,
  description,
  items,
}: AnimatedProcessSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalSteps = items.length;
  const enableScrollDrive = totalSteps > 1 && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!enableScrollDrive) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * totalSteps);
    setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
  });

  if (totalSteps === 0 && !heading?.trim() && !description?.trim()) {
    return null;
  }

  const safeIdx = Math.min(activeIndex, Math.max(0, totalSteps - 1));
  const activeItem = items[safeIdx];
  const activeTheme = THEME_SURFACES[safeIdx % THEME_SURFACES.length];
  const activePoints = (activeItem?.points ?? []).filter((p) => p?.trim());
  const stepNum = String(safeIdx + 1).padStart(2, "0");

  const handleSelectStep = (idx: number) => {
    const clampedIdx = Math.max(0, Math.min(totalSteps - 1, idx));
    setActiveIndex(clampedIdx);

    if (
      enableScrollDrive &&
      typeof window !== "undefined" &&
      window.innerWidth >= 1024 &&
      trackRef.current
    ) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollableDistance =
        trackRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance > 0) {
        const targetFraction =
          totalSteps === 1 ? 0 : (clampedIdx + 0.15) / totalSteps;
        window.scrollTo({
          top: trackTop + scrollableDistance * Math.min(targetFraction, 0.99),
          behavior: "smooth",
        });
      }
    }
  };

  // Scroll height on desktop: gives smooth breathing room per step
  const trackStyle =
    totalSteps > 1
      ? { minHeight: `${Math.max(totalSteps * 55, 220)}vh` }
      : undefined;

  return (
    <section className="relative z-10 w-full bg-white">
      {/* Desktop scroll-driven pinned track */}
      <div
        ref={trackRef}
        style={trackStyle}
        className="relative hidden lg:block"
      >
        <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden py-16">
          {/* Smooth theme-colored ambient glow reacting to active step */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-all duration-700 ease-out"
            style={{
              background: `radial-gradient(ellipse 60% 55% at 72% 52%, ${activeTheme.glow} 0%, rgba(255,255,255,0) 72%)`,
            }}
          />

          <div className="relative mx-auto w-full max-w-[1320px] px-10">
            {/* Centered Header matching Home Page */}
            {(heading?.trim() || description?.trim()) && (
              <div className="mx-auto mb-10 flex max-w-[900px] flex-col items-center gap-[14px] text-center">
                {heading?.trim() && (
                  <h2 className="text-[#111111]">
                    {renderAccentHeading(heading)}
                  </h2>
                )}
                {description?.trim() && (
                  <p className="max-w-[700px] text-[16px] font-normal leading-[26px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
                    {stripHtml(description)}
                  </p>
                )}
              </div>
            )}

            {/* Interactive Tab Rail with shared layoutId pill (clean titles, no repeated numbers) */}
            {totalSteps > 1 && (
              <div className="mb-10">
                <div
                  role="tablist"
                  aria-label="Process steps"
                  className="flex flex-wrap items-center gap-1.5 rounded-full border border-black/[0.07] bg-[#f7f6f4]/90 p-1.5 backdrop-blur-xs"
                >
                  {items.map((item, idx) => {
                    const isActive = safeIdx === idx;
                    return (
                      <button
                        key={`tab-${item.title}-${idx}`}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        className={`relative flex-1 cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-white"
                            : "text-[#5c5f66] hover:text-[#111218]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="process-active-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 340,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-[#111218] shadow-[0_6px_18px_rgba(17,18,24,0.22)]"
                          />
                        )}
                        <span className="relative z-10 truncate">
                          {item.title?.trim() || `Step ${idx + 1}`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Scroll-linked continuous progress hairline */}
                <div
                  aria-hidden="true"
                  className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-black/[0.06]"
                >
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
                    className="h-full w-full bg-[#111218]"
                  />
                </div>
              </div>
            )}

            {/* Main Creative Split Stage (Content morphs on scroll / tab click) */}
            <div className="grid grid-cols-[1.15fr_0.85fr] items-center gap-14">
              {/* Left: Active Step Editorial Content */}
              <div className="relative min-h-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={safeIdx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-start"
                  >
                    <span className="font-serif-italic text-[22px] text-[#111218]">
                      Step {stepNum}
                    </span>

                    {activeItem?.title?.trim() && (
                      <h3 className="mt-4 text-[38px] font-bold leading-[1.12] tracking-[-0.03em] text-[#111218] xl:text-[46px]">
                        {activeItem.title.trim()}
                      </h3>
                    )}

                    {activeItem?.description?.trim() && (
                      <p className="mt-5 max-w-[560px] text-[16.5px] leading-[28px] text-[#55575f] xl:text-[18px] xl:leading-[30px]">
                        {stripHtml(activeItem.description)}
                      </p>
                    )}

                    {activePoints.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {activePoints.map((pt, ptIdx) => (
                          <li
                            key={ptIdx}
                            className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-1.5 text-[13px] font-medium text-[#222222]"
                          >
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-[#111218]"
                            />
                            {pt!.trim()}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Controls + Scroll Cue */}
                {totalSteps > 1 && (
                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectStep(safeIdx - 1)}
                        disabled={safeIdx === 0}
                        aria-label="Previous step"
                        className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-black/[0.12] bg-white text-[#111218] transition hover:border-[#111218] hover:bg-[#111218] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-black/[0.12] disabled:hover:bg-white disabled:hover:text-[#111218]"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M10 3.5L5.5 8L10 12.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectStep(safeIdx + 1)}
                        disabled={safeIdx === totalSteps - 1}
                        aria-label="Next step"
                        className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-black/[0.12] bg-white text-[#111218] transition hover:border-[#111218] hover:bg-[#111218] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-black/[0.12] disabled:hover:bg-white disabled:hover:text-[#111218]"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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
                    <span className="text-[12.5px] font-medium text-[#8a8d94]">
                      {safeIdx < totalSteps - 1
                        ? "Scroll or click tabs to explore the next step"
                        : "Final step — ready to launch"}
                    </span>
                  </div>
                )}
              </div>

              {/* Right: Sculpted Theme Pastel Visual Stage */}
              <div
                className="relative flex aspect-[4/3.6] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-black/[0.06] p-8 transition-colors duration-700 ease-out"
                style={{ backgroundColor: activeTheme.bg }}
              >
                {/* Decorative concentric orbital rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 size-[320px] rounded-full border border-black/[0.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-16 size-[260px] rounded-full border border-black/[0.05]"
                />

                {/* Top pill label */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#111218] uppercase backdrop-blur-xs">
                    {activeTheme.label}
                  </span>
                </div>

                {/* Live Mini Journey Checklist inside stage (clean dots/checks, no repeated numbers) */}
                <ol className="relative z-10 mt-auto flex flex-col gap-2">
                  {items.map((step, sIdx) => {
                    const isDone = sIdx < safeIdx;
                    const isCurrent = sIdx === safeIdx;
                    return (
                      <li key={`mini-${step.title}-${sIdx}`}>
                        <button
                          type="button"
                          onClick={() => handleSelectStep(sIdx)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-full px-4 py-2.5 text-left text-[13px] transition-all duration-300 ${
                            isCurrent
                              ? "bg-[#111218] font-semibold text-white shadow-[0_8px_20px_rgba(17,18,24,0.18)]"
                              : isDone
                                ? "bg-white/65 text-[#111218]/75 hover:bg-white"
                                : "bg-white/40 text-[#111218]/50 hover:bg-white/75 hover:text-[#111218]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <span
                              className={`flex size-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                                isCurrent
                                  ? "bg-white text-[#111218]"
                                  : isDone
                                    ? "bg-[#111218]/15 text-[#111218]"
                                    : "bg-black/[0.08]"
                              }`}
                            >
                              {isDone ? "✓" : isCurrent ? "•" : ""}
                            </span>
                            <span className="truncate">
                              {step.title?.trim() || `Step ${sIdx + 1}`}
                            </span>
                          </span>
                          {isCurrent && (
                            <span className="shrink-0 text-[11px] font-medium text-white/75">
                              Active
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet clean tab experience (no scroll-jacking on small screens) */}
      <div className="px-6 py-16 md:px-10 lg:hidden">
        <div className="mx-auto max-w-[720px]">
          {/* Centered Header matching Home Page */}
          {(heading?.trim() || description?.trim()) && (
            <div className="mx-auto mb-8 flex max-w-[720px] flex-col items-center gap-[12px] text-center">
              {heading?.trim() && (
                <h2 className="text-[#111111]">
                  {renderAccentHeading(heading)}
                </h2>
              )}
              {description?.trim() && (
                <p className="max-w-[560px] text-[15px] leading-[25px] text-[#6f6f6f]">
                  {stripHtml(description)}
                </p>
              )}
            </div>
          )}

          {totalSteps > 1 && (
            <div
              role="tablist"
              aria-label="Process steps"
              className="mb-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((item, idx) => {
                const isActive = safeIdx === idx;
                return (
                  <button
                    key={`mob-tab-${item.title}-${idx}`}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? "border-[#111218] bg-[#111218] text-white"
                        : "border-black/[0.08] bg-[#f7f6f4] text-[#5c5f66]"
                    }`}
                  >
                    {item.title?.trim() || `Step ${idx + 1}`}
                  </button>
                );
              })}
            </div>
          )}

          <div
            className="relative overflow-hidden rounded-[24px] border border-black/[0.06] p-6 transition-colors duration-500 sm:p-8"
            style={{ backgroundColor: activeTheme.bg }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`mob-panel-${safeIdx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <span className="font-serif-italic text-[20px] text-[#111218]">
                  Step {stepNum}
                </span>
                {activeItem?.title?.trim() && (
                  <h3 className="mt-3 text-[24px] font-bold leading-[1.2] text-[#111218] sm:text-[28px]">
                    {activeItem.title.trim()}
                  </h3>
                )}
                {activeItem?.description?.trim() && (
                  <p className="mt-3 text-[15px] leading-[25px] text-[#4b4e54]">
                    {stripHtml(activeItem.description)}
                  </p>
                )}
                {activePoints.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {activePoints.map((pt, ptIdx) => (
                      <li
                        key={ptIdx}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1 text-[12.5px] font-medium text-[#111218]"
                      >
                        <span className="size-1.5 rounded-full bg-[#111218]" />
                        {pt!.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
