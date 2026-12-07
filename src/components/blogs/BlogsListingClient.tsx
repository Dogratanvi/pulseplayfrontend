"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAllPublishedBlogs } from "@/apollo/actions";
import {
  buildCdnUrl,
  estimateReadTime,
  formatBlogDate,
  stripHtml,
} from "@/lib/media";

const FAQS = [
  {
    num: "01",
    question: "What services does PulsePlay Digital offer?",
    answer:
      "PulsePlay Digital offers a range of digital services, including AI solutions, SEO, creative and branding, UI/UX design, website and software development, digital marketing, content production and technology consulting.",
  },
  {
    num: "02",
    question: "How can AI help transform my business?",
    answer:
      "Agentic AI and workflow automation streamline repetitive operations, personalize customer journeys, and connect internal tools so your teams can focus on high-value strategy and creative growth.",
  },
  {
    num: "03",
    question: "Do you develop custom websites and software?",
    answer:
      "Yes. We build AI search-optimized websites, headless CMS platforms, e-commerce storefronts, mobile apps, and bespoke enterprise software tailored to your stack and growth goals.",
  },
  {
    num: "04",
    question: "What digital products does PulsePlay Digital offer?",
    answer:
      "Our product suite includes Thrico (gamified community infrastructure), AI Agents, Event Pulse (event management tech), University Software's, and our Knowledge Management Portal.",
  },
  {
    num: "05",
    question: "How do I get started with a project?",
    answer:
      "Use the contact form on our home page or book a 30-minute strategy call. We'll review your goals, audit your current digital and AI readiness, and propose a clear roadmap.",
  },
];

export function BlogsListingClient() {
  const { data, loading } = useAllPublishedBlogs();
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);

  const blogs = useMemo(
    () => (data?.getAllPublishedBlog ?? []).filter((b) => b.slug),
    [data]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    blogs.forEach((b) => {
      b.category?.forEach((c) => {
        const label = c.label?.trim();
        if (label) set.add(label);
      });
    });
    return ["All", ...Array.from(set)];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === "All") return blogs;
    return blogs.filter((b) =>
      b.category?.some((c) => c.label?.trim() === selectedCategory)
    );
  }, [blogs, selectedCategory]);

  const displayedBlogs = filteredBlogs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredBlogs.length;

  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="mx-auto flex max-w-[1520px] flex-col items-center px-6 pb-10 pt-14 text-center md:pt-20">
        <h1 className="text-[#111111]">
          <span className="block text-[38px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px] xl:text-[56px]">
            Beyond the Trends,
          </span>
          <span className="font-serif-italic mt-1 block text-[40px] font-normal leading-[1.1] md:text-[50px] xl:text-[58px]">
            Into What&apos;s Next.
          </span>
        </h1>
        <p className="mt-5 max-w-[660px] text-[15px] font-normal leading-[1.6] text-[#6f6f6f] md:text-[16px]">
          Ideas, insights, and perspectives on strategy, creativity, technology,
          and AI — exploring what&apos;s changing, what matters, and what comes
          next.
        </p>

        {categories.length > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(8);
                }}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-medium transition ${
                  selectedCategory === cat
                    ? "bg-[#111111] text-white"
                    : "border border-black/10 bg-white text-[#4a4a4a] hover:bg-black/[0.04]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Blog Grid */}
      <section className="relative mx-auto max-w-[1520px] px-6 pb-20 pt-4">
        {/* Soft ambient radial glow behind grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-[420px] max-w-[1100px] rounded-full bg-gradient-to-r from-[#ece7ff]/40 via-[#dff2ea]/35 to-[#fde8df]/40 blur-3xl"
        />

        {loading && blogs.length === 0 ? (
          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-[18px] border border-black/[0.06] bg-white p-3.5"
              >
                <div className="aspect-[16/10] w-full rounded-[12px] bg-black/[0.05]" />
                <div className="mt-3.5 h-3 w-28 rounded bg-black/[0.05]" />
                <div className="mt-2 h-4 w-full rounded bg-black/[0.07]" />
                <div className="mt-2 h-3 w-4/5 rounded bg-black/[0.04]" />
              </div>
            ))}
          </div>
        ) : displayedBlogs.length === 0 ? (
          <div className="relative flex flex-col items-center justify-center rounded-[20px] border border-black/[0.06] bg-white py-16 text-center">
            <p className="text-[16px] font-medium text-[#111111]">
              No blog posts published yet
            </p>
            <p className="mt-1 text-[14px] text-[#6f6f6f]">
              Publish a post in the admin dashboard to see it here.
            </p>
          </div>
        ) : (
          <>
            <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {displayedBlogs.map((post) => {
                const imgSrc = buildCdnUrl(post.blogAvatar);
                const categoryLabel =
                  post.category?.[0]?.label?.trim() || "Insights";
                const dateLabel = formatBlogDate(post.createdAt);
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
                    className="group flex flex-col rounded-[18px] border border-black/[0.06] bg-white p-3.5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#f4f4f4]">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={post.blogTitle || "Blog cover"}
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-[13px] font-medium text-[#888888]">
                          PulsePlay Insights
                        </div>
                      )}
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-medium text-[#111111] shadow-xs">
                        {categoryLabel}
                      </span>
                    </div>

                    <div className="mt-3.5 flex flex-1 flex-col px-1 pb-1">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#888888]">
                        {dateLabel && <span>{dateLabel}</span>}
                        {dateLabel && (
                          <span className="text-[#e27a53]">•</span>
                        )}
                        <span>{readTime}</span>
                      </div>

                      <h2 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-[1.35] text-[#111111] transition-colors group-hover:text-black/75">
                        {post.blogTitle}
                      </h2>

                      {excerpt && (
                        <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.55] text-[#6f6f6f]">
                          {excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>

            {hasMore && (
              <div className="relative mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 8)}
                  className="cursor-pointer rounded-full bg-[#111111] px-7 py-3 text-[13px] font-medium text-white shadow-sm transition hover:bg-black/85"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* FAQ Section */}
      <section className="w-full border-t border-black/[0.06] bg-white py-[80px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center gap-[40px] px-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-[#111111]">
              <span className="block text-[32px] font-bold leading-[1.15] md:text-[40px]">
                Everything You Need to Know,
              </span>
              <span className="font-serif-italic block text-[34px] font-normal leading-[1.15] md:text-[42px]">
                All in One Place.
              </span>
            </h2>
            <p className="max-w-[560px] text-[15px] leading-[1.6] text-[#6f6f6f]">
              Everything you need to know about our services, products, AI
              capabilities, and how we turn ambitious ideas into meaningful
              outcomes.
            </p>
          </div>

          <div className="flex w-full flex-col">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.num}
                  className={`rounded-[14px] transition-colors ${
                    isOpen
                      ? "bg-[#f6f6f6] px-6 py-5"
                      : "border-b border-black/[0.08] px-4 py-5"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-6">
                      <span className="font-serif-italic text-[14px] text-[#b0b0b0]">
                        {faq.num}
                      </span>
                      <span className="text-[15px] font-medium text-[#111111] md:text-[16px]">
                        {faq.question}
                      </span>
                    </div>
                    <span
                      className={`flex size-[28px] shrink-0 items-center justify-center rounded-full text-[16px] ${
                        isOpen
                          ? "bg-[#111111] text-white"
                          : "bg-[#f0f0f0] text-[#111111]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pl-10 text-[14px] leading-[22px] text-[#6f6f6f]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

