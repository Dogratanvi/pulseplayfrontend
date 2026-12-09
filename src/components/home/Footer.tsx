"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useNewsLetter } from "@/apollo/actions";
import { ActionPill } from "./ActionPill";
import { FooterShapeMatrixText } from "./FooterShapeMatrixText";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";

interface SocialLink {
  name: string;
  href: string;
  icon: ReactNode;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/pulseplaydigital/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-[15px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/pulseplaydigital",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[15px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.4V21h3.1z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/pulseplaydigital/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[15px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M6.9 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5.3 19.5h3.2V10H5.3v9.5zm5.2 0h3.1v-5.1c0-1.4.3-2.7 2-2.7 1.7 0 1.7 1.6 1.7 2.8v5h3.2v-5.6c0-2.7-.6-4.8-3.8-4.8-1.5 0-2.6.8-3 1.6h-.1V10h-3.1v9.5z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://twitter.com/PulsePlayD",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[14px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UC-Zqx8qL5Er9GMXWj0KXKqA",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[16px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
      </svg>
    ),
  },
  {
    name: "Google",
    href: "https://www.google.com/maps/place//data=!4m3!3m2!1s0x391b511868385d05:0x1137ef5b9dec748!12e1?source=g.page.m.ia._&laa=nmx-review-solicitation-ia2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[14px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.48-1.73 4.34-5.27 4.34-3.17 0-5.76-2.62-5.76-5.86s2.59-5.86 5.76-5.86c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.1 14.69 3.1 12.17 3.1 7.2 3.1 3.17 7.13 3.17 12.1s4.03 9 9 9c5.2 0 8.64-3.65 8.64-8.8 0-.59-.06-1.04-.14-1.2z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/pulseplaydigital/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[15px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M12.2 3C7.2 3 4.5 6.4 4.5 9.9c0 1.7.9 3.8 2.4 4.5.2.1.4 0 .4-.2l.4-1.5c0-.1 0-.3-.1-.4-.5-.6-.9-1.7-.9-2.8 0-2.7 2-5.2 5.4-5.2 2.9 0 4.9 2 4.9 4.7 0 3.1-1.6 5.4-3.7 5.4-1.2 0-2.1-1-1.8-2.2.3-1.4 1-2.9 1-3.9 0-.9-.5-1.7-1.5-1.7-1.2 0-2.1 1.2-2.1 2.9 0 1 .3 1.7.3 1.7l-1.4 5.9c-.4 1.6-.1 3.6 0 3.8 0 .1.1.2.2.1.1-.1 1.5-1.9 2-3.5l.8-3c.4.7 1.5 1.3 2.7 1.3 3.5 0 6.1-3.2 6.1-7.2C19.5 6.1 16.4 3 12.2 3z" />
      </svg>
    ),
  },
  {
    name: "Snapchat",
    href: "https://www.snapchat.com/add/pulseplayd",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[15px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M12.1 3.5c-2.7 0-4.8 1.9-4.9 4.8 0 .8.1 1.7.2 2.2-.3.2-.8.1-1.1 0-.4-.1-.8.1-.9.4-.1.4.2.8.8 1 .7.2 1.1.5 1.2.8.1.3-.3 1.1-1.2 2-.8.8-1.7 1.2-2.2 1.4-.3.1-.5.4-.4.7.1.4.7.7 1.8.9.2 0 .3.2.4.5.1.3.2.6.6.6.4 0 .9-.2 1.7-.2.7 0 1.3.2 2 .6.6.4 1.3.8 2.2.8.9 0 1.6-.4 2.2-.8.7-.4 1.3-.6 2-.6.8 0 1.3.2 1.7.2.4 0 .5-.3.6-.6.1-.3.2-.5.4-.5 1.1-.2 1.7-.5 1.8-.9.1-.3-.1-.6-.4-.7-.5-.2-1.4-.6-2.2-1.4-.9-.9-1.3-1.7-1.2-2 .1-.3.5-.6 1.2-.8.6-.2.9-.6.8-1-.1-.3-.5-.5-.9-.4-.3.1-.8.2-1.1 0 .1-.5.2-1.4.2-2.2-.1-2.9-2.2-4.8-5.1-4.8z" />
      </svg>
    ),
  },
  {
    name: "Clubhouse",
    href: "https://www.clubhouse.com/club/pulseplay-digital",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[15px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M18 11V6a2 2 0 0 0-4 0" />
        <path d="M14 10V4a2 2 0 0 0-4 0v2" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.3L3.3 16.9a2 2 0 0 1 2.8-2.8L8 16" />
      </svg>
    ),
  },
  {
    name: "Threads",
    href: "https://www.threads.net/@pulseplaydigital",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-[15px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        <path d="M19 12a7 7 0 1 0-3 5.8" />
        <path d="M16 11.5c0-2.2-1.6-3.8-4-3.8-2.2 0-3.8 1.5-3.8 3.6 0 2.3 1.7 3.7 4 3.7 1.9 0 3.3-1 3.7-2.6.2-.8.1-1.7.1-2.4 0-3.2-1.8-5.3-4.6-5.3" />
        <path d="M15.8 12.2c1.7.6 3.2 1.9 3.2 3.8 0 2.4-2.1 4.2-5.4 4.2" />
      </svg>
    ),
  },
];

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
                    className="group inline-flex size-[34px] items-center justify-center rounded-full border border-black/[0.12] bg-white text-[#222222] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:border-[#111111] hover:bg-[#111111] hover:text-white hover:shadow-[0_8px_18px_-6px_rgba(17,17,17,0.35)]"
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

