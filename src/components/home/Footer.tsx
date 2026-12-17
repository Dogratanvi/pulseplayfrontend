"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  useAllActiveProducts,
  useAllServices,
  useNewsLetter,
} from "@/apollo/actions";
import type { ProductItemData, ServiceItemData } from "@/apollo/queries";
import { ActionPill } from "./ActionPill";
import { FooterShapeMatrixText } from "./FooterShapeMatrixText";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";
import { SOCIAL_LINKS } from "./SocialIcons";

interface FooterLinkItem {
  label: string;
  href?: string;
}

interface FooterSection {
  title: string;
  href?: string;
  items: FooterLinkItem[];
  isContact?: boolean;
}

const FOOTER_ROWS: FooterSection[][] = [
  // Row 1
  [
    {
      title: "AI & Digital Services",
      href: "/#ai-capability",
      items: [
        { label: "AI Agents & Copilots", href: "/#ai-capability" },
        { label: "Business Process Automation", href: "/#ai-capability" },
        { label: "AI Chatbots & Virtual Assistants", href: "/#ai-capability" },
        { label: "Workflow Automation", href: "/#ai-capability" },
        { label: "RAG & Knowledge Assistants", href: "/#ai-capability" },
        { label: "AI Integrations & API Automation", href: "/#ai-capability" },
      ],
    },
    {
      title: "Products",
      href: "/products",
      items: [
        {
          label: "Thrico - Gamified Community Infrastructure",
          href: "/products",
        },
        { label: "Event Management Software", href: "/products" },
        { label: "University Softwares", href: "/products" },
        { label: "Knowledge Management Portal", href: "/products" },
        { label: "AI Agents - Sales, Marketing", href: "/products" },
      ],
    },
    {
      title: "Strategy & Data",
      href: "/services",
      items: [
        { label: "Fractional CMO", href: "/services" },
        { label: "Community As A Service", href: "/services" },
        { label: "Data Analytics", href: "/services" },
      ],
    },
    {
      title: "SEO AEO GEO",
      href: "/services",
      items: [
        { label: "SEO Services", href: "/services" },
        { label: "SEO Audit", href: "/services" },
        { label: "GEO / AI SEO", href: "/services" },
        { label: "LLM Optimization", href: "/services" },
        { label: "E-commerce SEO", href: "/services" },
        { label: "ASO Services", href: "/services" },
        { label: "Technical SEO", href: "/services" },
        { label: "Local SEO", href: "/services" },
        { label: "Link Building", href: "/services" },
        { label: "Digital PR", href: "/services" },
        { label: "Enterprise SEO", href: "/services" },
      ],
    },
  ],
  // Row 2
  [
    {
      title: "Social Media Marketing",
      href: "/services",
      items: [
        { label: "Social Media Retainer", href: "/services" },
        { label: "Social Content Creation", href: "/services" },
        { label: "Community Management", href: "/services" },
        { label: "Influencer Marketing", href: "/services" },
        { label: "Analytics & Reporting", href: "/services" },
      ],
    },
    {
      title: "Creative & Branding",
      href: "/services",
      items: [
        { label: "UI/UX", href: "/services" },
        { label: "Brand Book", href: "/services" },
        { label: "Pitch Decks", href: "/services" },
        { label: "Logo Designs", href: "/services" },
        { label: "Product Packaging Design", href: "/services" },
      ],
    },
    {
      title: "Performance Marketing",
      href: "/services",
      items: [
        { label: "Chat GPT Ads", href: "/services" },
        { label: "Google Ads", href: "/services" },
        { label: "Youtube Ads", href: "/services" },
        { label: "Meta Ads", href: "/services" },
        { label: "LinkedIn Ads", href: "/services" },
        { label: "Reddit Ads", href: "/services" },
        { label: "Pinterest Ads", href: "/services" },
      ],
    },
    {
      title: "Content Marketing",
      href: "/services",
      items: [
        { label: "Content Writing Services", href: "/services" },
        { label: "Content Marketing Services", href: "/services" },
        { label: "Guest Posting", href: "/services" },
        { label: "SEO Copywriting", href: "/services" },
      ],
    },
  ],
  // Row 3
  [
    {
      title: "Website Design & Development",
      href: "/services/website-design-and-development",
      items: [
        { label: "Shopify", href: "/services/website-design-and-development" },
        { label: "Wordpress", href: "/services/website-design-and-development" },
        {
          label: "WooCommerce",
          href: "/services/website-design-and-development",
        },
        {
          label: "BigCommerce",
          href: "/services/website-design-and-development",
        },
        { label: "Wix", href: "/services/website-design-and-development" },
        { label: "Webflow", href: "/services/website-design-and-development" },
        { label: "React", href: "/services/website-design-and-development" },
        {
          label: "PHP Laravel",
          href: "/services/website-design-and-development",
        },
        {
          label: "Headless CMS",
          href: "/services/website-design-and-development",
        },
      ],
    },
    {
      title: "AI / Video Production",
      href: "/services",
      items: [
        { label: "AI Brand Films", href: "/services" },
        { label: "Corporate Films", href: "/services" },
        { label: "Brand Stories", href: "/services" },
        { label: "Product Advertisements", href: "/services" },
        { label: "Youtube Marketing", href: "/services" },
        { label: "Employee Engagement Videos", href: "/services" },
        { label: "Training & Tutorial Videos", href: "/services" },
        { label: "Company Credentials Package", href: "/services" },
        { label: "Dubbing and Voice Overs", href: "/services" },
        { label: "Micro Dramas", href: "/services" },
      ],
    },
    {
      title: "Technology, CRM & MarTech",
      href: "/services",
      items: [
        { label: "Bespoke Software Development", href: "/services" },
        { label: "Mobile App Development", href: "/services" },
        { label: "MarTech Implementation", href: "/services" },
        { label: "CRM Implementation", href: "/services" },
        { label: "QA / Test Automation", href: "/services" },
        { label: "Cloud & Security", href: "/services" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/#kpi" },
        { label: "Lines of Businesses", href: "/about/line-of-business" },
        { label: "Team", href: "/team" },
        { label: "Events", href: "/events" },
        { label: "Careers", href: "/careers" },
      ],
    },
  ],
  // Row 4
  [
    {
      title: "Resources",
      items: [
        { label: "Blog", href: "/blogs" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Podcast", href: "/podcast" },
        { label: "Events", href: "/events" },
        { label: "Testimonials", href: "/testimonials" },
      ],
    },
    {
      title: "Contact",
      isContact: true,
      items: [
        {
          label:
            "Sushma Cottage, Ram Nagar Dharamshala 176215\nHimachal Pradesh, INDIA",
        },
        { label: "Tel: +91 91751 00108", href: "tel:+919175100108" },
      ],
    },
  ],
];

function normalizeKey(val?: string | null): string {
  return (val ?? "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function resolveServiceHref(
  label: string,
  fallback: string,
  services: ServiceItemData[]
): string {
  const target = normalizeKey(label);
  if (!target || services.length === 0) return fallback;
  const active = services.filter((s) => s.status !== false && s.slug);
  const matched =
    active.find((s) => normalizeKey(s.servicesName) === target) ??
    active.find((s) => normalizeKey(s.slug) === target) ??
    active.find((s) => {
      const n = normalizeKey(s.servicesName);
      return Boolean(n) && (n.includes(target) || target.includes(n));
    });
  if (!matched?.slug) return fallback;
  const parentSlug = matched.parentCategory?.slug;
  return parentSlug && parentSlug !== matched.slug
    ? `/services/${parentSlug}/${matched.slug}`
    : `/services/${matched.slug}`;
}

function resolveProductHref(
  label: string,
  fallback: string,
  products: ProductItemData[]
): string {
  const target = normalizeKey(label);
  if (!target || products.length === 0) return fallback;
  const active = products.filter((p) => p.status !== false && p.slug);
  const firstWord = target.split(" ")[0];
  const matched =
    active.find((p) => normalizeKey(p.productName) === target) ??
    active.find((p) => {
      const n = normalizeKey(p.productName);
      return Boolean(n) && (n.includes(target) || target.includes(n));
    }) ??
    active.find((p) => normalizeKey(p.productName).includes(firstWord));
  return matched?.slug ? `/products/${matched.slug}` : fallback;
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeNewsletter, { loading, error }] = useNewsLetter();
  const { data: servicesData } = useAllServices();
  const { data: productsData } = useAllActiveProducts();

  const resolvedRows = useMemo(() => {
    const apiServices = servicesData?.getAllServices ?? [];
    const apiProducts = productsData?.getAllActiveProduct ?? [];

    return FOOTER_ROWS.map((row) =>
      row.map((sec) => {
        if (
          sec.isContact ||
          sec.title === "Company" ||
          sec.title === "Resources" ||
          sec.title === "AI & Digital Services"
        ) {
          return sec;
        }
        if (sec.title === "Products") {
          return {
            ...sec,
            items: sec.items.map((item) => ({
              ...item,
              href: resolveProductHref(
                item.label,
                item.href || "/products",
                apiProducts
              ),
            })),
          };
        }
        const sectionHref = resolveServiceHref(
          sec.title,
          sec.href || "/services",
          apiServices
        );
        return {
          ...sec,
          href: sectionHref,
          items: sec.items.map((item) => ({
            ...item,
            href: resolveServiceHref(item.label, sectionHref, apiServices),
          })),
        };
      })
    );
  }, [servicesData, productsData]);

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
        <Reveal
          variant="up"
          className="flex max-w-[820px] flex-col items-center gap-[22px] text-center"
        >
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
        <div className="w-full rounded-[28px] border border-white/95 bg-white/92 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.03)] backdrop-blur-[12px] md:px-[60px] md:pb-[32px] md:pt-[40px]">
          <div className="flex flex-col gap-[44px]">
            {/* Centered Newsletter banner matching Figma */}
            <div className="mx-auto flex w-full max-w-[960px] flex-col items-stretch justify-between gap-[20px] rounded-[20px] border border-black/[0.06] bg-white px-6 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] lg:flex-row lg:items-center lg:gap-[32px] lg:px-7">
              <div className="flex flex-1 flex-col gap-[6px]">
                <p className="text-[#111111]">
                  <span className="text-[20px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[23px]">
                    A little inspiration.{" "}
                  </span>
                  <span className="font-serif-italic text-[22px] font-normal leading-[1.2] tracking-[-0.01em] md:text-[25px]">
                    A lot of growth.
                  </span>
                </p>
                <p className="text-[12.5px] font-normal leading-[19px] text-[#7a7a7a]">
                  One short email packed with creative ideas, AI trends, digital
                  strategies and growth insights worth knowing.
                </p>
              </div>

              <div className="flex flex-1 flex-col gap-1.5">
                <form
                  onSubmit={handleSubscribe}
                  className="flex h-[50px] items-center gap-[8px] rounded-full border border-black/[0.07] bg-white py-[5px] pl-[20px] pr-[5px] transition-all duration-200 focus-within:border-black/25 focus-within:shadow-xs"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email address for newsletter"
                    placeholder="Enter your email id"
                    className="font-inter min-w-0 flex-1 bg-transparent text-[13.5px] text-[#111111] placeholder:text-[#a1a1a1] outline-none"
                  />
                  <ActionPill
                    type="submit"
                    className={`h-[40px] px-[22px] text-[13.5px] ${loading ? "opacity-75 pointer-events-none" : ""}`}
                  >
                    {loading ? "Saving..." : "Subscribe"}
                  </ActionPill>
                </form>
                {subscribed && (
                  <p className="pl-4 text-[12.5px] font-medium text-[#365e48]">
                    Subscribed! Thank you for joining our newsletter.
                  </p>
                )}
                {error && (
                  <p className="pl-4 text-[12.5px] font-medium text-red-600">
                    {error.message || "Could not subscribe. Please try again."}
                  </p>
                )}
              </div>
            </div>

            {/* Directory rows (4-column aligned grid matching Figma) */}
            <div className="flex flex-col gap-11">
              {resolvedRows.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10"
                >
                  {row.map((sec) => (
                    <div
                      key={sec.title}
                      className={`flex flex-col gap-[12px] ${
                        sec.isContact ? "sm:col-span-2 lg:col-span-2" : ""
                      }`}
                    >
                      {sec.href ? (
                        <Link
                          href={sec.href}
                          className="w-fit text-[14.5px] font-semibold leading-[21px] text-[#1f1f1f] transition-opacity hover:opacity-75"
                        >
                          {sec.title}
                        </Link>
                      ) : (
                        <h3 className="text-[14.5px] font-semibold leading-[21px] text-[#1f1f1f]">
                          {sec.title}
                        </h3>
                      )}

                      <ul className="flex flex-col gap-[9px] text-[13px] font-normal leading-[20px] text-[#858585]">
                        {sec.items.map((item) => (
                          <li key={item.label}>
                            {item.href ? (
                              item.href.startsWith("tel:") ? (
                                <a
                                  href={item.href}
                                  className="inline-block transition-colors duration-150 hover:text-[#111111]"
                                >
                                  {item.label}
                                </a>
                              ) : (
                                <Link
                                  href={item.href}
                                  className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-[#111111]"
                                >
                                  {item.label}
                                </Link>
                              )
                            ) : (
                              <span className="whitespace-pre-line">
                                {item.label}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div className="grid grid-cols-1 items-center gap-4 border-t border-black/[0.06] pt-6 text-[12.5px] text-[#858585] lg:grid-cols-[1fr_auto_1fr]">
              <p className="text-center lg:text-left">
                © 2026 PulsePlay Digital Private Limited | All Rights Reserved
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
                    className="group inline-flex size-[34px] items-center justify-center rounded-full border border-black/[0.06] bg-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:border-black/20 hover:shadow-[0_10px_22px_-8px_rgba(0,0,0,0.18)]"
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
