import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BuildForAiEraContactSection } from "@/components/home/ContactAndFaqSection";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowUpRight } from "@/components/shared/FaArrow";
import { Reveal } from "@/components/home/Reveal";
import { fetchSeoGraphQL, getPageSeoMetadata } from "@/lib/seo";
import { sortMainServices, sortSubServices } from "@/lib/services";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("sitemap", {
    canonical: "/sitemap",
    fallbackTitle: "Sitemap | PulsePlay Digital",
    fallbackDescription:
      "Browse the complete sitemap of PulsePlay Digital — including main pages, AI solutions, services, products, ventures, resources, careers, and legal information.",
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

export default async function SitemapPage() {
  const [servicesData, productsData, aiServicesData] = await Promise.all([
    fetchSeoGraphQL<{
      getAllServices?: {
        id: string;
        slug?: string | null;
        servicesName?: string | null;
        status?: boolean | null;
        sort?: string | null;
        parentCategory?: { id?: string | null; slug?: string | null } | null;
      }[] | null;
    }>(
      `query SitemapPageServices { getAllServices { id slug servicesName status sort parentCategory { id slug } } }`
    ),
    fetchSeoGraphQL<{
      getAllActiveProduct?: {
        slug?: string | null;
        productName?: string | null;
        status?: boolean | null;
      }[] | null;
    }>(
      `query SitemapPageProducts { getAllActiveProduct { slug productName status } }`
    ),
    fetchSeoGraphQL<{
      getAllAiServicesWeb?: {
        slug?: string | null;
        title?: string | null;
        badge?: string | null;
        status?: boolean | null;
      }[] | null;
    }>(
      `query SitemapPageAiServices { getAllAiServicesWeb { slug title badge status } }`
    ),
  ]);

  const activeServices = (servicesData?.getAllServices ?? []).filter(
    (s) => s.status !== false && s.slug && s.servicesName?.trim()
  );
  const parentServices = sortMainServices(
    activeServices.filter((s) => !s.parentCategory?.id)
  );
  const serviceLinks: SitemapLink[] = [
    { label: "All Services Overview", href: "/services" },
  ];
  for (const parent of parentServices) {
    serviceLinks.push({
      label: parent.servicesName!.trim(),
      href: `/services/${parent.slug}`,
    });
    const children = sortSubServices(
      activeServices.filter((s) => s.parentCategory?.id === parent.id),
      parent
    );
    for (const child of children) {
      serviceLinks.push({
        label: `↳ ${child.servicesName!.trim()}`,
        href: `/services/${parent.slug}/${child.slug}`,
      });
    }
  }

  const aiLinks: SitemapLink[] = [
    { label: "AI Solutions Overview", href: "/ai" },
    ...(aiServicesData?.getAllAiServicesWeb ?? [])
      .filter(
        (a) => a.status !== false && a.slug && (a.badge?.trim() || a.title?.trim())
      )
      .map((a) => ({
        label: a.badge?.trim() || a.title!.trim(),
        href: `/ai/${a.slug}`,
      })),
  ];

  const productLinks: SitemapLink[] = [
    { label: "All Products Overview", href: "/products" },
    ...(productsData?.getAllActiveProduct ?? [])
      .filter((p) => p.status !== false && p.slug && p.productName?.trim())
      .map((p) => ({
        label: p.productName!.trim(),
        href: `/products/${p.slug}`,
      })),
  ];

  const SITEMAP_GROUPS: SitemapGroup[] = [
    {
      num: "01",
      title: "Main Pages",
      description: "Core destinations across the PulsePlay Digital website.",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about-us" },
        { label: "Lines of Business", href: "/about/line-of-business" },
        { label: "AI & Digital Services", href: "/ai" },
        { label: "Services", href: "/services" },
        { label: "Products", href: "/products" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      num: "02",
      title: "AI & Digital Services",
      description: "Intelligent AI capabilities and automation solutions.",
      links: aiLinks,
    },
    {
      num: "03",
      title: "Products",
      description: "Scalable platforms and digital products built by PulsePlay.",
      links: productLinks,
    },
    {
      num: "04",
      title: "Company",
      description: "Meet our people, advisors, culture, and open opportunities.",
      links: [
        { label: "About Us", href: "/about-us" },
        { label: "Lines of Business", href: "/about/line-of-business" },
        { label: "Team", href: "/team" },
        { label: "Advisors", href: "/about-us/advisors" },
        { label: "Careers", href: "/careers" },
        { label: "Book a Strategy Call", href: "/contact" },
      ],
    },
    {
      num: "05",
      title: "Resources",
      description: "Explore insights, case studies, podcasts, events, and stories.",
      links: [
        { label: "Blog", href: "/blogs" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Podcast", href: "/podcast" },
        { label: "Events", href: "/events" },
        { label: "Testimonials", href: "/testimonials" },
      ],
    },
    {
      num: "06",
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
      num: "07",
      title: "Services Directory",
      description: "End-to-end digital transformation, marketing, and engineering.",
      links: serviceLinks,
    },
    {
      num: "08",
      title: "Legal & Policies",
      description: "Transparency, compliance, and crawler documentation.",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Sitemap", href: "/sitemap" },
        { label: "XML Sitemap", href: "/sitemap.xml" },
      ],
    },
  ];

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
              <Reveal
                key={group.title}
                variant="up"
                delay={idx * 60}
                className={`flex ${group.num === "07" ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
              >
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

                  <ul
                    className={`mt-5 border-t border-black/[0.06] pt-5 text-[14.5px] ${group.num === "07"
                      ? "grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2"
                      : "flex flex-col gap-2.5"
                      }`}
                  >
                    {group.links.map((item) => (
                      <li key={`${group.num}-${item.href}-${item.label}`}>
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
                            className={`text-[#333333] transition-colors hover:text-[#111111] hover:underline underline-offset-4 ${item.label.startsWith("↳")
                              ? "pl-3 text-[13.5px] text-[#6f6f6f]"
                              : "font-medium"
                              }`}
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

      <BuildForAiEraContactSection />

      <Footer />
    </div>
  );
}
