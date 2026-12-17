"use client";

import { useEffect, useState } from "react";

export interface FaqItem {
  num?: string;
  question?: string | null;
  answer?: string | null;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    num: "01",
    question: "What services does PulsePlay Digital offer?",
    answer:
      "PulsePlay Digital offers a range of digital services, including AI solutions, SEO, creative and branding, UI/UX design, website and software development, digital marketing, content production and technology consulting.",
  },
  {
    num: "02",
    question: "How can AI help transform my business?",
    answer:
      "Agentic AI and workflow automation streamline repetitive operations, personalize customer journeys, and connect internal tools so your teams can focus on high-value strategy and creative growth.",
  },
  {
    num: "03",
    question: "Do you develop custom websites and software?",
    answer:
      "Yes. We build AI search-optimized websites, headless CMS platforms, e-commerce storefronts, mobile apps, and bespoke enterprise software tailored to your stack and growth goals.",
  },
  {
    num: "04",
    question: "What digital products does PulsePlay Digital offer?",
    answer:
      "Our product suite includes Thrico (gamified community infrastructure), AI Agents, Event Pulse (event management tech), University Software's, and our Knowledge Management Portal.",
  },
  {
    num: "05",
    question: "How do I get started with a project?",
    answer:
      "Use the contact form or book a 30-minute strategy call. We'll review your goals, audit your current digital and AI readiness, and propose a clear roadmap.",
  },
];

interface FaqSectionProps {
  heading?: string;
  subHeading?: string;
  description?: string;
  items?: FaqItem[];
  supportUrlParam?: boolean;
  borderTop?: boolean;
  className?: string;
  containerClassName?: string;
}

export function FaqSection({
  heading = "Everything You Need to Know,",
  subHeading = "All in One Place.",
  description = "Everything you need to know about our services, products, AI capabilities, and how we turn ambitious ideas into meaningful outcomes.",
  items = DEFAULT_FAQS,
  supportUrlParam = false,
  borderTop = false,
  className = "",
  containerClassName = "max-w-[1440px] px-6 md:px-10",
}: FaqSectionProps) {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!supportUrlParam) return;
    const param = new URLSearchParams(window.location.search).get("faq-open");
    if (param) {
      const idx = Number.parseInt(param, 10) - 1;
      if (idx >= 0 && idx < items.length) {
        const rafId = requestAnimationFrame(() => setOpenFaq(idx));
        return () => cancelAnimationFrame(rafId);
      }
    }
  }, [supportUrlParam, items.length]);

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="faq-heading"
      className={`relative z-10 w-full bg-white py-[80px] ${
        borderTop ? "border-t border-black/[0.06]" : ""
      } ${className}`}
    >
      <div
        className={`mx-auto flex flex-col items-center gap-[42px] ${containerClassName}`}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 id="faq-heading" className="text-[#111111]">
            <span className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]">
              {heading}
            </span>
            {subHeading && (
              <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
                {subHeading}
              </span>
            )}
          </h2>
          {description && (
            <p className="max-w-[640px] text-[15.5px] leading-[26px] text-[#6f6f6f] md:text-[17px] md:leading-[28px]">
              {description}
            </p>
          )}
        </div>

        <div className="flex w-full flex-col gap-1">
          {items.map((faq, idx) => {
            const isOpen = openFaq === idx;
            const num = faq.num || String(idx + 1).padStart(2, "0");
            return (
              <div
                key={`${num}-${faq.question || idx}`}
                className={`transition-colors duration-200 ${
                  isOpen
                    ? "rounded-[16px] bg-[#f7f7f7] px-6 py-5 md:px-7 md:py-6"
                    : "border-b border-black/[0.08] px-6 py-5 md:px-7"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-5 md:gap-6">
                    <span
                      className={`font-serif-italic w-[24px] shrink-0 text-[14px] md:text-[15px] ${
                        isOpen ? "text-[#e27a53]" : "text-[#b5b5b5]"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="text-[15.5px] font-semibold leading-[1.35] text-[#111111] md:text-[17px]">
                      {faq.question}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`flex size-[30px] shrink-0 items-center justify-center rounded-full text-[16px] font-medium transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#111111] text-white"
                        : "bg-[#f3f3f3] text-[#111111]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {faq.answer && (
                      <p className="mt-2.5 pl-[44px] pr-10 text-[14px] leading-[22px] text-[#6f6f6f] md:pl-[48px] md:text-[14.5px]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

