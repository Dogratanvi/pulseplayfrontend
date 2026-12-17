"use client";

import { ContactFormCard } from "@/components/shared/ContactFormCard";
import { FaqSection } from "@/components/shared/FaqSection";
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

export function ContactAndFaqSection() {
  return (
    <>
      {/* Build for the AI Era / Contact Form */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="w-full bg-white py-[80px] xl:py-[110px]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-[48px] px-6 md:px-10 lg:grid-cols-2">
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
      <HomeFaqSection containerClassName="max-w-[1440px] px-6 md:px-10" />
    </>
  );
}

