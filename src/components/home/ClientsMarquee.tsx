"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useLogoSlider } from "@/apollo/actions";
import type { LogoSliderItem } from "@/apollo/queries";
import { ActionPill } from "./ActionPill";
import { Reveal } from "./Reveal";

interface ResolvedLogo {
  id: string;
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

function mapSliderItems(items?: LogoSliderItem[] | null): ResolvedLogo[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => Boolean(item?.logo?.trim()))
    .map((item) => ({
      id: item.clientId,
      name: item.projectName?.trim() || item.slug?.trim() || "Client",
      src: buildCdnUrl(item.logo!.trim()),
      href:
        item.status && item.slug
          ? `/case-studies/${item.slug}`
          : "/case-studies",
    }));
}

function LogoRow({
  logos,
  direction = "left",
}: {
  logos: ResolvedLogo[];
  direction?: "left" | "right";
}) {
  // Repeat each half enough times so -50% loops seamlessly on wide 1920px+ screens
  const repeatPerHalf = Math.max(2, Math.ceil(10 / logos.length));
  const halfTrack = Array.from({ length: repeatPerHalf }, () => logos).flat();
  const trackItems = [...halfTrack, ...halfTrack];
  // Scale duration by item count so marquee scrolls at a steady, relaxed speed
  const durationSeconds = Math.max(45, Math.round(halfTrack.length * 4.5));

  return (
    <div className="group flex h-[96px] w-full items-center overflow-hidden md:h-[116px]">
      <div
        style={{ animationDuration: `${durationSeconds}s` }}
        className={`flex w-max shrink-0 items-center gap-10 pr-10 group-hover:[animation-play-state:paused] md:gap-14 md:pr-14 ${direction === "right" ? "animate-marquee-reverse" : "animate-marquee"
          }`}
      >
        {trackItems.map((logo, idx) => (
          <Link
            key={`${logo.id}-${idx}`}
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
  const { data } = useLogoSlider();

  const configuredRows = useMemo(() => {
    const slider = data?.getLogoSlider;
    if (!slider) return [];

    const candidateRows: {
      key: string;
      direction: "left" | "right";
      logos: ResolvedLogo[];
    }[] = [
      { key: "row1", direction: "left", logos: mapSliderItems(slider.row1) },
      { key: "row2", direction: "right", logos: mapSliderItems(slider.row2) },
      { key: "row3", direction: "left", logos: mapSliderItems(slider.row3) },
    ];

    return candidateRows.filter((r) => r.logos.length > 0);
  }, [data]);

  return (
    <section
      aria-label="Trusted by global brands"
      className="relative flex w-full flex-col items-center gap-[40px] overflow-hidden bg-white py-[40px]"
    >
      {configuredRows.length > 0 && (
        <div className="relative flex w-full max-w-[1920px] flex-col items-center">
          {configuredRows.map((row) => (
            <LogoRow
              key={row.key}
              logos={row.logos}
              direction={row.direction}
            />
          ))}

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
      )}

      <Reveal variant="up" delay={120}>
        <ActionPill href="#case-studies">View Case Studies</ActionPill>
      </Reveal>
    </section>
  );
}
