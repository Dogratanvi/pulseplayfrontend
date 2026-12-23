"use client";

import { useEffect, useState } from "react";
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

export function AnimatedProcessSection({
  heading,
  description,
  items,
}: AnimatedProcessSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const totalSteps = items.length;

  // Scroll-spy matching Case Study Detail page
  useEffect(() => {
    if (totalSteps <= 1 || typeof window === "undefined") return;

    const elements = items
      .map((_, idx) => document.getElementById(`svc-process-step-${idx}`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          const parsed = Number.parseInt(
            visible.target.id.replace("svc-process-step-", ""),
            10
          );
          if (!Number.isNaN(parsed)) {
            setActiveIndex(parsed);
          }
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items, totalSteps]);

  const handleSelectStepTab = (idx: number) => {
    setActiveIndex(idx);
    const el = document.getElementById(`svc-process-step-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative z-10 w-full overflow-x-clip bg-white py-16 md:py-24">
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Heading & Description */}
        {(heading?.trim() || description?.trim()) && (
          <div className="mb-10 max-w-[760px]">
            {heading?.trim() && (
              <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#111218] md:text-[38px] xl:text-[42px]">
                {heading.trim()}
              </h2>
            )}
            {description?.trim() && (
              <p className="mt-3 text-[15px] leading-[26px] text-[#6f6f6f] md:text-[16px]">
                {stripHtml(description)}
              </p>
            )}
          </div>
        )}

        {/* Mobile horizontal tabs (hidden when only 1 step) */}
        {totalSteps > 1 && (
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {items.map((item, idx) => {
              const isActive = activeIndex === idx;
              const stepNum = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={`mobile-${item.title}-${idx}`}
                  type="button"
                  onClick={() => handleSelectStepTab(idx)}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-[13px] transition-colors ${
                    isActive
                      ? "bg-[#111218] font-medium text-white"
                      : "bg-[#f4f4f6] text-[#6f6f6f] hover:text-[#111218]"
                  }`}
                >
                  {item.title?.trim() || `Step ${stepNum}`}
                </button>
              );
            })}
          </div>
        )}

        {/* Sticky left tab index + stacked scroll-spy cards (matching Case Study Detail page, no black borders) */}
        <div
          className={
            totalSteps > 1
              ? "grid grid-cols-1 items-start gap-10 lg:grid-cols-[240px_1fr] xl:gap-16"
              : "flex flex-col"
          }
        >
          {totalSteps > 1 && (
            <aside className="hidden lg:sticky lg:top-[104px] lg:block lg:self-start">
              <nav
                aria-label="Process steps"
                className="flex flex-col border-l border-black/[0.08]"
              >
                {items.map((item, idx) => {
                  const isActive = activeIndex === idx;
                  const stepNum = String(idx + 1).padStart(2, "0");
                  return (
                    <button
                      key={`nav-${item.title}-${idx}`}
                      type="button"
                      onClick={() => handleSelectStepTab(idx)}
                      className={`relative -ml-px cursor-pointer border-l-2 py-2.5 pl-4 text-left text-[13.5px] leading-[1.4] transition-colors ${
                        isActive
                          ? "border-[#111218] font-semibold text-[#111218]"
                          : "border-transparent font-normal text-[#6f6f6f] hover:text-[#111218]"
                      }`}
                    >
                      {item.title?.trim() || `Step ${stepNum}`}
                    </button>
                  );
                })}
              </nav>
            </aside>
          )}

          {totalSteps > 0 && (
            <div className="flex min-w-0 flex-col gap-6 md:gap-8">
              {items.map((item, idx) => {
                const points = (item.points ?? []).filter((p) => p?.trim());
                const stepNum = String(idx + 1).padStart(2, "0");
                const isActive = activeIndex === idx;

                return (
                  <article
                    key={`${item.title}-${idx}`}
                    id={`svc-process-step-${idx}`}
                    onClick={() => handleSelectStepTab(idx)}
                    className={`scroll-mt-28 origin-center cursor-pointer rounded-[20px] bg-white p-6 transition-all duration-500 ease-out will-change-transform md:p-8 ${
                      isActive
                        ? "scale-[1.02] opacity-100 shadow-[0_14px_40px_rgba(17,18,24,0.08)]"
                        : "scale-[0.98] opacity-75 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:opacity-90"
                    }`}
                  >
                    <div className="border-b border-black/[0.06] pb-4">
                      <span className="inline-flex items-center rounded-full bg-[#f4f4f6] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#6f6f6f]">
                        Step {stepNum}
                      </span>
                      {item.title?.trim() && (
                        <h3 className="mt-2.5 text-[22px] font-bold leading-[1.25] text-[#111218] md:text-[26px]">
                          {item.title.trim()}
                        </h3>
                      )}
                    </div>

                    {item.description?.trim() && (
                      <p className="mt-4 max-w-[760px] text-[14.5px] leading-[24px] text-[#5c5f66] md:text-[15.5px] md:leading-[26px]">
                        {stripHtml(item.description)}
                      </p>
                    )}

                    {points.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {points.map((point, ptIdx) => (
                          <li
                            key={ptIdx}
                            className="inline-flex items-center rounded-full bg-[#f6f6f8] px-3.5 py-1.5 text-[12.5px] font-medium leading-[16px] text-[#333333]"
                          >
                            {point!.trim()}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
