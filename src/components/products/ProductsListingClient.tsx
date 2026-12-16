"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useAllActiveProducts } from "@/apollo/actions";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { stripHtml } from "@/lib/media";

const CARD_PASTEL_BG = [
  "#F3F0FF",
  "#EEF4FA",
  "#F0F6EC",
  "#FBF2E9",
  "#FCECEE",
  "#F2F6D8",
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

      {/* Hero + 3-column pastel cards grid matching screenshot */}
      <section className="relative z-10 mx-auto max-w-[1280px] px-6 pb-24 pt-12 md:pt-16">
        <div className="mx-auto mb-12 flex max-w-[780px] flex-col items-center gap-3 text-center">
          <h1 className="text-[#111111]">
            <span className="block text-[34px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px] xl:text-[48px]">
              Products That Think Ahead,
            </span>
            <span className="font-serif-italic mt-1 block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]">
              Built to Move the World Forward.
            </span>
          </h1>
          <p className="max-w-[660px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
            From intelligent AI agents to powerful business platforms, we build
            products that simplify complexity, empower people, and transform the
            way businesses and communities work.
          </p>
        </div>

        {loading && products.length === 0 ? (
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length],
                }}
                className="flex min-h-[260px] animate-pulse flex-col justify-between rounded-[18px] border border-black/[0.04] p-7"
              >
                <div>
                  <div className="h-6 w-40 rounded bg-black/[0.08]" />
                  <div className="mt-3 space-y-2">
                    <div className="h-4 w-full rounded bg-black/[0.06]" />
                    <div className="h-4 w-4/5 rounded bg-black/[0.06]" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <div className="h-6 w-20 rounded-full bg-white/80" />
                    <div className="h-6 w-16 rounded-full bg-white/80" />
                    <div className="h-6 w-20 rounded-full bg-white/80" />
                  </div>
                </div>
                <div className="mt-8 h-4 w-20 rounded bg-black/[0.08]" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[18px] border border-[#e2dcd0] bg-white py-20 text-center">
            <p className="text-[18px] font-bold text-[#111111]">
              No products published yet
            </p>
            <p className="mt-1.5 text-[14px] text-[#6f6f6f]">
              Publish a product in the admin dashboard to see it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, idx) => {
              const cardBg = allSameDefaultBg
                ? CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length]
                : product.cardBgColor?.trim() ||
                  CARD_PASTEL_BG[idx % CARD_PASTEL_BG.length];
              const description =
                product.heroSection?.paragraph?.trim() ||
                stripHtml(product.para) ||
                "";
              const rawTags = (product.tags ?? [])
                .map((t) => t?.trim())
                .filter((t): t is string => Boolean(t));
              const visibleTags = rawTags.slice(0, 4);
              const extraCount = rawTags.length - visibleTags.length;

              return (
                <article
                  key={product.id}
                  style={{ backgroundColor: cardBg }}
                  className="flex min-h-[260px] flex-col justify-between rounded-[18px] border border-black/[0.04] p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)]"
                >
                  <div>
                    <Link href={`/products/${product.slug}`}>
                      <h2 className="text-[20px] font-bold leading-[1.3] text-[#111218] transition-opacity hover:opacity-80">
                        {product.productName}
                      </h2>
                    </Link>

                    {description && (
                      <p className="mt-2.5 line-clamp-3 text-[14px] leading-[22px] text-[#494c52]">
                        {description}
                      </p>
                    )}

                    {visibleTags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {visibleTags.map((tag, tIdx) => (
                          <span
                            key={`${tag}-${tIdx}`}
                            className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#111218] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            {tag}
                          </span>
                        ))}
                        {extraCount > 0 && (
                          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#111218] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                            +{extraCount}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-8 pt-1">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111218] underline-offset-4 hover:underline"
                    >
                      Know More
                    </Link>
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

