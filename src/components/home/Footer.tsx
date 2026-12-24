"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  useAllActiveProducts,
  useAllAiServicesWeb,
  useAllServices,
  useNewsLetter,
} from "@/apollo/actions";
import { openCookieSettings } from "@/lib/cookies";
import { sortMainServices, sortSubServices } from "@/lib/services";
import {
  FooterMountainScene,
  type FooterOfficeLocation,
} from "./FooterLocationsPushpin";
import { SOCIAL_LINKS } from "./SocialIcons";

interface FooterLinkItem {
  label: string;
  href?: string;
}

interface FooterSection {
  title: string;
  href?: string;
  items: FooterLinkItem[];
}

const COMPANY_SECTION: FooterSection = {
  title: "Company",
  items: [
    { label: "About Us", href: "/about-us" },
    { label: "Lines of Businesses", href: "/about/line-of-business" },
    { label: "Team", href: "/team" },
    { label: "Advisors", href: "/about-us/advisors" },
    { label: "Careers", href: "/careers" },
  ],
};

const RESOURCES_SECTION: FooterSection = {
  title: "Resources",
  items: [
    { label: "Blog", href: "/blogs" },
    { label: "Customers", href: "/case-studies" },
    { label: "Podcast", href: "/podcast" },
    { label: "Events", href: "/events" },
    { label: "Testimonials", href: "/testimonials" },
  ],
};

const OFFICE_LOCATIONS: FooterOfficeLocation[] = [
  {
    city: "Dharamshala",
    countryCode: "IN",
    accentColor: "#e8432e",
    isHeadOffice: true,
    image: "/images/pulseplay-website-footer.png",
    imageAlt: "The Dhauladhar mountain range above Dharamshala",
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
    addressLines: [
      "Sushma Cottage, Ram Nagar",
      "Dharamshala 176215",
      "Himachal Pradesh, India",
    ],
    phone: "+91 91751 00108",
    phoneHref: "tel:+919175100108",
    email: "info@pulseplaydigital.com",
  },
  {
    city: "Dubai",
    countryCode: "AE",
    accentColor: "#EC008C",
    image: "/images/dubai.webp",
    imageAlt: "Dubai skyline with Burj Khalifa and palm trees",
    timeZone: "Asia/Dubai",
    timeZoneLabel: "GST",
    addressLines: [
      "BCB2 511-SD01, Fifth Floor",
      "Business Cluster, Building 2",
      "Dubai CommerCity, UAE",
    ],
    phone: "+971 54 379 6055",
    phoneHref: "tel:+971543796055",
    email: "info@pulseplaydigital.com",
  },
  {
    city: "Pune",
    countryCode: "IN",
    accentColor: "#C88A00",
    image: "/images/pune.webp",
    imageAlt: "Pune cityscape with Shaniwar Wada and Sahyadri hills",
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
    addressLines: [
      "9 Yugm Advent, Lulla Nagar",
      "Pune 411 040, Maharashtra",
      "India",
    ],
    phone: "+91 98346 62720",
    phoneHref: "tel:+919834662720",
    email: "info@pulseplaydigital.com",
  },
  {
    city: "New Jersey",
    countryCode: "US",
    accentColor: "#184898",
    image: "/images/new_jersey.webp",
    imageAlt: "New Jersey waterfront skyline along the Hudson River",
    timeZone: "America/New_York",
    timeZoneLabel: "ET",
    addressLines: [
      "1100 Cornwall Road, Suite 114",
      "Monmouth Junction",
      "NJ 08852, USA",
    ],
    phone: "+1 732 645 1250",
    phoneHref: "tel:+17326451250",
    email: "info@pulseplaydigital.com",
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

function normalizeTitle(val?: string | null): string {
  return (val ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** Assign sections into the exact 3-row footer directory layout. */
function packIntoThreeRows(
  aiSection: FooterSection | null,
  productsSection: FooterSection | null,
  serviceSections: FooterSection[]
): [FooterSection[], FooterSection[], FooterSection[]] {
  const used = new Set<string>();

  const take = (matcher: (title: string) => boolean): FooterSection | undefined => {
    const found = serviceSections.find(
      (s) => !used.has(s.title) && matcher(normalizeTitle(s.title))
    );
    if (found) used.add(found.title);
    return found;
  };

  // Row 1: AI & Digital Services (1st), Strategy & Data (2nd), SEO/ASO/GEO, Social Media Marketing, Performance Marketing
  const row1: FooterSection[] = [];
  if (aiSection) row1.push(aiSection);
  const strategy = take((t) => t.includes("strategy"));
  if (strategy) row1.push(strategy);
  const seo = take((t) => t.includes("seo") || t.includes("aso") || t.includes("geo"));
  if (seo) row1.push(seo);
  const social = take((t) => t.includes("social media"));
  if (social) row1.push(social);
  const perf = take((t) => t.includes("performance marketing"));
  if (perf) row1.push(perf);

  // Row 2: Digital Technology, Quality Assurance, Creative Design/Video, Content Marketing, CRM & MarTech
  const row2: FooterSection[] = [];
  const digitalTech = take(
    (t) =>
      t.includes("digital technology") ||
      t.includes("website design") ||
      t.includes("growth services")
  );
  if (digitalTech) row2.push(digitalTech);
  const qa = take(
    (t) =>
      t.includes("quality assurance") ||
      t.includes("security testing") ||
      t.includes("qa")
  );
  if (qa) row2.push(qa);
  const creative = take(
    (t) => t.includes("creative") || t.includes("video") || t.includes("story telling")
  );
  if (creative) row2.push(creative);
  const content = take((t) => t.includes("content marketing"));
  if (content) row2.push(content);
  const crm = take((t) => t.includes("crm") || t.includes("martech"));
  if (crm) row2.push(crm);

  // Append any remaining dynamic services to Row 2
  const remaining = serviceSections.filter((s) => !used.has(s.title));
  row2.push(...remaining);

  // Row 3: Company, Resources & Products
  const row3: FooterSection[] = [COMPANY_SECTION, RESOURCES_SECTION];
  if (productsSection) row3.push(productsSection);

  return [row1, row2, row3];
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeNewsletter, { loading, error }] = useNewsLetter();
  const { data: servicesData } = useAllServices();
  const { data: productsData } = useAllActiveProducts();
  const { data: aiServicesData } = useAllAiServicesWeb();

  const rows = useMemo<[FooterSection[], FooterSection[], FooterSection[]]>(() => {
    // 1. AI & Digital Services
    const activeAi = sortByOrder(
      (aiServicesData?.getAllAiServicesWeb ?? []).filter(
        (a) => a.status !== false && a.slug && (a.badge?.trim() || a.title?.trim())
      )
    );
    const aiSection: FooterSection | null =
      activeAi.length > 0
        ? {
          title: "AI & Digital Services",
          href: "/ai",
          items: activeAi.map((item) => ({
            label: item.badge?.trim() || item.title.trim(),
            href: `/ai/${item.slug}`,
          })),
        }
        : null;

    // 2. Products
    const activeProducts = sortByOrder(
      (productsData?.getAllActiveProduct ?? []).filter(
        (p) => p.status !== false && p.slug && p.productName?.trim()
      )
    );
    const productsSection: FooterSection | null =
      activeProducts.length > 0
        ? {
          title: "Products",
          href: "/products",
          items: activeProducts.map((p) => ({
            label: p.productName!.trim(),
            href: `/products/${p.slug}`,
          })),
        }
        : null;

    // 3. Services & Sub-Services
    const activeServices = sortByOrder(
      (servicesData?.getAllServices ?? []).filter(
        (s) => s.status !== false && s.slug && s.servicesName?.trim()
      )
    );
    const parentServices = sortMainServices(
      activeServices.filter((s) => !s.parentCategory?.id)
    );
    const serviceSections: FooterSection[] = parentServices.map((parent) => {
      const children = sortSubServices(
        activeServices.filter((s) => s.parentCategory?.id === parent.id),
        parent
      );
      return {
        title: parent.servicesName!.trim(),
        href: `/services/${parent.slug}`,
        items:
          children.length > 0
            ? children.map((child) => ({
              label: child.servicesName!.trim(),
              href: `/services/${parent.slug}/${child.slug}`,
            }))
            : [{ label: "View Service", href: `/services/${parent.slug}` }],
      };
    });

    return packIntoThreeRows(aiSection, productsSection, serviceSections);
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
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#fdfaf6] via-[55%] to-[#fbf7f2] pt-[56px]">
      {/* Site's warm pastel ambient glows (no blue background gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-[4%] top-[40px] h-[520px] w-[45%] rounded-full opacity-65 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(207,232,218,0.7) 0%, rgba(207,232,218,0) 70%)",
          }}
        />
        <div
          className="absolute left-[28%] top-[220px] h-[520px] w-[48%] rounded-full opacity-75 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.75) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          className="absolute right-[4%] top-[20px] h-[520px] w-[45%] rounded-full opacity-65 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.68) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
      </div>

      {/* Top Content: Newsletter Card + 3-Row Menu */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[44px] px-6 md:px-10">
        {/* Horizontal Newsletter Banner Card */}
        <div className="flex w-full flex-col items-stretch justify-between gap-5 rounded-[22px] border border-white/95 bg-white/95 px-6 py-6 shadow-[0_18px_46px_-22px_rgba(17,17,17,0.12)] backdrop-blur-md lg:flex-row lg:items-center lg:gap-10 lg:px-9 lg:py-7">
          <div className="flex flex-1 flex-col gap-1.5 text-center lg:text-left">
            <p className="text-[#111111]">
              <span className="text-[21px] font-bold leading-[1.25] tracking-[-0.02em] md:text-[24px]">
                Stay Curious.{" "}
              </span>
              <span className="font-serif-italic text-[23px] font-normal leading-[1.25] md:text-[26px]">
                Stay Ahead.
              </span>
            </p>
            <p className="mx-auto max-w-[460px] text-[13px] font-normal leading-[20px] text-[#6f6f6f] lg:mx-0">
              Get the latest perspectives on Agentic AI, emerging technologies, digital transformation, and the ideas shaping tomorrow. Delivered straight to your inbox.
            </p>
          </div>

          <div className="flex w-full flex-1 flex-col gap-1.5">
            <form
              onSubmit={handleSubscribe}
              className="flex w-full flex-col gap-2.5 sm:h-[50px] sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:border sm:border-black/[0.09] sm:bg-white sm:py-[5px] sm:pl-5 sm:pr-[5px] sm:focus-within:border-black/25 sm:focus-within:shadow-xs"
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
                className={`group relative inline-flex h-[44px] w-full shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full px-[24px] text-[13.5px] font-semibold leading-[20px] tracking-[0.25px] text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02] active:scale-[0.98] sm:h-[40px] sm:w-auto ${loading ? "pointer-events-none opacity-75" : ""
                  }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#111827]"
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

        {/* Directory Menu */}
        <div className="flex w-full flex-col gap-10 pt-2">
          {/* Row 1 */}
          <div className="grid w-full grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {rows[0].map((sec) => (
              <nav
                key={sec.title}
                aria-label={sec.title}
                className="flex flex-col gap-2.5"
              >
                {sec.href ? (
                  <Link
                    href={sec.href}
                    className="w-fit text-[13.5px] font-bold leading-[18px] text-[#111827] transition-opacity hover:opacity-75"
                  >
                    {sec.title}
                  </Link>
                ) : (
                  <h3 className="text-[13.5px] font-bold leading-[18px] text-[#111827]">
                    {sec.title}
                  </h3>
                )}

                <ul className="flex flex-col gap-[6px] text-[12.5px] font-normal leading-[18px] text-[#6b7280]">
                  {sec.items.map((item) => (
                    <li key={`${sec.title}-${item.label}`}>
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-[#111111]"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Row 2 with Company, Resources & Products stacked neatly under cols 3, 4 & 5 */}
          <div className="grid w-full grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {rows[1].map((sec, colIdx) => {
              const stackedBottom =
                colIdx === 2
                  ? rows[2][0]
                  : colIdx === 3
                    ? rows[2][1]
                    : colIdx === 4
                      ? rows[2][2]
                      : undefined;

              return (
                <div key={sec.title} className="flex flex-col gap-8">
                  <nav aria-label={sec.title} className="flex flex-col gap-2.5">
                    {sec.href ? (
                      <Link
                        href={sec.href}
                        className="w-fit text-[13.5px] font-bold leading-[18px] text-[#111827] transition-opacity hover:opacity-75"
                      >
                        {sec.title}
                      </Link>
                    ) : (
                      <h3 className="text-[13.5px] font-bold leading-[18px] text-[#111827]">
                        {sec.title}
                      </h3>
                    )}

                    <ul className="flex flex-col gap-[6px] text-[12.5px] font-normal leading-[18px] text-[#6b7280]">
                      {sec.items.map((item) => (
                        <li key={`${sec.title}-${item.label}`}>
                          {item.href ? (
                            <Link
                              href={item.href}
                              className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-[#111111]"
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <span>{item.label}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {stackedBottom && (
                    <nav
                      aria-label={stackedBottom.title}
                      className="flex flex-col gap-2.5"
                    >
                      {stackedBottom.href ? (
                        <Link
                          href={stackedBottom.href}
                          className="w-fit text-[13.5px] font-bold leading-[18px] text-[#111827] transition-opacity hover:opacity-75"
                        >
                          {stackedBottom.title}
                        </Link>
                      ) : (
                        <h3 className="text-[13.5px] font-bold leading-[18px] text-[#111827]">
                          {stackedBottom.title}
                        </h3>
                      )}

                      <ul className="flex flex-col gap-[6px] text-[12.5px] font-normal leading-[18px] text-[#6b7280]">
                        {stackedBottom.items.map((item) => (
                          <li key={`${stackedBottom.title}-${item.label}`}>
                            {item.href ? (
                              <Link
                                href={item.href}
                                className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-[#111111]"
                              >
                                {item.label}
                              </Link>
                            ) : (
                              <span>{item.label}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </nav>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Width Dhauladhar Mountain Scene + Rising Wordmark + 4 Overlapping Office Cards */}
      <FooterMountainScene offices={OFFICE_LOCATIONS} />

      {/* Bottom Legal + Circular Social Icons + Back to Top Bar matching screenshot */}
      <div className="relative z-30 bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-4 px-6 py-6 text-[12.5px] text-[#6f6f6f] md:px-10 lg:grid-cols-[1fr_auto_1fr]">
          <p className="text-center lg:text-left">
            © 2026 PulsePlay Digital Private Limited. All Rights Reserved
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
                className="group inline-flex size-[34px] items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111111] grayscale contrast-125 brightness-90 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:border-black/25 hover:brightness-75 hover:shadow-[0_10px_22px_-8px_rgba(0,0,0,0.18)]"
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
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="cursor-pointer rounded-full bg-[#111827] px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(17,24,39,0.45)] transition hover:scale-[1.03] hover:bg-[#1f2937] active:scale-[0.98]"
            >
              Back to top
            </button>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button (bottom-right) */}
      <a
        href="https://wa.me/919175100108"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+91 91751 00108)"
        title="Chat on WhatsApp (+91 91751 00108)"
        className="fixed bottom-6 right-6 z-50 inline-flex size-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-[#1fb858] hover:shadow-[0_16px_34px_-6px_rgba(37,211,102,0.65)] active:scale-95"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.94L0 24l6.34-1.66a11.86 11.86 0 0 0 5.72 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.87 9.87 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </footer>
  );
}
