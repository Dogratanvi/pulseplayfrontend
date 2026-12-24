"use client";

import { Suspense } from "react";
import { ContactFormCard } from "@/components/shared/ContactFormCard";
import { FaqSection } from "@/components/shared/FaqSection";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";
import { SectionShadowDivider } from "./SectionShadowDivider";

const AI_ERA_POINTS = [
  "Tell Your Stories",
  "Reach Your Customers",
  "Grow Your Revenues",
];

export function HomeFaqSection({
  borderTop = false,
  containerClassName,
}: {
  borderTop?: boolean;
  containerClassName?: string;
}) {
  return (
    <FaqSection
      supportUrlParam
      borderTop={borderTop}
      containerClassName={containerClassName}
    />
  );
}

export function BuildForAiEraContactSection({
  id = "contact",
  sectionClassName = "bg-white py-[64px] xl:py-[96px]",
}: {
  id?: string;
  sectionClassName?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby="contact-heading"
      className={`relative z-10 w-full ${sectionClassName}`}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="relative overflow-hidden rounded-[28px] border border-black/[0.05] bg-gradient-to-br from-[#f3effd] via-[#f9f6fb] to-[#fdf1e6] px-6 py-10 sm:p-10 lg:p-14">
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <Reveal variant="blur" className="flex flex-col gap-5">
              <h2 id="contact-heading" className="text-[#111111]">
                <AnimatedSplitText
                  text="Have a Vision?"
                  className="block text-[34px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[48px]"
                />
                <AnimatedSplitText
                  text="Let's Bring It to Life,"
                  delay={0.1}
                  className="block text-[34px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[42px] xl:text-[48px]"
                />
                <InteractiveItalicText
                  delay={0.2}
                  className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
                >
                  Your Ideas. Our Expertise.
                </InteractiveItalicText>
              </h2>
              <p className="max-w-[520px] text-[15.5px] font-normal leading-[26px] text-[#5c5f66] md:text-[16.5px] md:leading-[28px]">
                Whether you're looking to grow your brand, strengthen your digital presence, explore creative possibilities, or build intelligent solutions, we're here to understand your needs and find the right way forward.
              </p>
              <ul className="mt-2 flex flex-col gap-3.5">
                {AI_ERA_POINTS.map((text) => (
                  <li
                    key={text}
                    className="group flex cursor-default items-center gap-3"
                  >
                    <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#111111] text-white transition-transform duration-200 group-hover:scale-110">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2.5 6.2L4.9 8.6L9.5 3.6"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[15px] font-semibold leading-[22px] text-[#111111] transition-transform duration-200 group-hover:translate-x-1">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="card" delay={120}>
              <Suspense
                fallback={
                  <div className="min-h-[520px] animate-pulse rounded-[20px] border border-black/[0.05] bg-white p-6 shadow-[0_12px_36px_-14px_rgba(17,17,17,0.08)] sm:p-8" />
                }
              >
                <ContactFormCard />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactAndFaqSection() {
  return (
    <>
      {/* Build for the AI Era / Contact Form */}
      <BuildForAiEraContactSection />

      <SectionShadowDivider />

      {/* FAQs Section */}
      <HomeFaqSection containerClassName="max-w-[1440px] px-6 md:px-10" />
    </>
  );
}

