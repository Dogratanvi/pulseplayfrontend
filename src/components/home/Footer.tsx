"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useNewsLetter } from "@/apollo/actions";
import { ActionPill } from "./ActionPill";
import { FooterShapeMatrixText } from "./FooterShapeMatrixText";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";
import { SOCIAL_LINKS } from "./SocialIcons";

const FOOTER_GROUPS = [
  {
    sections: [
      {
        title: "Products",
        items: [
          "Thrico - Gamified Community Infrastructure",
          "Event Management Software",
          "University Softwares",
          "Knowledge Management Portal",
          "AI Agents - Sales, Marketing",
        ],
      },
      {
        title: "Website Design & Development",
        items: [
          "Shopify",
          "Wordpress",
          "WooCommerce",
          "BigCommerce",
          "Wix",
          "Webflow",
          "React",
          "PHP Laravel",
          "Headless CMS",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "AI & Digital Services",
        items: [
          "AI Agents & Copilots",
          "Business Process Automation",
          "AI Chatbots & Virtual Assistants",
          "Workflow Automation",
          "RAG & Knowledge Assistants",
          "AI Integrations & API Automation",
        ],
      },
      {
        title: "Creative & Branding",
        items: [
          "UI/UX",
          "Brand Book",
          "Pitch Decks",
          "Logo Designs",
          "Product Packaging Design",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Search Engine Optimization",
        items: [
          "SEO Services",
          "SEO Audit",
          "GEO / AI SEO",
          "LLM Optimization",
          "E-commerce SEO",
          "ASO Services",
          "Technical SEO",
          "Local SEO",
          "Link Building",
          "Digital PR",
          "Enterprise SEO",
        ],
      },
      {
        title: "Strategy & Data",
        items: ["Fractional CMO", "Community As A Service", "Data Analytics"],
      },
    ],
  },
  {
    sections: [
      {
        title: "Technology, CRM & MarTech",
        items: [
          "Bespoke Software Development",
          "Mobile App Development",
          "MarTech Implementation",
          "CRM Implementation",
        ],
      },
      {
        title: "Content Marketing",
        items: [
          "Content Writing Services",
          "Content Marketing Services",
          "Guest Posting",
          "SEO Copywriting",
        ],
      },
      {
        title: "Social Media Marketing",
        items: [
          "Social Media Retainer",
          "Social Content Creation",
          "Community Management",
          "Influencer Marketing",
          "Analytics & Reporting",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "AI / Video Production",
        items: [
          "AI Brand Films",
          "Corporate Films",
          "Brand Stories",
          "Product Advertisements",
          "Youtube Marketing",
          "Employee Engagement Videos",
          "Training & Tutorial Videos",
          "Company Credentials Package",
          "Dubbing and Voice Overs",
          "Micro Dramas",
        ],
      },
      {
        title: "Performance Marketing",
        items: [
          "Chat GPT Ads",
          "Google Ads",
          "Youtube Ads",
          "Meta Ads",
          "LinkedIn Ads",
          "Reddit Ads",
          "Pinterest Ads",
        ],
      },
    ],
  },
  {
    sections: [
      {
        title: "Company",
        items: ["About Us", "Team", "Career"],
      },
      {
        title: "Resources",
        items: ["Blog", "Case Studies", "Podcast"],
      },
      {
        title: "Contact",
        items: [
          "Sushma Cottage, Ram Nagar Dharamshala 176215 Himachal Pradesh, INDIA",
          "Tel: +91 91751 00108",
        ],
      },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeNewsletter, { loading, error }] = useNewsLetter();

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(false);
    try {
      await subscribeNewsletter({
        variables: { email: email.trim() },
      });
      setSubscribed(true);
      setEmail("");
    } catch {
      // Handled via Apollo error state
    }
  };

  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-white via-white via-[30%] to-[#fbf7f2] pt-[40px]">
      {/* Pastel ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-[4%] top-[40px] h-[520px] w-[45%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(207,232,218,0.75) 0%, rgba(207,232,218,0) 70%)",
          }}
        />
        <div
          className="absolute left-[28%] top-[190px] h-[500px] w-[45%] rounded-full opacity-80 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.8) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          className="absolute right-[4%] top-0 h-[520px] w-[45%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.7) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1520px] flex-col items-center gap-[56px] px-6 md:px-10">
        {/* Pre-footer CTA */}
        <Reveal variant="up" className="flex max-w-[820px] flex-col items-center gap-[22px] text-center">
          <h2 className="text-[#111111]">
            <AnimatedSplitText
              text="Ready to Make Your Next Move?"
              className="text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
            />{" "}
            <InteractiveItalicText
              delay={0.2}
              className="font-serif-italic text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
            >
              Let&apos;s make it meaningful.
            </InteractiveItalicText>
          </h2>
          <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
            Have an ambitious idea, a business challenge, or a vision for
            what&apos;s next? Let&apos;s bring the right strategy, creativity,
            technology, and AI together to turn it into reality.
          </p>
          <div className="flex flex-col items-center gap-[18px] pt-[8px] sm:flex-row">
            <ActionPill href="/contact">Book a Strategy Call</ActionPill>
            <span className="font-serif-italic text-[20px] leading-[24px] tracking-[-0.2px] text-[#1e1e1e]">
              30 minutes. No pressure. Just possibilities.
            </span>
          </div>
        </Reveal>

        {/* Glassmorphic footer card */}
        <div className="w-full rounded-[28px] border border-white/90 bg-white/88 p-6 backdrop-blur-[10px] md:px-[48px] md:pb-[32px] md:pt-[48px]">
          <div className="flex flex-col gap-[36px]">
            {/* Newsletter banner */}
            <div className="flex flex-col items-stretch justify-between gap-[24px] rounded-[20px] border border-[rgba(0,0,0,0.1)] p-[20px] lg:flex-row lg:items-center lg:gap-[30px]">
              <div className="flex flex-1 flex-col gap-[8px]">
                <p className="text-[#111111]">
                  <span className="text-[24px] font-semibold leading-[1.2] tracking-[-0.03em] md:text-[28px]">
                    A little inspiration.{" "}
                  </span>
                  <span className="font-serif-italic text-[26px] font-normal leading-[1.2] tracking-[-0.03em] md:text-[30px]">
                    A lot of growth.
                  </span>
                </p>
                <p className="text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#6f6f6f]">
                  One short email packed with creative ideas, AI trends, digital
                  strategies and growth insights worth knowing.
                </p>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                <form
                  onSubmit={handleSubscribe}
                  className="flex h-[56px] items-center gap-[10px] rounded-full border border-[rgba(17,17,17,0.08)] bg-white py-[6px] pl-[22px] pr-[6px] transition-all duration-200 focus-within:border-[rgba(17,17,17,0.28)] focus-within:shadow-sm"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email address for newsletter"
                    placeholder="Enter your email id"
                    className="font-inter min-w-0 flex-1 bg-transparent text-[15px] text-[#111111] placeholder:text-[#9a9a9a] outline-none"
                  />
                  <ActionPill
                    type="submit"
                    className={`h-[44px] px-[24px] ${loading ? "opacity-75 pointer-events-none" : ""}`}
                  >
                    {loading ? "Saving..." : "Subscribe"}
                  </ActionPill>
                </form>
                {subscribed && (
                  <p className="pl-4 text-[13px] font-medium text-[#365e48]">
                    Subscribed! Thank you for joining our newsletter.
                  </p>
                )}
                {error && (
                  <p className="pl-4 text-[13px] font-medium text-red-600">
                    {error.message || "Could not subscribe. Please try again."}
                  </p>
                )}
              </div>
            </div>

            {/* Directory columns */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {FOOTER_GROUPS.map((group, idx) => (
                <div key={idx} className="flex flex-col gap-[24px]">
                  {group.sections.map((sec) => (
                    <div key={sec.title} className="flex flex-col gap-[12px]">
                      <h3 className="text-[16px] font-semibold leading-[24px] tracking-[0.5px] text-[#111111]">
                        {sec.title}
                      </h3>
                      <ul className="flex flex-col gap-[8px] text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#6f6f6f]">
                        {sec.items.map((item) => (
                          <li key={item}>
                            <a
                              href="#contact"
                              className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-[#111111]"
                            >
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="grid grid-cols-1 items-center gap-4 border-t border-[rgba(17,17,17,0.08)] pt-6 text-[13px] text-[#6f6f6f] lg:grid-cols-[1fr_auto_1fr]">
              <p className="text-center lg:text-left">
                © 2026 PulsePlay Digital Private Limited · All Rights Reserved
              </p>

              <div
                aria-label="Social media links"
                className="flex flex-wrap items-center justify-center gap-2 lg:justify-self-center"
              >
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="group inline-flex size-[38px] items-center justify-center rounded-full border border-black/[0.08] bg-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:border-black/20 hover:shadow-[0_10px_22px_-8px_rgba(0,0,0,0.18)]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              <div className="flex items-center justify-center gap-5 lg:justify-end">
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-[#111111] hover:underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/sitemap"
                  className="transition-colors hover:text-[#111111] hover:underline underline-offset-4"
                >
                  Sitemap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Interactive Shape-Matrix Watermark */}
      <FooterShapeMatrixText text="PulsePlay Digital" />
    </footer>
  );
}

