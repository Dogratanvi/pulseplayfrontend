"use client";

import { Reveal } from "@/components/home/Reveal";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import {
  BuildForAiEraContactSection,
  HomeFaqSection,
} from "@/components/home/ContactAndFaqSection";

export function ContactClient() {
  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Shared ambient pastel radial glow background */}
      <AmbientPastelBg />

      {/* Page Hero */}
      <section
        aria-labelledby="contact-page-heading"
        className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-8 pt-14 text-center md:px-10 md:pb-12 md:pt-20"
      >
        <Reveal
          variant="up"
          immediate
          className="flex max-w-[780px] flex-col items-center gap-[16px]"
        >
          <h1 id="contact-page-heading" className="text-[#111111]">
            <span className="block text-[36px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[48px] xl:text-[54px]">
              Every Great Idea,
            </span>
            <span className="font-serif-italic mt-1 block text-[38px] font-normal leading-[1.12] md:text-[50px] xl:text-[56px]">
              Starts With a Conversation.
            </span>
          </h1>
          <p className="max-w-[660px] text-[15px] font-normal leading-[26px] text-[#6f6f6f] md:text-[17px] md:leading-[28px]">
            Have an ambitious idea, a business challenge, or a vision for
            AI-powered growth? Let&apos;s bring strategy, creativity, and
            intelligent technology together to turn possibilities into
            meaningful business outcomes.
          </p>
        </Reveal>
      </section>

      {/* Same Two-Column Pastel Contact Card as Home Page */}
      <BuildForAiEraContactSection
        id="contact-form"
        sectionClassName="bg-transparent pb-10 pt-2 md:pb-12 md:pt-4"
      />

      {/* Contact Us Info Bar */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 md:px-10 md:pb-20">
        <Reveal variant="up" delay={100}>
          <div className="rounded-[24px] border border-[rgba(17,17,17,0.06)] bg-white/95 p-6 shadow-[0_12px_36px_-16px_rgba(17,17,17,0.08)] md:p-7">
            <h2 className="mb-4 text-[18px] font-semibold text-[#111111]">
              Contact Us
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-center">
              <a
                href="tel:+919175100108"
                className="flex items-center gap-3 text-[14px] text-[#5c5c5c] transition-colors hover:text-[#111111]"
              >
                <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#eef3ff] text-[#3b82f6]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[15px]"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span>+91 91751 00108</span>
              </a>

              <a
                href="mailto:info@pulseplaydigital.com"
                className="flex items-center gap-3 text-[14px] text-[#5c5c5c] transition-colors hover:text-[#111111]"
              >
                <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#fcebf1] text-[#db2777]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[15px]"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="truncate">info@pulseplaydigital.com</span>
              </a>

              <div className="flex items-start gap-3 text-[14px] leading-[22px] text-[#5c5c5c]">
                <span className="mt-0.5 flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#eaf7ef] text-[#16a34a]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[15px]"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>
                  Sushma Cottage, Ram Nagar, Dharamshala 176215, Himachal Pradesh, India
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Existing Home Page FAQ Section (stacked layout) */}
      <HomeFaqSection borderTop />
    </div>
  );
}
