"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export interface TrustedBrandItem {
  key: string;
  label: string;
  logoUrl: string;
  slug: string | null;
  bgColor?: string | null;
}

interface TrustedBrandsSliderProps {
  brands: TrustedBrandItem[];
  heading: string;
  subHeading: string;
}

function BrandLogoTile({
  brand,
  broken,
  onBroken,
}: {
  brand: TrustedBrandItem;
  broken: boolean;
  onBroken: () => void;
}) {
  const inner = (
    <div className="group/brand flex h-[92px] w-[176px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-black/[0.07] bg-white px-5 py-4 shadow-[0_4px_16px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/[0.15] hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] md:h-[104px] md:w-[200px]">
      {brand.logoUrl && !broken ? (
        <img
          src={brand.logoUrl}
          alt={brand.label}
          loading="lazy"
          onError={onBroken}
          className="max-h-[54px] w-auto max-w-[148px] object-contain opacity-90 transition-all duration-200 group-hover/brand:scale-[1.04] group-hover/brand:opacity-100"
        />
      ) : (
        <span className="line-clamp-2 text-center text-[13px] font-semibold text-[#111111]">
          {brand.label}
        </span>
      )}
    </div>
  );

  if (brand.slug) {
    return (
      <Link href={`/case-studies/${brand.slug}`} title={brand.label}>
        {inner}
      </Link>
    );
  }

  return <div title={brand.label}>{inner}</div>;
}

export function TrustedBrandsSlider({
  brands,
  heading,
  subHeading,
}: TrustedBrandsSliderProps) {
  const [brokenKeys, setBrokenKeys] = useState<Record<string, boolean>>({});
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (brands.length === 0) return null;

  // Use marquee only when there are enough brands to fill a wide track nicely
  const shouldScroll = brands.length >= 4;

  // Repeat each half so -50% loops seamlessly on wide 1920px+ screens
  const repeatPerHalf = shouldScroll
    ? Math.max(2, Math.ceil(10 / brands.length))
    : 1;
  const halfTrack = shouldScroll
    ? Array.from({ length: repeatPerHalf }, () => brands).flat()
    : brands;
  const trackItems = shouldScroll ? [...halfTrack, ...halfTrack] : brands;
  const durationSeconds = Math.max(32, Math.round(halfTrack.length * 3.8));

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  return (
    <section
      id="trusted-brands"
      className="relative z-10 w-full scroll-mt-[112px] overflow-hidden py-16 md:py-20"
    >
      <div className="mx-auto mb-10 max-w-[1440px] px-6 text-center md:px-10">
        <h2 className="text-[#111111]">
          <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[40px]">
            {heading}
          </span>
          <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[42px]">
            {subHeading}
          </span>
        </h2>
      </div>

      {shouldScroll ? (
        <>
          <div className="group relative flex w-full items-center overflow-hidden">
            <div
              ref={scrollerRef}
              className="flex w-full overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div
                style={{ animationDuration: `${durationSeconds}s` }}
                className="animate-marquee flex w-max shrink-0 items-center gap-4 px-6 pr-4 group-hover:[animation-play-state:paused] md:gap-5 md:px-10 md:pr-5"
              >
                {trackItems.map((brand, idx) => (
                  <BrandLogoTile
                    key={`${brand.key}-${idx}`}
                    brand={brand}
                    broken={Boolean(brokenKeys[brand.key])}
                    onBroken={() =>
                      setBrokenKeys((prev) => ({ ...prev, [brand.key]: true }))
                    }
                  />
                ))}
              </div>
            </div>

            {/* Soft left & right edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[64px] bg-gradient-to-r from-white to-transparent md:w-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[64px] bg-gradient-to-l from-white to-transparent md:w-[120px]"
            />
          </div>

          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Scroll brands left"
              onClick={() => scrollByStep(-1)}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Scroll brands right"
              onClick={() => scrollByStep(1)}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition hover:border-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </>
      ) : (
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-4 px-6 md:gap-5 md:px-10">
          {brands.map((brand) => (
            <BrandLogoTile
              key={brand.key}
              brand={brand}
              broken={Boolean(brokenKeys[brand.key])}
              onBroken={() =>
                setBrokenKeys((prev) => ({ ...prev, [brand.key]: true }))
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

