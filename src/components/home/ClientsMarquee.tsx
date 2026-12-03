"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useAllLogoHomePage } from "@/apollo/actions";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";

interface BrandLogo {
  slug: string;
  name: string;
  fallbackSrc: string;
}

const ROW_1_CONFIG: BrandLogo[] = [
  { slug: "india-mobile-congress", name: "India Mobile Congress", fallbackSrc: "/images/home/224dc.png" },
  { slug: "india-ai-impact-expo-2026", name: "India AI Impact Expo", fallbackSrc: "/images/home/d6f45.png" },
  { slug: "bharat-renewable-energy-summit-and-expo-2026", name: "Bharat Renewable Energy Summit", fallbackSrc: "/images/home/65900.png" },
  { slug: "rezolve", name: "Rezolve AI", fallbackSrc: "/images/home/41195.png" },
  { slug: "arth-by-emcure", name: "Arth by Emcure", fallbackSrc: "/images/home/aebcb.png" },
  { slug: "vtiger-crm", name: "Vtiger CRM", fallbackSrc: "/images/home/a3f3e.png" },
  { slug: "meta-materials-circular-market", name: "Meta Materials Circular Markets", fallbackSrc: "/images/home/c472f.png" },
];

const ROW_2_CONFIG: BrandLogo[] = [
  { slug: "avaso", name: "AVASO Technology Solutions", fallbackSrc: "/images/home/5e13d.png" },
  { slug: "tata-digital", name: "Tata Digital", fallbackSrc: "/images/home/e4e01.png" },
  { slug: "hdfc", name: "HDFC Bank", fallbackSrc: "/images/home/beab9.png" },
  { slug: "ibpc", name: "IBPC", fallbackSrc: "/images/home/d3bf2.png" },
  { slug: "mccarthy-duffy", name: "McCarthy Duffy LLP", fallbackSrc: "/images/home/a7c61.png" },
  { slug: "alcon", name: "Alcon", fallbackSrc: "/images/home/f82e2.png" },
  { slug: "el-dorado", name: "El Dorado Capital", fallbackSrc: "/images/home/8134b.png" },
];

const ROW_3_CONFIG: BrandLogo[] = [
  { slug: "merino-laminates", name: "Merino", fallbackSrc: "/images/home/5184f.png" },
  { slug: "dubai-commerce-city", name: "Dubai CommerCity", fallbackSrc: "/images/home/4dbbc.png" },
  { slug: "mtc-e-waste", name: "MTC Group", fallbackSrc: "/images/home/3149f.png" },
  { slug: "untam3d", name: "UNTAM3D", fallbackSrc: "/images/home/f2075.png" },
  { slug: "emami", name: "Emami Group", fallbackSrc: "/images/home/8fcde.png" },
  { slug: "a1-builder", name: "A1 Builders", fallbackSrc: "/images/home/3b790.png" },
  { slug: "ang-infotech", name: "ANG Infotech", fallbackSrc: "/images/home/4755e.png" },
];

interface ResolvedLogo {
  name: string;
  src: string;
  href: string;
}

function buildCdnUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = (
    process.env.NEXT_PUBLIC_IMG ||
    "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/"
  ).replace(/\/+$/, "");
  return `${base}/${path.replace(/^\/+/, "")}`;
}

function LogoRow({
  logos,
  direction = "left",
}: {
  logos: ResolvedLogo[];
  direction?: "left" | "right";
}) {
  // Duplicate 4x (2x per half) so -50% loops seamlessly on wide 1920px+ screens
  const trackItems = [...logos, ...logos, ...logos, ...logos];

  return (
    <div className="group flex h-[96px] w-full items-center overflow-hidden md:h-[116px]">
      <div
        className={`flex w-max shrink-0 items-center gap-10 pr-10 group-hover:[animation-play-state:paused] md:gap-14 md:pr-14 ${
          direction === "right" ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {trackItems.map((logo, idx) => (
          <Link
            key={`${logo.name}-${idx}`}
            href={logo.href}
            aria-label={logo.name}
            className="group/logo relative flex h-[64px] w-[140px] shrink-0 items-center justify-center rounded-[12px] px-3 transition-all duration-200 hover:bg-black/[0.03] md:h-[76px] md:w-[170px]"
          >
            <img
              src={logo.src}
              alt={logo.name}
              className="max-h-[48px] max-w-full object-contain opacity-75 grayscale transition-all duration-200 group-hover/logo:opacity-100 group-hover/logo:grayscale-0 md:max-h-[54px]"
            />
            {/* Arrow shown on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1.5 top-1.5 flex size-[22px] -translate-x-1 translate-y-1 items-center justify-center rounded-full bg-[#111111] text-white opacity-0 shadow-sm transition-all duration-200 group-hover/logo:translate-x-0 group-hover/logo:translate-y-0 group-hover/logo:opacity-100"
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ClientsMarquee() {
  const { data } = useAllLogoHomePage();

  const [row1, row2, row3] = useMemo(() => {
    const bySlug = new Map(
      (data?.getAllLogoHomePage ?? [])
        .filter((c) => c.slug)
        .map((c) => [c.slug!, c])
    );

    const resolveRow = (config: BrandLogo[]): ResolvedLogo[] =>
      config.map((item) => {
        const client = bySlug.get(item.slug);
        const bwLogo =
          client?.blackAndWhiteLogo?.isVisible !== false
            ? client?.blackAndWhiteLogo?.logo
            : null;

        return {
          name: client?.projectName?.trim() || item.name,
          src: bwLogo ? buildCdnUrl(bwLogo) : item.fallbackSrc,
          href:
            client?.status && client?.slug
              ? `/case-studies/${client.slug}`
              : "/case-studies",
        };
      });

    return [
      resolveRow(ROW_1_CONFIG),
      resolveRow(ROW_2_CONFIG),
      resolveRow(ROW_3_CONFIG),
    ];
  }, [data]);

  return (
    <section
      aria-label="Trusted by global brands"
      className="relative flex w-full flex-col items-center gap-[40px] overflow-hidden bg-white py-[40px]"
    >
      <div className="relative flex w-full max-w-[1920px] flex-col items-center">
        {/* Row 1: Left */}
        <LogoRow logos={row1} direction="left" />
        {/* Row 2: Right */}
        <LogoRow logos={row2} direction="right" />
        {/* Row 3: Left */}
        <LogoRow logos={row3} direction="left" />

        {/* Left & Right edge fades matching Figma */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[80px] bg-gradient-to-r from-white to-transparent md:w-[107px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[80px] bg-gradient-to-l from-white to-transparent md:w-[107px]"
        />
      </div>

      <Reveal variant="up" delay={120}>
        <ActionPill href="#case-studies">View Case Studies</ActionPill>
      </Reveal>
    </section>
  );
}
