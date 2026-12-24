"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useAllActiveProducts } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import {
  AnimatedSplitText,
  ImageReveal,
  InteractiveItalicText,
} from "@/components/home/PremiumMotion";
import { Reveal } from "@/components/home/Reveal";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl, stripHtml } from "@/lib/media";
import { resolveProductCardTags, resolveProductTagline } from "@/lib/products";

const CARD_PASTEL_BG = [
  "#ebe6f5",
  "#ddeaf7",
  "#e4f2eb",
  "#fdf2e8",
  "#f5e9ee",
  "#e9e7df",
];

export function ProductsListingClient() {
  const { data, loading } = useAllActiveProducts();

  const products = useMemo(() => {
    return (data?.getAllActiveProduct ?? []).filter(
      (p) => p.status !== false && p.slug
    );
  }, [data]);

  const allSameDefaultBg = useMemo(
    () =>
      products.every(
        (p) =>
          !p.cardBgColor?.trim() ||
          p.cardBgColor.trim().toUpperCase() === "#F3F0FF"
      ),
    [products]
  );

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      {/* Ambient pastel radial mesh */}
      <AmbientPastelBg />

      {/* Hero + Split-Layout Product Cards matching Home ProductsSection */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-24 pt-12 md:px-10 md:pt-16">
        <Reveal
          variant="up"
          immediate
          className="mx-auto mb-12 flex max-w-[960px] flex-col items-center gap-[15px] text-center"
        >
          <h1 className="text-[#111111]">
            <AnimatedSplitText
              text="Products That Think Ahead,"
              immediate
              className="block text-[34px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px] xl:text-[48px]"
            />
            <InteractiveItalicText
              immediate
              className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
            >
              Built to Move the World Forward.
            </InteractiveItalicText>
          </h1>
          <p className="max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
            From intelligent AI agents to powerful business platforms, we build
            products that simplify complexity, empower people, and transform the
            way businesses and communities work.
          </p>
        </Reveal>

        {loading && products.length === 0 ? (
          <div className="flex w-full flex-col gap-[24px]">
            {Array.from({ length: 2 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length],
                }}
                className="flex w-full animate-pulse flex-col items-stretch justify-between gap-4 overflow-hidden rounded-[24px] border border-black/[0.06] p-[16px] sm:p-[20px] lg:flex-row"
              >
                <div className="flex flex-1 flex-col justify-between gap-8 p-[12px] sm:p-[20px]">
                  <div className="h-10 w-16 rounded bg-black/[0.08]" />
                  <div className="flex flex-col gap-5">
                    <div className="h-8 w-56 rounded bg-black/[0.08]" />
                    <div className="space-y-2.5">
                      <div className="h-4 w-full rounded bg-black/[0.06]" />
                      <div className="h-4 w-4/5 rounded bg-black/[0.06]" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <div className="h-7 w-24 rounded-full bg-white/80" />
                      <div className="h-7 w-20 rounded-full bg-white/80" />
                    </div>
                    <div className="h-11 w-36 rounded-full bg-black/[0.12]" />
                  </div>
                </div>
                <div className="h-[300px] w-full rounded-[16px] bg-white/75 sm:h-[400px] lg:h-[560px] lg:flex-1" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[24px] border border-[#e2dcd0] bg-white py-20 text-center">
            <p className="text-[18px] font-bold text-[#111111]">
              No products published yet
            </p>
            <p className="mt-1.5 text-[14px] text-[#6f6f6f]">
              Publish a product in the admin dashboard to see it here.
            </p>
          </div>
        ) : (
          <div className="flex w-full flex-col gap-[24px]">
            {products.map((product, idx) => {
              const cardBg = allSameDefaultBg
                ? CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length]
                : product.cardBgColor?.trim() ||
                  CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length];
              const logoUrl = buildCdnUrl(product.logo);
              const tagline = resolveProductTagline(product);
              const description =
                product.shortDescription?.trim() ||
                product.heroSection?.paragraph?.trim() ||
                stripHtml(product.para) ||
                "";
              const tags = resolveProductCardTags(product, 6);
              const imageUrl = buildCdnUrl(
                product.heroSection?.image ||
                  product.image?.mobile ||
                  product.image?.dashBoard ||
                  product.image?.laptop
              );

              return (
                <article
                  key={product.id}
                  style={{ backgroundColor: cardBg }}
                  className="group flex w-full flex-col items-stretch justify-between gap-4 overflow-hidden rounded-[24px] border border-[rgba(17,17,17,0.06)] p-[16px] shadow-[0_12px_36px_-12px_rgba(0,0,0,0.08)] sm:p-[20px] lg:flex-row"
                >
                  {/* Left content column */}
                  <div className="flex flex-1 flex-col justify-between gap-8 p-[12px] sm:p-[20px]">
                    {logoUrl ? (
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex w-fit items-center rounded-[10px] border border-black/[0.06] bg-white px-4 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
                      >
                        <img
                          src={logoUrl}
                          alt={`${product.productName || "Product"} logo`}
                          className="h-9 w-auto max-w-[180px] object-contain object-left md:h-10"
                        />
                      </Link>
                    ) : (
                      <div aria-hidden="true" />
                    )}

                    <div className="flex flex-col items-start gap-[32px] md:gap-[42px]">
                      <div className="flex flex-col gap-[10px]">
                        <Link href={`/products/${product.slug}`}>
                          <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-1px] text-black transition-opacity hover:opacity-80 md:text-[34px] md:tracking-[-1.5px]">
                            {product.productName}
                            {tagline && (
                              <span className="text-[14px] font-normal tracking-normal text-black/65 md:text-[16px]">
                                {" "}- {tagline}
                              </span>
                            )}
                          </h2>
                        </Link>
                        {description && (
                          <p className="mt-1 text-[16px] font-normal leading-[26px] text-black/85 md:text-[18px] md:leading-[30px]">
                            {description}
                          </p>
                        )}
                      </div>

                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-[8px]">
                          {tags.map((tag, tIdx) => (
                            <span
                              key={`${tag}-${tIdx}`}
                              className="inline-flex items-center justify-center rounded-full bg-white px-[15px] py-[6px] text-[12px] font-medium leading-[16px] tracking-[0.5px] text-black transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <ActionPill href={`/products/${product.slug}`}>
                        Know More
                      </ActionPill>
                    </div>
                  </div>

                  {/* Right image column */}
                  <div className="relative h-[300px] w-full overflow-hidden rounded-[16px] bg-white sm:h-[400px] lg:h-[580px] lg:flex-1">
                    {imageUrl ? (
                      <ImageReveal
                        src={imageUrl}
                        alt={product.productName || "Product"}
                        className="size-full object-cover transition-transform duration-700"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center bg-white/80 text-[24px] font-bold text-[#111111]/40">
                        {product.productName}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
