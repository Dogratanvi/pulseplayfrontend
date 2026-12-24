"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { Reveal } from "@/components/home/Reveal";

export interface LegalSection {
  id: string;
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  titlePrimary: string;
  titleItalic: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalPageLayout({
  titlePrimary,
  titleItalic,
  subtitle,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    if (sections.length === 0) return;

    const handleScroll = () => {
      const offset = 150;
      let current = sections[0].id;

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = sec.id;
        }
      }

      // Highlight the last section when scrolled to the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = sections[sections.length - 1].id;
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />

      <main className="relative flex-1 overflow-x-clip bg-white">
        <AmbientPastelBg />

        {/* Page Hero */}
        <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-12 pt-14 text-center md:px-10 md:pb-16 md:pt-20">
          <Reveal
            variant="up"
            immediate
            className="flex max-w-[760px] flex-col items-center gap-4"
          >
            <h1 className="text-[#111111]">
              <span className="text-[36px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[48px] xl:text-[54px]">
                {titlePrimary}{" "}
              </span>
              <span className="font-serif-italic text-[38px] font-normal leading-[1.12] md:text-[50px] xl:text-[56px]">
                {titleItalic}
              </span>
            </h1>

            <p className="max-w-[640px] text-[15px] font-normal leading-[26px] text-[#6f6f6f] md:text-[17px] md:leading-[28px]">
              {subtitle}
            </p>

            <p className="mt-1 text-[13px] font-medium text-[#8a8a8a]">
              Last updated: {lastUpdated}
            </p>
          </Reveal>
        </section>

        {/* Content Body */}
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 md:px-10 md:pb-28">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[270px_1fr]">
            {/* Sticky Sidebar Navigation with Active Scroll-Spy */}
            <aside className="flex flex-col gap-5 lg:sticky lg:top-[110px] lg:self-start">
              <div className="rounded-[20px] border border-black/[0.06] bg-white/90 p-5 shadow-[0_12px_36px_-18px_rgba(17,17,17,0.08)] backdrop-blur-sm">
                <p className="mb-3 text-[12px] font-semibold tracking-[0.8px] text-[#8a8a8a] uppercase">
                  On This Page
                </p>
                <nav aria-label="Table of contents" className="flex flex-col gap-1.5">
                  {sections.map((sec) => {
                    const isActive = activeId === sec.id;
                    return (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        onClick={() => setActiveId(sec.id)}
                        className={`flex items-baseline gap-2.5 rounded-[10px] px-3 py-2 text-[13.5px] transition-all duration-200 ${isActive
                          ? "bg-[#111111] font-medium text-white shadow-[0_6px_16px_-8px_rgba(17,17,17,0.45)]"
                          : "text-[#5c5c5c] hover:bg-[#f6f5f4] hover:text-[#111111]"
                          }`}
                      >
                        <span
                          className={`font-serif-italic text-[14px] ${isActive ? "text-white/70" : "text-[#9a9a9a]"
                            }`}
                        >
                          {sec.num}
                        </span>
                        <span className="leading-[1.35]">{sec.title}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Legal Sections Card */}
            <article className="rounded-[24px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_12px_36px_-16px_rgba(17,17,17,0.08)] md:p-10">
              <div className="flex flex-col divide-y divide-black/[0.07]">
                {sections.map((sec, idx) => (
                  <div
                    key={sec.id}
                    id={sec.id}
                    className={`scroll-mt-[110px] ${idx === 0 ? "pb-8" : "py-8"
                      }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif-italic text-[22px] text-[#9a9a9a]">
                        {sec.num}
                      </span>
                      <h2 className="text-[20px] font-semibold leading-[1.3] text-[#111111] md:text-[22px]">
                        {sec.title}
                      </h2>
                    </div>

                    <div className="mt-3.5 flex flex-col gap-3 pl-0 md:pl-[34px]">
                      {sec.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-[15px] font-normal leading-[26px] text-[#555555]"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className="mt-1 flex flex-col gap-2 pl-5 text-[15px] leading-[25px] text-[#555555] list-disc">
                          {sec.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Box */}
              <div className="mt-2 rounded-[18px] border border-black/[0.06] bg-[#faf9f7] p-6">
                <h3 className="text-[17px] font-semibold text-[#111111]">
                  Questions about this policy?
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[24px] text-[#5c5c5c]">
                  If you have any questions or requests regarding your rights or
                  our legal policies, please contact{" "}
                  <strong className="font-semibold text-[#111111]">
                    PulsePlay Digital Private Limited
                  </strong>{" "}
                  at{" "}
                  <a
                    href="mailto:info@pulseplaydigital.com"
                    className="font-medium text-[#111111] underline underline-offset-4 hover:opacity-75"
                  >
                    info@pulseplaydigital.com
                  </a>{" "}
                  or visit our{" "}
                  <Link
                    href="/contact"
                    className="font-medium text-[#111111] underline underline-offset-4 hover:opacity-75"
                  >
                    Contact page
                  </Link>
                  .
                </p>
                <p className="mt-2 text-[13.5px] text-[#7a7a7a]">
                  Sushma Cottage, Ram Nagar, Dharamshala 176215, Himachal Pradesh, India · Tel: +91 91751 00108
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <BuildForAiEraContactSection />

      <Footer />
    </div>
  );
}
