"use client";

import { useState } from "react";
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

function getColorLuminance(raw?: string | null): number | null {
  const str = raw?.trim();
  if (!str) return null;

  let r = 0;
  let g = 0;
  let b = 0;

  const hexMatch = str.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    const hex = hexMatch[1];
    if (hex.length === 3) {
      r = Number.parseInt(hex[0] + hex[0], 16);
      g = Number.parseInt(hex[1] + hex[1], 16);
      b = Number.parseInt(hex[2] + hex[2], 16);
    } else {
      r = Number.parseInt(hex.slice(0, 2), 16);
      g = Number.parseInt(hex.slice(2, 4), 16);
      b = Number.parseInt(hex.slice(4, 6), 16);
    }
  } else {
    const rgbMatch = str.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (!rgbMatch) return null;
    r = Number(rgbMatch[1]);
    g = Number(rgbMatch[2]);
    b = Number(rgbMatch[3]);
  }

  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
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
  const lum = getColorLuminance(brand.bgColor);
  const isDarkBg = lum !== null && lum < 0.48 && Boolean(brand.bgColor?.trim());
  const tileBg = isDarkBg ? brand.bgColor!.trim() : "#ffffff";

  const inner = (
    <div
      style={{ backgroundColor: tileBg }}
      className={`group/brand flex h-[92px] w-[176px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border px-5 py-4 shadow-[0_4px_16px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(15,23,42,0.08)] md:h-[104px] md:w-[200px] ${
        isDarkBg
          ? "border-white/15 hover:border-white/30"
          : "border-black/[0.07] hover:border-black/[0.15]"
      }`}
    >
      {brand.logoUrl && !broken ? (
        <img
          src={brand.logoUrl}
          alt={brand.label}
          loading="lazy"
          onError={onBroken}
          className="max-h-[54px] w-auto max-w-[148px] object-contain opacity-90 transition-all duration-200 group-hover/brand:scale-[1.04] group-hover/brand:opacity-100"
        />
      ) : (
        <span
          className={`line-clamp-2 text-center text-[13px] font-semibold ${
            isDarkBg ? "text-white" : "text-[#111111]"
          }`}
        >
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
        <div className="group relative flex w-full items-center overflow-hidden">
          <div
            style={{ animationDuration: `${durationSeconds}s` }}
            className="animate-marquee flex w-max shrink-0 items-center gap-4 pr-4 group-hover:[animation-play-state:paused] md:gap-5 md:pr-5"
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

