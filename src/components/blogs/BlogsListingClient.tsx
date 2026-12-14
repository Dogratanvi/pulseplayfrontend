"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  useAllBlogCategory,
  useAllPublishedBlogs,
} from "@/apollo/actions";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaqSection } from "@/components/shared/FaqSection";
import {
  orderBlogCategoriesOldestFirst,
  sortBlogsByDateDesc,
} from "@/lib/blogs";
import {
  buildCdnUrl,
  estimateReadTime,
  formatBlogDate,
  stripHtml,
} from "@/lib/media";

export function BlogsListingClient() {
  const { data, loading } = useAllPublishedBlogs();
  const { data: categoryData } = useAllBlogCategory();
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const blogs = useMemo(
    () =>
      sortBlogsByDateDesc(
        (data?.getAllPublishedBlog ?? []).filter((b) => b.slug)
      ),
    [data]
  );

  const categories = useMemo(
    () => [
      "All",
      ...orderBlogCategoriesOldestFirst(categoryData?.getAllBlogCategory, blogs),
    ],
    [categoryData, blogs]
  );

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === "All") return blogs;
    return blogs.filter((b) =>
      b.category?.some((c) => c.label?.trim() === selectedCategory)
    );
  }, [blogs, selectedCategory]);

  const displayedBlogs = filteredBlogs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredBlogs.length;

  return (
    <div className="relative w-full overflow-hidden bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-[1520px] flex-col items-center gap-[20px] px-6 pb-10 pt-10 text-center md:pt-14">
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            Beyond the Trends,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Into What&apos;s Next.
          </span>
        </h1>
        <p className="max-w-[900px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          Ideas, insights, and perspectives on strategy, creativity, technology,
          and AI — exploring what&apos;s changing, what matters, and what comes
          next.
        </p>

        {categories.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(8);
                }}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-medium tracking-[0.3px] transition ${
                  selectedCategory === cat
                    ? "bg-[#111111] text-white"
                    : "border border-[#e2dcd0] bg-white/85 text-[#4a4a4a] hover:bg-[#f4f1ea]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Blog Grid */}
      <section className="relative z-10 mx-auto max-w-[1520px] px-6 pb-20 pt-2">
        {loading && blogs.length === 0 ? (
          <div className="relative grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-[20px] border border-[#e2dcd0] bg-white px-[10px] pb-[20px] pt-[10px]"
              >
                <div className="h-[200px] w-full rounded-[15px] bg-[#eae4d8]" />
                <div className="mt-[18px] px-[8px]">
                  <div className="h-3.5 w-32 rounded bg-black/[0.06]" />
                  <div className="mt-3 h-5 w-full rounded bg-black/[0.08]" />
                  <div className="mt-2.5 h-3.5 w-4/5 rounded bg-black/[0.05]" />
                </div>
              </div>
            ))}
          </div>
        ) : displayedBlogs.length === 0 ? (
          <div className="relative flex flex-col items-center justify-center rounded-[20px] border border-[#e2dcd0] bg-white py-16 text-center">
            <p className="text-[16px] font-medium text-[#111111]">
              No blog posts published yet
            </p>
            <p className="mt-1 text-[14px] text-[#6f6f6f]">
              Publish a post in the admin dashboard to see it here.
            </p>
          </div>
        ) : (
          <>
            <div className="relative grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
              {displayedBlogs.map((post) => {
                const imgSrc = buildCdnUrl(post.blogAvatar);
                const categoryLabel =
                  post.category?.[0]?.label?.trim() || "Insights";
                const dateLabel = formatBlogDate(post.createdAt, post.id);
                const readTime = estimateReadTime(
                  post.blogDescriptionHtml || post.blogDescription
                );
                const excerpt =
                  post.blogSubTitle?.trim() ||
                  stripHtml(post.blogDescription) ||
                  stripHtml(post.blogDescriptionHtml);

                return (
                  <Link
                    key={post.id}
                    href={`/blogs/${post.slug}`}
                    className="group flex flex-col gap-[18px] rounded-[20px] border border-[#e2dcd0] bg-white px-[10px] pb-[20px] pt-[10px] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)]"
                  >
                    <div className="relative h-[200px] w-full overflow-hidden rounded-[15px] bg-[#eae4d8]">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={post.blogTitle || "Blog cover"}
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-[13px] font-medium text-[#858792]">
                          PulsePlay Insights
                        </div>
                      )}
                      <span className="absolute left-[14px] top-[14px] rounded-full bg-[#f4f1ea]/80 px-[15px] py-[6px] text-[12px] font-medium leading-[16px] tracking-[0.5px] text-[#111218] backdrop-blur-sm">
                        {categoryLabel}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-[10px] px-[8px]">
                      <div className="flex items-center gap-[8px] text-[14px] leading-[20.3px] tracking-[-0.07px] text-[#858792]">
                        {dateLabel && <span>{dateLabel}</span>}
                        {dateLabel && (
                          <span className="size-[6px] rounded-full bg-[#e27a53]" />
                        )}
                        <span>{readTime}</span>
                      </div>

                      <h2 className="line-clamp-2 text-[18px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                        {post.blogTitle}
                      </h2>

                      {excerpt && (
                        <p className="line-clamp-2 text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#858792]">
                          {excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>

            {hasMore && (
              <div className="relative mt-[50px] flex justify-center">
                <ActionPill
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 8)}
                  className="px-[28px]"
                >
                  Load More
                </ActionPill>
              </div>
            )}
          </>
        )}
      </section>

      {/* FAQ Section */}
      <FaqSection borderTop />
    </div>
  );
}

