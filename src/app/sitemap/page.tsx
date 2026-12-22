import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowUpRight } from "@/components/shared/FaArrow";
import { Reveal } from "@/components/home/Reveal";
import { getPageSeoMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("sitemap", {
    canonical: "/sitemap",
    fallbackTitle: "Sitemap | PulsePlay Digital",
    fallbackDescription:
      "Browse the complete sitemap of PulsePlay Digital — including main pages, services, products, ventures, resources, careers, and legal information.",
  });
}

interface SitemapLink {
  label: string;
  href: string;
  external?: boolean;
}

interface SitemapGroup {
  num: string;
  title: string;
  description: string;
  links: SitemapLink[];
}

const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    num: "01",
    title: "Main Pages",
    description: "Core destinations across the PulsePlay Digital website.",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Lines of Business", href: "/about/line-of-business" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blogs & Insights", href: "/blogs" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    num: "02",
    title: "Products & AI",
    description: "Intelligent platforms and AI capabilities built for scale.",
    links: [
      { label: "Thrico — Gamified Community Infrastructure", href: "/#products" },
      { label: "AI Agents — Sales, Marketing & Support", href: "/#products" },
      { label: "Event Tech Pulse", href: "/#products" },
      { label: "University Software's", href: "/#products" },
      { label: "Knowledge Management Portal", href: "/#products" },
      { label: "AI Capabilities", href: "/#ai-capability" },
    ],
  },
  {
    num: "03",
    title: "Services",
    description: "End-to-end digital transformation, marketing, and engineering.",
    links: [
      { label: "All Services Overview", href: "/services" },
      { label: "AI & Digital Services", href: "/services" },
      { label: "Website Design & Development", href: "/services" },
      { label: "SEO / AEO / GEO", href: "/services" },
      { label: "Creative & Branding", href: "/services" },
      { label: "AI / Video Production", href: "/services" },
      { label: "Social Media & Performance Marketing", href: "/services" },
      { label: "Strategy, Data & MarTech", href: "/services" },
    ],
  },
  {
    num: "04",
    title: "Ventures & Platforms",
    description: "Digital brands, studios, and growth initiatives under PulsePlay.",
    links: [
      { label: "Lines of Business Overview", href: "/about/line-of-business" },
      { label: "Thrico", href: "https://thrico.com", external: true },
      { label: "PulsePlay Films", href: "https://pulseplayfilms.com", external: true },
      { label: "Himalayas Digital", href: "https://himalayas.digital", external: true },
      { label: "Pulse100x", href: "https://pulse100x.com", external: true },
      { label: "PulsePlay Academy", href: "https://pulseplayacademy.com", external: true },
      { label: "Thriving Communities", href: "https://thrivingcommunities.in/", external: true },
    ],
  },
  {
    num: "05",
    title: "Company & Resources",
    description: "Explore our team, stories, case studies, and open roles.",
    links: [
      { label: "Our Team", href: "/#team" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blog & Articles", href: "/blogs" },
      { label: "Careers at PulsePlay", href: "/careers" },
      { label: "Book a Strategy Call", href: "/contact" },
    ],
  },
  {
    num: "06",
    title: "Legal & Policies",
    description: "Transparency and compliance documentation.",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white text-[#111111]">
      <Header />

      <main className="relative flex-1 overflow-hidden bg-white">
        <AmbientPastelBg />

        {/* Page Hero */}
        <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-12 pt-14 text-center md:px-10 md:pb-16 md:pt-20">
          <Reveal
            variant="up"
            immediate
            className="flex max-w-[740px] flex-col items-center gap-4"
          >
            <h1 className="text-[#111111]">
              <span className="text-[36px] font-bold leading-[1.12] tracking-[-0.025em] md:text-[48px] xl:text-[54px]">
                Website{" "}
              </span>
              <span className="font-serif-italic text-[38px] font-normal leading-[1.12] md:text-[50px] xl:text-[56px]">
                Sitemap
              </span>
            </h1>
            <p className="max-w-[620px] text-[15px] font-normal leading-[26px] text-[#6f6f6f] md:text-[17px] md:leading-[28px]">
              Quickly navigate every page, service, product, venture, and
              resource across PulsePlay Digital.
            </p>
          </Reveal>
        </section>

        {/* Sitemap Directory Cards */}
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 md:px-10 md:pb-28">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SITEMAP_GROUPS.map((group, idx) => (
              <Reveal key={group.title} variant="up" delay={idx * 60} className="flex">
                <div className="flex w-full flex-col rounded-[24px] border border-black/[0.06] bg-white/95 p-6 shadow-[0_12px_36px_-18px_rgba(17,17,17,0.08)] transition-shadow duration-300 hover:shadow-[0_18px_44px_-18px_rgba(17,17,17,0.12)] md:p-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif-italic text-[22px] text-[#9a9a9a]">
                      {group.num}
                    </span>
                    <h2 className="text-[20px] font-semibold leading-[1.3] text-[#111111]">
                      {group.title}
                    </h2>
                  </div>

                  <p className="mt-2 text-[13.5px] leading-[21px] text-[#6f6f6f]">
                    {group.description}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-black/[0.06] pt-5 text-[14.5px]">
                    {group.links.map((item) => (
                      <li key={item.label}>
                        {item.external ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#333333] transition-colors hover:text-[#111111] hover:underline underline-offset-4"
                          >
                            <span>{item.label}</span>
                            <FaArrowUpRight className="size-3 text-[#9a9a9a]" />
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="text-[#333333] transition-colors hover:text-[#111111] hover:underline underline-offset-4"
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

