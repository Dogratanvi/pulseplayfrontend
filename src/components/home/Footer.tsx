"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  useAllActiveProducts,
  useAllAiServicesWeb,
  useAllServices,
  useNewsLetter,
} from "@/apollo/actions";
import { ActionPill } from "./ActionPill";
import { openCookieSettings } from "@/lib/cookies";
import { sortMainServices } from "@/lib/services";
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

const COMPANY_SECTION: FooterSection = {
  title: "Company",
  items: [
    { label: "About Us", href: "/about-us" },
    { label: "Lines of Businesses", href: "/about/line-of-business" },
    { label: "Team", href: "/team" },
    { label: "Events", href: "/events" },
    { label: "Careers", href: "/careers" },
  ],
};

const RESOURCES_SECTION: FooterSection = {
  title: "Resources",
  items: [
    { label: "Blog", href: "/blogs" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Podcast", href: "/podcast" },
    { label: "Events", href: "/events" },
    { label: "Testimonials", href: "/testimonials" },
  ],
};

interface FooterOfficeLocation {
  city: string;
  accentColor: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
}

const OFFICE_LOCATIONS: FooterOfficeLocation[] = [
  {
    city: "Dubai",
    accentColor: "#EC008C",
    addressLines: [
      "BCB2 511-SD01, Fifth Floor",
      "Business Cluster, Building 2",
      "Dubai CommerCity, UAE",
    ],
    phone: "+971 54 379 6055",
    phoneHref: "tel:+971543796055",
  },
  {
    city: "Dharamshala",
    accentColor: "#00A651",
    addressLines: [
      "Sushma Cottage, Ram Nagar",
      "Dharamshala 176215",
      "Himachal Pradesh, INDIA",
    ],
    phone: "+91 91751 00108",
    phoneHref: "tel:+919175100108",
  },
  {
    city: "Pune",
    accentColor: "#C88A00",
    addressLines: [
      "9 Yugm Advent, Lulla Nagar",
      "Pune 411 040 Maharashtra,",
      "INDIA",
    ],
    phone: "+91 98346 62720",
    phoneHref: "tel:+919834662720",
  },
  {
    city: "New Jersey",
    accentColor: "#184898",
    addressLines: [
      "1100 Cornwall Road, Suite",
      "114, Monmouth Junction",
      "NJ 08852, USA",
    ],
    phone: "+1 732 645 1250",
    phoneHref: "tel:+17326451250",
  },
];

function sortByOrder<T extends { sort?: string | number | null }>(
  items: T[]
): T[] {
  return [...items].sort((a, b) => {
    const aNum = Number(a.sort);
    const bNum = Number(b.sort);
    const aValid = a.sort !== null && a.sort !== undefined && !Number.isNaN(aNum);
    const bValid = b.sort !== null && b.sort !== undefined && !Number.isNaN(bNum);
    if (aValid && bValid) return aNum - bNum;
    if (aValid) return -1;
    if (bValid) return 1;
    return 0;
  });
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeNewsletter, { loading, error }] = useNewsLetter();
  const { data: servicesData } = useAllServices();
  const { data: productsData } = useAllActiveProducts();
  const { data: aiServicesData } = useAllAiServicesWeb();

  const resolvedRows = useMemo<FooterSection[][]>(() => {
    const sections: FooterSection[] = [];

    // 1. AI & Digital Services (dynamic from backend)
    const activeAi = sortByOrder(
      (aiServicesData?.getAllAiServicesWeb ?? []).filter(
        (a) => a.status !== false && a.slug && (a.badge?.trim() || a.title?.trim())
      )
    );
    if (activeAi.length > 0) {
      sections.push({
        title: "AI & Digital Services",
        href: "/ai",
        items: activeAi.map((item) => ({
          label: item.badge?.trim() || item.title.trim(),
          href: `/ai/${item.slug}`,
        })),
      });
    }

    // 2. Products (dynamic from backend)
    const activeProducts = sortByOrder(
      (productsData?.getAllActiveProduct ?? []).filter(
        (p) => p.status !== false && p.slug && p.productName?.trim()
      )
    );
    if (activeProducts.length > 0) {
      sections.push({
        title: "Products",
        href: "/products",
        items: activeProducts.map((p) => ({
          label: p.productName!.trim(),
          href: `/products/${p.slug}`,
        })),
      });
    }

    // 3. Services & Sub-Services (dynamic from backend, ordered by canonical service hierarchy)
    const activeServices = sortByOrder(
      (servicesData?.getAllServices ?? []).filter(
        (s) => s.status !== false && s.slug && s.servicesName?.trim()
      )
    );
    const parentServices = sortMainServices(
      activeServices.filter((s) => !s.parentCategory?.id)
    );
    for (const parent of parentServices) {
      const children = activeServices.filter(
        (s) => s.parentCategory?.id === parent.id
      );
      sections.push({
        title: parent.servicesName!.trim(),
        href: `/services/${parent.slug}`,
        items:
          children.length > 0
            ? children.map((child) => ({
                label: child.servicesName!.trim(),
                href: `/services/${parent.slug}/${child.slug}`,
              }))
            : [{ label: "View Service", href: `/services/${parent.slug}` }],
      });
    }

    // 4. Company & Resources
    sections.push(COMPANY_SECTION, RESOURCES_SECTION);

    // Pack into 4-column rows (Contact occupies 2 columns)
    const rows: FooterSection[][] = [];
    let currentRow: FooterSection[] = [];
    let currentCols = 0;

    for (const sec of sections) {
      const span = sec.isContact ? 2 : 1;
      if (currentCols + span > 4 && currentRow.length > 0) {
        rows.push(currentRow);
        currentRow = [];
        currentCols = 0;
      }
      currentRow.push(sec);
      currentCols += span;
    }
    if (currentRow.length > 0) {
      rows.push(currentRow);
    }

    return rows;
  }, [servicesData, productsData, aiServicesData]);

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
          className="flex max-w-[820px] flex-col items-center gap-[16px] px-2 text-center md:gap-[22px] md:px-0"
        >
          <h2 className="text-[#111111]">
            <AnimatedSplitText
              text="Ready to Make Your Next Move?"
              className="block text-[28px] font-bold leading-[1.15] sm:inline sm:text-[34px] md:text-[42px] xl:text-[48px]"
            />{" "}
            <InteractiveItalicText
              delay={0.2}
              className="font-serif-italic mt-1 block text-[30px] font-normal leading-[1.15] sm:mt-0 sm:inline sm:text-[36px] md:text-[44px] xl:text-[48px]"
            >
              Let&apos;s make it meaningful.
            </InteractiveItalicText>
          </h2>
          <p className="text-[15px] font-normal leading-[25px] text-[#6f6f6f] sm:text-[16.5px] sm:leading-[27px] md:text-[18px] md:leading-[30px]">
            Have an ambitious idea, a business challenge, or a vision for
            what&apos;s next? Let&apos;s bring the right strategy, creativity,
            technology, and AI together to turn it into reality.
          </p>
          <div className="flex items-center justify-center pt-[4px] md:pt-[8px]">
            <ActionPill href="/contact">Book a Strategy Call</ActionPill>
          </div>
        </Reveal>

        {/* Glassmorphic footer card */}
        <div className="w-full rounded-[24px] border border-white/95 bg-white/92 px-4 py-5 shadow-[0_12px_40px_rgba(0,0,0,0.03)] backdrop-blur-[12px] sm:rounded-[28px] sm:p-6 md:px-[48px] md:pb-[28px] md:pt-[34px]">
          <div className="flex flex-col gap-[28px] md:gap-[32px]">
            {/* Centered Newsletter banner matching Figma */}
            <div className="mx-auto flex w-full max-w-[960px] flex-col items-stretch justify-between gap-[18px] rounded-[20px] border border-black/[0.06] bg-white px-5 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:px-6 lg:flex-row lg:items-center lg:gap-[32px] lg:px-7">
              <div className="flex flex-1 flex-col gap-[6px] text-center lg:text-left">
                <p className="text-[#111111]">
                  <span className="block text-[20px] font-bold leading-[1.25] tracking-[-0.02em] sm:inline md:text-[23px]">
                    A little inspiration.{" "}
                  </span>
                  <span className="font-serif-italic block text-[22px] font-normal leading-[1.25] tracking-[-0.01em] sm:inline md:text-[25px]">
                    A lot of growth.
                  </span>
                </p>
                <p className="mx-auto max-w-[420px] text-[13px] font-normal leading-[20px] text-[#7a7a7a] lg:mx-0 lg:max-w-none lg:text-[12.5px] lg:leading-[19px]">
                  One short email packed with creative ideas, AI trends, digital
                  strategies and growth insights worth knowing.
                </p>
              </div>

              <div className="flex w-full flex-1 flex-col gap-1.5">
                <form
                  onSubmit={handleSubscribe}
                  className="flex w-full flex-col gap-2.5 sm:h-[50px] sm:flex-row sm:items-center sm:gap-[8px] sm:rounded-full sm:border sm:border-black/[0.08] sm:bg-white sm:py-[5px] sm:pl-[20px] sm:pr-[5px] sm:focus-within:border-black/25 sm:focus-within:shadow-xs"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email address for newsletter"
                    placeholder="Enter your email id"
                    className="font-inter h-[44px] w-full shrink-0 rounded-full border border-black/[0.1] bg-[#faf9f7] px-4 text-[13.5px] text-[#111111] placeholder:text-[#9a9a9a] outline-none transition focus:border-black/30 focus:bg-white sm:h-full sm:min-w-0 sm:flex-1 sm:shrink sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className={`group relative inline-flex h-[44px] w-full shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full px-[22px] text-[14px] font-semibold leading-[20px] tracking-[0.3px] text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02] active:scale-[0.98] sm:h-[40px] sm:w-auto sm:text-[13.5px] ${
                      loading ? "pointer-events-none opacity-75" : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]"
                    />
                    <span className="relative z-10 whitespace-nowrap">
                      {loading ? "Saving..." : "Subscribe"}
                    </span>
                  </button>
                </form>
                {subscribed && (
                  <p className="text-center text-[12.5px] font-medium text-[#365e48] sm:pl-4 sm:text-left">
                    Subscribed! Thank you for joining our newsletter.
                  </p>
                )}
                {error && (
                  <p className="text-center text-[12.5px] font-medium text-red-600 sm:pl-4 sm:text-left">
                    {error.message || "Could not subscribe. Please try again."}
                  </p>
                )}
              </div>
            </div>

            {/* Directory rows (4-column aligned grid) */}
            <div className="flex flex-col gap-6">
              {resolvedRows.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8"
                >
                  {row.map((sec) => (
                    <div
                      key={sec.title}
                      className={`flex flex-col gap-[8px] ${
                        sec.isContact ? "sm:col-span-2 lg:col-span-2" : ""
                      }`}
                    >
                      {sec.href ? (
                        <Link
                          href={sec.href}
                          className="w-fit text-[14px] font-semibold leading-[20px] text-[#1f1f1f] transition-opacity hover:opacity-75"
                        >
                          {sec.title}
                        </Link>
                      ) : (
                        <h3 className="text-[14px] font-semibold leading-[20px] text-[#1f1f1f]">
                          {sec.title}
                        </h3>
                      )}

                      <ul className="flex flex-col gap-[5px] text-[12.5px] font-normal leading-[18px] text-[#7a7a7a]">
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

            {/* Global Offices / Locations Row */}
            <div className="grid grid-cols-1 gap-6 border-t border-black/[0.06] pt-6 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr_1fr] lg:gap-6">
              {/* Brand summary */}
              <div className="flex flex-col gap-2">
                <h3 className="text-[14.5px] font-bold leading-[20px] text-[#00A2CE]">
                  PulsePlay Digital
                </h3>
                <p className="text-[12.5px] font-normal leading-[19px] text-[#6f6f6f]">
                  Performance Marketing, Branding, Creative Production, Story
                  Telling company helping brands and businesses to scale and
                  grow across the digital &amp; social ecosystems.
                </p>
                <div className="mt-1 flex flex-col gap-1 text-[12.5px] font-medium text-[#1f1f1f]">
                  <a
                    href="tel:+919175100108"
                    className="w-fit transition-colors hover:text-[#00A2CE]"
                  >
                    +91 91751 00108
                  </a>
                  <a
                    href="mailto:info@pulseplaydigital.com"
                    className="w-fit transition-colors hover:text-[#00A2CE]"
                  >
                    info@pulseplaydigital.com
                  </a>
                </div>
              </div>

              {OFFICE_LOCATIONS.map((office) => (
                <div key={office.city} className="flex flex-col gap-1.5">
                  <h3
                    className="text-[14.5px] font-bold leading-[20px]"
                    style={{ color: office.accentColor }}
                  >
                    {office.city}
                  </h3>
                  <address className="not-italic text-[12.5px] font-normal leading-[19px] text-[#6f6f6f]">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={office.phoneHref}
                    className="mt-0.5 w-fit text-[12.5px] font-medium text-[#1f1f1f] transition-colors hover:underline underline-offset-4"
                  >
                    Tel: {office.phone}
                  </a>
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

              <div className="flex flex-wrap items-center justify-center gap-5 lg:justify-end">
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-[#111111] hover:underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="cursor-pointer transition-colors hover:text-[#111111] hover:underline underline-offset-4"
                >
                  Cookie Settings
                </button>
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
