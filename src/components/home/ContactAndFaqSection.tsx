"use client";

import { useEffect, useState } from "react";
import { ContactFormCard } from "@/components/shared/ContactFormCard";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";

const AI_ERA_POINTS = [
  {
    icon: "/images/home/9feb0.svg",
    text: "Build intelligent AI agents for real business needs.",
  },
  {
    icon: "/images/home/c1eea.svg",
    text: "Automate workflows with human oversight.",
  },
  {
    icon: "/images/home/83fa5.svg",
    text: "Scale innovation into measurable outcomes.",
  },
];

const FAQS = [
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
      "Use the contact form above or book a 30-minute strategy call. We'll review your goals, audit your current digital and AI readiness, and propose a clear roadmap.",
  },
];

export function HomeFaqSection({
  layout = "split",
}: {
  layout?: "split" | "stacked";
}) {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("faq-open");
    if (param) {
      const idx = Number.parseInt(param, 10) - 1;
      if (idx >= 0 && idx < FAQS.length) {
        const rafId = requestAnimationFrame(() => setOpenFaq(idx));
        return () => cancelAnimationFrame(rafId);
      }
    }
  }, []);

  const isStacked = layout === "stacked";

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full bg-white pb-[80px] pt-[20px] xl:pb-[120px]"
    >
      <div
        className={
          isStacked
            ? "mx-auto flex max-w-[1200px] flex-col items-center gap-[40px] px-6"
            : "mx-auto grid max-w-[1200px] grid-cols-1 gap-[40px] px-6 lg:grid-cols-[0.42fr_0.58fr]"
        }
      >
        <Reveal
          variant="blur"
          className={
            isStacked
              ? "flex max-w-[680px] flex-col items-center gap-[16px] text-center"
              : "flex flex-col gap-[16px]"
          }
        >
          <h2 id="faq-heading" className="text-[#111111]">
            <span className="block text-[30px] font-semibold leading-[1.2] md:text-[36px]">
              Everything You Need to Know,
            </span>
            <span className="font-serif-italic block text-[32px] font-normal leading-[1.2] md:text-[36px]">
              All in One Place.
            </span>
          </h2>
          <p className="text-[16px] font-normal leading-[26px] text-[#6f6f6f]">
            Everything you need to know about our services, products, AI
            capabilities, and how we turn ambitious ideas into meaningful
            outcomes.
          </p>
        </Reveal>

        <Reveal
          variant="up"
          delay={100}
          className="flex w-full flex-col divide-y divide-[rgba(17,17,17,0.08)] border-b border-[rgba(17,17,17,0.08)]"
        >
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.num} className="py-[20px]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center gap-[20px] text-left"
                >
                  <span className="font-serif-italic w-[36px] shrink-0 text-[22px] leading-[28.6px] tracking-[-0.22px] text-[#9a9a9a]">
                    {faq.num}
                  </span>
                  <span className="flex-1 text-[18px] font-semibold leading-[1.35] text-[#111111]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#f5f4f2] text-[18px] font-medium text-[#111111] transition-transform duration-200 ${isOpen ? "rotate-45" : ""
                      }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-3 pl-[56px] pr-10 text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#6f6f6f]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export function ContactAndFaqSection() {
  return (
    <>
      {/* Build for the AI Era / Contact Form */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full bg-white py-[80px] xl:py-[110px]"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[48px] px-6 lg:grid-cols-2">
          <Reveal variant="blur" className="flex flex-col gap-[24px]">
            <h2 id="contact-heading" className="text-[#111111]">
              <AnimatedSplitText
                text="Build for the AI Era"
                className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
              />
              <InteractiveItalicText
                delay={0.2}
                className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
              >
                Lead What&apos;s Coming Next.
              </InteractiveItalicText>
            </h2>
            <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
              Let&apos;s bring human intelligence and Agentic AI together to
              create smarter systems, transform business operations, and unlock
              possibilities beyond traditional technology.
            </p>
            <ul className="mt-2 flex flex-col gap-4">
              {AI_ERA_POINTS.map((point) => (
                <li
                  key={point.text}
                  className="group flex cursor-default items-center gap-3"
                >
                  <span className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-[#f5f4f2] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#111111] group-hover:[&_img]:invert">
                    <img alt="" src={point.icon} className="size-[16px]" />
                  </span>
                  <span className="text-[16px] font-medium leading-[24px] text-[#1e1e1e] transition-transform duration-200 group-hover:translate-x-1">
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="card" delay={120}>
            <ContactFormCard />
          </Reveal>
        </div>
      </section>

      {/* FAQs Section */}
      <HomeFaqSection />
    </>
  );
}

