"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useAllActiveProducts } from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { buildCdnUrl, stripHtml } from "@/lib/media";

const FALLBACK_BG_COLORS = [
  "#eae4ff",
  "#f7e9d6",
  "#dff1f2",
  "#f5e5ec",
  "#e9e7df",
];

export function ProductsListingClient() {
  const { data, loading } = useAllActiveProducts();
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const products = useMemo(() => {
    return (data?.getAllActiveProduct ?? []).filter(
      (p) => p.status !== false && p.slug
    );
  }, [data]);

  useEffect(() => {
    if (products.length === 0) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;

    const updateCards = () => {
      rafId = 0;
      const cards = cardRefs.current;
      const vh = window.innerHeight || 900;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (!card) continue;

        const rect = card.getBoundingClientRect();

        const exitStart = vh * 0.22;
        const exitEnd = -rect.height * 0.65;
        let exitProgress = 0;
        if (rect.top < exitStart) {
          exitProgress = Math.min(
            Math.max(
              (exitStart - rect.top) / Math.max(exitStart - exitEnd, 1),
              0
            ),
            1
          );
        }

        const enterStart = vh * 1.05;
        const enterEnd = vh * 0.65;
        let enterProgress = 1;
        if (rect.top > enterEnd) {
          enterProgress = Math.min(
            Math.max(
              (enterStart - rect.top) / Math.max(enterStart - enterEnd, 1),
              0
            ),
            1
          );
        }

        const rotateX = exitProgress * 14 - (1 - enterProgress) * 5;
        const scale = 1 - exitProgress * 0.08 - (1 - enterProgress) * 0.03;
        const opacity =
          Math.max(1 - exitProgress * 0.5, 0.4) * (0.55 + enterProgress * 0.45);

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [products]);

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      {/* Ambient pastel radial mesh matching Figma & Blog page */}
      <AmbientPastelBg />

      {/* Hero matching Figma Products-Landing */}
      <section className="relative z-10 mx-auto flex max-w-[1520px] flex-col items-center gap-[20px] px-6 pb-12 pt-10 text-center md:pt-14">
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            Products That Think Ahead,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Built to Move the World Forward.
          </span>
        </h1>
        <p className="max-w-[820px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          From intelligent AI agents to powerful business platforms, we build
          products that simplify complexity, empower people, and transform the
          way businesses and communities work.
        </p>
      </section>

      {/* Stacked Product Cards matching Home ProductsSection */}
      <section className="relative z-10 mx-auto max-w-[1200px] px-6 pb-24 pt-2">
        {loading && products.length === 0 ? (
          <div className="flex flex-col gap-[24px]">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex animate-pulse flex-col gap-6 rounded-[24px] border border-[rgba(17,17,17,0.06)] bg-[#f4f2fa] p-[20px] lg:flex-row"
              >
                <div className="flex flex-1 flex-col justify-between gap-10 p-5">
                  <div className="h-12 w-16 rounded bg-black/[0.08]" />
                  <div className="space-y-4">
                    <div className="h-8 w-64 rounded bg-black/[0.08]" />
                    <div className="h-5 w-full rounded bg-black/[0.06]" />
                    <div className="h-5 w-4/5 rounded bg-black/[0.06]" />
                    <div className="flex gap-2 pt-2">
                      <div className="h-7 w-28 rounded-full bg-white/80" />
                      <div className="h-7 w-28 rounded-full bg-white/80" />
                      <div className="h-7 w-24 rounded-full bg-white/80" />
                    </div>
                  </div>
                </div>
                <div className="h-[340px] w-full rounded-[16px] bg-white lg:h-[520px] lg:flex-1" />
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
              const cardNumber = String(idx + 1).padStart(2, "0");
              const bgColor =
                product.cardBgColor?.trim() ||
                FALLBACK_BG_COLORS[idx % FALLBACK_BG_COLORS.length];
              const description =
                product.heroSection?.paragraph?.trim() ||
                stripHtml(product.para) ||
                "";
              const rawTags = (product.tags ?? [])
                .map((t) => t?.trim())
                .filter((t): t is string => Boolean(t));
              const visibleTags = rawTags.slice(0, 6);
              const extraCount = rawTags.length - visibleTags.length;
              const imgSrc = buildCdnUrl(
                product.heroSection?.image ||
                  product.image?.mobile ||
                  product.image?.dashBoard ||
                  product.image?.laptop
              );

              return (
                <article
                  key={product.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{
                    transformOrigin: "bottom center",
                    backgroundColor: bgColor,
                  }}
                  className="group flex w-full flex-col items-stretch justify-between gap-4 overflow-hidden rounded-[24px] border border-[rgba(17,17,17,0.06)] p-[16px] shadow-[0_12px_36px_-12px_rgba(0,0,0,0.08)] will-change-[transform,opacity] sm:p-[20px] lg:flex-row"
                >
                  {/* Left content column */}
                  <div className="flex flex-1 flex-col justify-between gap-8 p-[12px] sm:p-[20px]">
                    <p className="text-[40px] font-bold leading-none text-[#111111] md:text-[48px]">
                      {cardNumber}
                    </p>

                    <div className="flex flex-col items-start gap-[32px] md:gap-[40px]">
                      <div className="flex flex-col gap-[12px]">
                        <Link href={`/products/${product.slug}`}>
                          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] transition-opacity group-hover:opacity-80 md:text-[32px]">
                            {product.productName}
                          </h2>
                        </Link>
                        {description && (
                          <p className="text-[16px] font-normal leading-[26px] text-[#1c1d1f] md:text-[18px] md:leading-[30px]">
                            {description}
                          </p>
                        )}
                      </div>

                      {visibleTags.length > 0 && (
                        <div className="flex flex-wrap gap-[8px]">
                          {visibleTags.map((tag, tIdx) => (
                            <span
                              key={`${tag}-${tIdx}`}
                              className="inline-flex items-center justify-center rounded-full bg-white px-[15px] py-[6px] text-[12px] font-medium leading-[16px] tracking-[0.5px] text-[#111218]"
                            >
                              {tag}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span className="inline-flex items-center justify-center rounded-full bg-white px-[15px] py-[6px] text-[12px] font-medium leading-[16px] tracking-[0.5px] text-[#111218]">
                              +{extraCount}
                            </span>
                          )}
                        </div>
                      )}

                      <ActionPill href={`/products/${product.slug}`}>
                        Know More
                      </ActionPill>
                    </div>
                  </div>

                  {/* Right image column */}
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative block h-[300px] w-full overflow-hidden rounded-[16px] bg-white sm:h-[400px] lg:h-[560px] lg:flex-1"
                  >
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={product.productName || "Product"}
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center bg-[#f4f4f6] p-8 text-center">
                        <span className="text-[24px] font-bold text-[#111218]">
                          {product.productName}
                        </span>
                      </div>
                    )}
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

