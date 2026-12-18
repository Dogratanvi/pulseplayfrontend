"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  useAllBlogCategory,
  useAllPublishedBlogs,
} from "@/apollo/actions";
import type { BlogPost } from "@/apollo/queries";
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

function getCleanExcerpt(post: BlogPost): string {
  const raw =
    post.blogSubTitle?.trim() ||
    stripHtml(post.blogDescription) ||
    stripHtml(post.blogDescriptionHtml) ||
    "";
  return raw.replace(/^write\s+something[.\s…:-]*/i, "").trim();
}

function getPrimaryCategory(post: BlogPost): string {
  return post.category?.[0]?.label?.trim() || "Insights";
}

function getPrimaryAuthor(post: BlogPost): {
  name: string;
  avatar: string;
  role: string;
} {
  const member =
    post.author?.find((a) => a?.member?.memberName?.trim())?.member ||
    post.user?.member;
  return {
    name: member?.memberName?.trim() || "PulsePlay Team",
    avatar: buildCdnUrl(member?.memberAvatar || member?.memberCover),
    role: member?.memberDesignation?.trim() || "",
  };
}

export function BlogsListingClient() {
  const { data, loading } = useAllPublishedBlogs();
  const { data: categoryData } = useAllBlogCategory();
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const topicsScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateTopicsScrollState = useCallback(() => {
    const el = topicsScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const scrollTopics = (direction: "left" | "right") => {
    const el = topicsScrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "left" ? -260 : 260,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!sortOpen) return;
    const onDown = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [sortOpen]);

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

  useEffect(() => {
    updateTopicsScrollState();
    const el = topicsScrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateTopicsScrollState, { passive: true });
    window.addEventListener("resize", updateTopicsScrollState);
    return () => {
      el.removeEventListener("scroll", updateTopicsScrollState);
      window.removeEventListener("resize", updateTopicsScrollState);
    };
  }, [categories, updateTopicsScrollState]);

  const filteredBlogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const selectedKey = selectedCategory.trim().toLowerCase();
    const list = blogs.filter((b) => {
      const matchesCategory =
        selectedCategory === "All" ||
        Boolean(
          b.category?.some(
            (c) => c.label?.trim().toLowerCase() === selectedKey
          )
        );
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        b.blogTitle,
        b.blogSubTitle,
        ...(b.category?.map((c) => c.label) ?? []),
        stripHtml(b.blogDescription || b.blogDescriptionHtml).slice(0, 300),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    return sortOrder === "oldest" ? [...list].reverse() : list;
  }, [blogs, selectedCategory, search, sortOrder]);

  const hasActiveFilters =
    selectedCategory !== "All" || search.trim() !== "" || sortOrder !== "newest";

  const showEditorialSpotlight = !hasActiveFilters && filteredBlogs.length >= 4;

  // Featured lead story + 3 diverse/popular Editor's Picks
  const { featuredPost, editorPicks, gridBlogs } = useMemo(() => {
    if (!showEditorialSpotlight) {
      return {
        featuredPost: null as BlogPost | null,
        editorPicks: [] as BlogPost[],
        gridBlogs: filteredBlogs,
      };
    }

    const lead = filteredBlogs[0];
    const pool = filteredBlogs.slice(1);

    // Pick 3 side stories: prefer distinct categories & higher views so the hero feels rich
    const picks: BlogPost[] = [];
    const usedIds = new Set<string>([lead.id]);
    const usedCats = new Set<string>([getPrimaryCategory(lead).toLowerCase()]);

    const byPopularity = [...pool].sort(
      (a, b) => (b.views ?? 0) - (a.views ?? 0)
    );

    for (const post of byPopularity) {
      if (picks.length >= 3) break;
      const catKey = getPrimaryCategory(post).toLowerCase();
      if (!usedCats.has(catKey)) {
        picks.push(post);
        usedIds.add(post.id);
        usedCats.add(catKey);
      }
    }

    for (const post of pool) {
      if (picks.length >= 3) break;
      if (!usedIds.has(post.id)) {
        picks.push(post);
        usedIds.add(post.id);
      }
    }

    const remaining = filteredBlogs.filter((p) => !usedIds.has(p.id));
    return {
      featuredPost: lead,
      editorPicks: picks,
      gridBlogs: remaining,
    };
  }, [filteredBlogs, showEditorialSpotlight]);

  // Related / Recommended Reads across diverse topics (shown below main grid)
  const relatedBlogs = useMemo(() => {
    if (blogs.length < 4) return [];
    const displayedIds = new Set<string>([
      ...(featuredPost ? [featuredPost.id] : []),
      ...editorPicks.map((p) => p.id),
      ...gridBlogs.slice(0, visibleCount).map((p) => p.id),
    ]);

    const picks: BlogPost[] = [];
    const seenIds = new Set<string>();
    const seenCats = new Set<string>();

    // First pass: pick articles not currently shown above, from diverse categories
    for (const post of blogs) {
      if (picks.length >= 4) break;
      if (displayedIds.has(post.id) || seenIds.has(post.id)) continue;
      const catKey = getPrimaryCategory(post).toLowerCase();
      if (seenCats.has(catKey)) continue;
      picks.push(post);
      seenIds.add(post.id);
      seenCats.add(catKey);
    }

    // Second pass: fill up to 4 with any remaining unseen articles
    for (const post of blogs) {
      if (picks.length >= 4) break;
      if (displayedIds.has(post.id) || seenIds.has(post.id)) continue;
      picks.push(post);
      seenIds.add(post.id);
    }

    // Final fallback if user has loaded almost everything: pick top distinct-category posts
    if (picks.length < 4) {
      for (const post of blogs) {
        if (picks.length >= 4) break;
        if (seenIds.has(post.id)) continue;
        const catKey = getPrimaryCategory(post).toLowerCase();
        if (seenCats.has(catKey)) continue;
        picks.push(post);
        seenIds.add(post.id);
        seenCats.add(catKey);
      }
    }

    return picks;
  }, [blogs, featuredPost, editorPicks, gridBlogs, visibleCount]);

  const clearFilters = () => {
    setSelectedCategory("All");
    setSearch("");
    setSortOrder("newest");
    setVisibleCount(8);
  };

  const displayedBlogs = gridBlogs.slice(0, visibleCount);
  const hasMore = visibleCount < gridBlogs.length;

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <AmbientPastelBg />

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center gap-[18px] px-6 pb-8 pt-10 text-center md:px-10 md:pt-14">
        <span className="rounded-full border border-black/10 bg-white/90 px-4 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-[#555555] uppercase shadow-2xs backdrop-blur-sm">
          Journal &amp; Insights
        </span>
        <h1 className="text-[#111111]">
          <span className="block text-[40px] font-bold leading-[1.15] tracking-[-0.01em] md:text-[54px] xl:text-[64px] xl:leading-[1.12]">
            Beyond the Trends,
          </span>
          <span className="font-serif-italic mt-1 block text-[44px] font-normal leading-[1.15] md:text-[58px] xl:text-[64px] xl:leading-[1.15]">
            Into What&apos;s Next.
          </span>
        </h1>
        <p className="max-w-[780px] text-[15.5px] font-normal leading-[27px] text-[#6f6f6f] md:text-[17px] md:leading-[29px]">
          Ideas, insights, and perspectives on strategy, creativity, technology,
          and AI — exploring what&apos;s changing, what matters, and what comes
          next.
        </p>
      </section>

      {/* Search & Filter Bar + Editorial Content */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-2 md:px-10">
        <div className="sticky top-[78px] z-30 mb-9 rounded-[22px] border border-black/[0.07] bg-white/95 p-2.5 shadow-[0_10px_34px_rgba(0,0,0,0.07)] backdrop-blur-md md:top-[96px] xl:top-[104px]">
          {/* Top row: search + sort + view toggle */}
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
            <label className="group relative flex h-11 flex-1 items-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="pointer-events-none absolute left-4 text-[#9a9a9a] transition-colors group-focus-within:text-[#111111]"
              >
                <circle
                  cx="7"
                  cy="7"
                  r="4.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M10.5 10.5L14 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(8);
                }}
                placeholder="Search articles by topic, title, or keyword…"
                aria-label="Search articles"
                className="h-full w-full rounded-[14px] border border-transparent bg-[#f5f4f1] pl-11 pr-10 text-[14px] text-[#111111] placeholder:text-[#9a9a9a] outline-none transition focus:border-black/15 focus:bg-white"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearch("");
                    setVisibleCount(8);
                  }}
                  className="absolute right-3 flex size-6 cursor-pointer items-center justify-center rounded-full text-[#6f6f6f] transition hover:bg-black/[0.06] hover:text-[#111111]"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path
                      d="M1.5 1.5l7 7M8.5 1.5l-7 7"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              )}
            </label>

            <div className="flex items-center gap-2">
              {/* Sort dropdown */}
              <div ref={sortRef} className="relative flex-1 md:flex-none">
                <button
                  type="button"
                  onClick={() => setSortOpen((prev) => !prev)}
                  aria-expanded={sortOpen}
                  aria-haspopup="listbox"
                  className={`flex h-11 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[14px] border px-4 text-[13.5px] font-medium transition md:w-auto md:min-w-[165px] ${sortOrder !== "newest"
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-black/[0.08] bg-white text-[#111218] hover:border-black/25"
                    }`}
                >
                  <span className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span>
                      {sortOrder === "newest" ? "Newest first" : "Oldest first"}
                    </span>
                  </span>
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    className={`transition-transform ${sortOpen ? "rotate-180" : ""}`}
                  >
                    <path
                      d="M2 3.5l3 3 3-3"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {sortOpen && (
                  <div
                    role="listbox"
                    className="absolute right-0 z-40 mt-2 w-full min-w-[190px] rounded-[16px] border border-black/[0.08] bg-white p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] md:w-auto"
                  >
                    <p className="px-3 pb-1 pt-2 text-[10.5px] font-semibold tracking-[0.08em] text-[#9a9a9a] uppercase">
                      Sort Articles
                    </p>
                    {(
                      [
                        { value: "newest", label: "Newest first" },
                        { value: "oldest", label: "Oldest first" },
                      ] as const
                    ).map((opt) => {
                      const active = sortOrder === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setSortOrder(opt.value);
                            setSortOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left text-[13px] transition-colors ${active
                            ? "bg-[#f5f4f1] font-semibold text-[#111111]"
                            : "text-[#4a4a4a] hover:bg-[#f5f4f1]"
                            }`}
                        >
                          {opt.label}
                          {active && (
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                            >
                              <path
                                d="M2.5 6.2l2.3 2.3 4.7-5"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* View toggle */}
              <div className="flex h-11 shrink-0 items-center rounded-[14px] bg-[#f5f4f1] p-1">
                {(["grid", "list"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-label={`${mode === "grid" ? "Grid" : "List"} view`}
                    aria-pressed={viewMode === mode}
                    onClick={() => setViewMode(mode)}
                    className={`flex h-full w-10 cursor-pointer items-center justify-center rounded-[10px] transition ${viewMode === mode
                      ? "bg-white text-[#111111] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                      : "text-[#8a8a8a] hover:text-[#111111]"
                      }`}
                  >
                    {mode === "grid" ? (
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <rect
                          x="2.5"
                          y="2.5"
                          width="4.5"
                          height="4.5"
                          rx="1"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <rect
                          x="9"
                          y="2.5"
                          width="4.5"
                          height="4.5"
                          rx="1"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <rect
                          x="2.5"
                          y="9"
                          width="4.5"
                          height="4.5"
                          rx="1"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <rect
                          x="9"
                          y="9"
                          width="4.5"
                          height="4.5"
                          rx="1"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M2.5 4h11M2.5 8h11M2.5 12h11"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category pills with left/right scroll arrows */}
          {categories.length > 1 && (
            <div className="mt-2.5 flex items-center gap-2.5 border-t border-black/[0.06] px-1.5 pt-3">
              <span className="hidden shrink-0 text-[11px] font-semibold tracking-[0.08em] text-[#9a9a9a] uppercase sm:block">
                Topics
              </span>

              <div className="relative flex min-w-0 flex-1 items-center gap-1.5">
                {canScrollLeft && (
                  <button
                    type="button"
                    aria-label="Scroll topics left"
                    onClick={() => scrollTopics("left")}
                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-xs transition hover:border-black/25 hover:bg-[#f5f4f1]"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M8.75 3.5L5.25 7l3.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                )}

                <div
                  ref={topicsScrollRef}
                  className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat);
                          setVisibleCount(8);
                        }}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-[12.5px] font-medium transition ${active
                          ? "bg-[#111111] text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
                          : "border border-black/[0.08] bg-white text-[#555555] hover:border-black/25 hover:text-[#111111]"
                          }`}
                      >
                        {cat === "All" ? "All Topics" : cat}
                      </button>
                    );
                  })}
                </div>

                {canScrollRight && (
                  <button
                    type="button"
                    aria-label="Scroll topics right"
                    onClick={() => scrollTopics("right")}
                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-xs transition hover:border-black/25 hover:bg-[#f5f4f1]"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M5.25 3.5L8.75 7l-3.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Loading skeleton */}
        {loading && blogs.length === 0 ? (
          <div className="space-y-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="animate-pulse rounded-[24px] border border-black/[0.07] bg-white p-4 lg:col-span-7">
                <div className="h-[320px] w-full rounded-[18px] bg-[#eae4d8]" />
                <div className="mt-5 space-y-3 px-2">
                  <div className="h-4 w-36 rounded bg-black/[0.06]" />
                  <div className="h-7 w-4/5 rounded bg-black/[0.08]" />
                  <div className="h-4 w-full rounded bg-black/[0.05]" />
                </div>
              </div>
              <div className="flex flex-col gap-4 lg:col-span-5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex flex-1 animate-pulse items-center gap-4 rounded-[20px] border border-black/[0.07] bg-white p-3.5"
                  >
                    <div className="h-[96px] w-[124px] shrink-0 rounded-[14px] bg-[#eae4d8]" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3.5 w-20 rounded bg-black/[0.06]" />
                      <div className="h-4 w-full rounded bg-black/[0.08]" />
                      <div className="h-3.5 w-2/3 rounded bg-black/[0.05]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="relative flex flex-col items-center justify-center rounded-[22px] border border-black/[0.08] bg-white/90 py-16 text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
            <p className="text-[16px] font-semibold text-[#111111]">
              {hasActiveFilters
                ? "No matching articles found"
                : "No blog posts published yet"}
            </p>
            <p className="mt-1.5 text-[14px] text-[#6f6f6f]">
              {hasActiveFilters
                ? "Try a different keyword or select another topic."
                : "Publish a post in the admin dashboard to see it here."}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 cursor-pointer rounded-full bg-[#111111] px-5 py-2 text-[13px] font-medium text-white transition hover:bg-black/85"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Editorial Featured Spotlight + Editor's Picks */}
            {showEditorialSpotlight && featuredPost && (
              <div className="mb-14">
                <div className="mb-5 flex items-end justify-between px-1">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.1em] text-[#e27a53] uppercase">
                      Featured Spotlight
                    </span>
                    <h2 className="mt-1 text-[24px] font-bold tracking-[-0.015em] text-[#111111] md:text-[28px]">
                      Featured Story &amp; Editor&apos;s Picks
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Left: Large Featured Card */}
                  {(() => {
                    const imgSrc = buildCdnUrl(featuredPost.blogAvatar);
                    const categoryLabel = getPrimaryCategory(featuredPost);
                    const dateLabel = formatBlogDate(
                      featuredPost.createdAt,
                      featuredPost.id
                    );
                    const readTime = estimateReadTime(
                      featuredPost.blogDescriptionHtml ||
                      featuredPost.blogDescription
                    );
                    const excerpt = getCleanExcerpt(featuredPost);
                    const author = getPrimaryAuthor(featuredPost);

                    return (
                      <Link
                        href={`/blogs/${featuredPost.slug}`}
                        className="group flex flex-col overflow-hidden rounded-[24px] border border-black/[0.08] bg-white p-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_22px_50px_rgba(0,0,0,0.09)] lg:col-span-7"
                      >
                        <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-[18px] bg-[#eae4d8]">
                          {imgSrc ? (
                            <img
                              src={imgSrc}
                              alt={featuredPost.blogTitle || "Featured blog"}
                              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex size-full items-center justify-center text-[14px] font-medium text-[#858792]">
                              PulsePlay Insights
                            </div>
                          )}
                          <div className="absolute left-4 top-4 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white uppercase shadow-sm">
                              <span className="size-1.5 rounded-full bg-[#e27a53]" />
                              Featured
                            </span>
                            <span className="rounded-full bg-white/90 px-3.5 py-1 text-[11.5px] font-semibold text-[#111218] shadow-xs backdrop-blur-sm">
                              {categoryLabel}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-4 px-2.5 pb-2 pt-5">
                          <div>
                            <div className="flex items-center gap-2 text-[13px] text-[#858792]">
                              {dateLabel && <span>{dateLabel}</span>}
                              {dateLabel && (
                                <span className="size-[5px] rounded-full bg-[#e27a53]" />
                              )}
                              <span>{readTime}</span>
                            </div>

                            <h3 className="mt-2.5 line-clamp-2 text-[22px] font-bold leading-[1.28] tracking-[-0.015em] text-[#111218] transition-colors group-hover:text-black/75 md:text-[26px]">
                              {featuredPost.blogTitle}
                            </h3>

                            {excerpt && (
                              <p className="mt-2.5 line-clamp-3 text-[15px] leading-[24px] text-[#666666]">
                                {excerpt}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between border-t border-black/[0.06] pt-4">
                            <div className="flex items-center gap-2.5">
                              {author.avatar ? (
                                <img
                                  src={author.avatar}
                                  alt={author.name}
                                  className="size-8 rounded-full border border-black/10 object-cover"
                                />
                              ) : (
                                <div className="flex size-8 items-center justify-center rounded-full bg-[#f5f4f1] text-[11px] font-bold text-[#111111]">
                                  {author.name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <div className="leading-tight">
                                <p className="text-[13px] font-semibold text-[#111111]">
                                  {author.name}
                                </p>
                                {author.role && (
                                  <p className="text-[11.5px] text-[#858792]">
                                    {author.role}
                                  </p>
                                )}
                              </div>
                            </div>

                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f4f1] px-4 py-2 text-[12.5px] font-semibold text-[#111111] transition group-hover:bg-[#111111] group-hover:text-white">
                              Read story
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                fill="none"
                              >
                                <path
                                  d="M2.5 6h7M6.5 3l3 3-3 3"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })()}

                  {/* Right: 3 Stacked Editor's Picks */}
                  <div className="flex flex-col gap-4 lg:col-span-5">
                    {editorPicks.map((post) => {
                      const imgSrc = buildCdnUrl(post.blogAvatar);
                      const categoryLabel = getPrimaryCategory(post);
                      const dateLabel = formatBlogDate(post.createdAt, post.id);
                      const readTime = estimateReadTime(
                        post.blogDescriptionHtml || post.blogDescription
                      );
                      const excerpt = getCleanExcerpt(post);

                      return (
                        <Link
                          key={post.id}
                          href={`/blogs/${post.slug}`}
                          className="group flex flex-1 flex-col gap-4 rounded-[20px] border border-black/[0.07] bg-white p-3.5 shadow-[0_4px_18px_rgba(0,0,0,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/15 hover:shadow-[0_14px_32px_rgba(0,0,0,0.07)] sm:flex-row sm:items-center"
                        >
                          <div className="relative h-[150px] w-full shrink-0 overflow-hidden rounded-[14px] bg-[#eae4d8] sm:h-[116px] sm:w-[156px]">
                            {imgSrc ? (
                              <img
                                src={imgSrc}
                                alt={post.blogTitle || "Blog cover"}
                                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex size-full items-center justify-center text-[11px] font-medium text-[#858792]">
                                PulsePlay
                              </div>
                            )}
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col gap-1.5 pr-1">
                            <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#858792]">
                              <span className="rounded-full bg-[#f5f4f1] px-2.5 py-0.5 font-semibold text-[#111218]">
                                {categoryLabel}
                              </span>
                              <span>{readTime}</span>
                            </div>

                            <h3 className="line-clamp-2 text-[16px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                              {post.blogTitle}
                            </h3>

                            {excerpt && (
                              <p className="line-clamp-1 text-[13px] leading-[19px] text-[#777777]">
                                {excerpt}
                              </p>
                            )}

                            <div className="mt-1 flex items-center justify-between text-[12px] text-[#858792]">
                              <span>{dateLabel}</span>
                              <span className="inline-flex items-center gap-1 font-semibold text-[#111111] group-hover:underline">
                                Read
                                <svg
                                  width="11"
                                  height="11"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  className="transition-transform group-hover:translate-x-0.5"
                                >
                                  <path
                                    d="M2.5 6h7M6.5 3l3 3-3 3"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Section Header + Results Meta */}
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3 px-1">
              <div>
                <h2 className="text-[22px] font-bold tracking-[-0.015em] text-[#111111] md:text-[26px]">
                  {selectedCategory === "All"
                    ? search.trim()
                      ? "Search Results"
                      : "Latest Articles"
                    : selectedCategory}
                </h2>
                <p className="mt-0.5 text-[13px] text-[#6f6f6f]">
                  Showing{" "}
                  <span className="font-semibold text-[#111111]">
                    {filteredBlogs.length}
                  </span>{" "}
                  of {blogs.length} {blogs.length === 1 ? "article" : "articles"}
                  {search.trim() && (
                    <span>
                      {" "}
                      for &ldquo;
                      <span className="font-medium text-[#111111]">
                        {search.trim()}
                      </span>
                      &rdquo;
                    </span>
                  )}
                </p>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer rounded-full border border-black/10 bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#111111] transition hover:border-black/30 hover:bg-[#f5f4f1]"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Grid or List View */}
            {viewMode === "grid" ? (
              <div className="relative grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
                {displayedBlogs.map((post) => {
                  const imgSrc = buildCdnUrl(post.blogAvatar);
                  const categoryLabel = getPrimaryCategory(post);
                  const dateLabel = formatBlogDate(post.createdAt, post.id);
                  const readTime = estimateReadTime(
                    post.blogDescriptionHtml || post.blogDescription
                  );
                  const excerpt = getCleanExcerpt(post);
                  const author = getPrimaryAuthor(post);

                  return (
                    <Link
                      key={post.id}
                      href={`/blogs/${post.slug}`}
                      className="group flex flex-col gap-[16px] rounded-[20px] border border-black/[0.07] bg-white px-[10px] pb-[18px] pt-[10px] shadow-[0_4px_18px_rgba(0,0,0,0.025)] transition-all duration-200 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
                    >
                      <div className="relative h-[196px] w-full overflow-hidden rounded-[15px] bg-[#eae4d8]">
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
                        <span className="absolute left-[12px] top-[12px] rounded-full bg-white/90 px-[12px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.2px] text-[#111218] shadow-xs backdrop-blur-sm">
                          {categoryLabel}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col gap-[9px] px-[8px]">
                        <div className="flex items-center gap-[8px] text-[12.5px] leading-[18px] text-[#858792]">
                          {dateLabel && <span>{dateLabel}</span>}
                          {dateLabel && (
                            <span className="size-[4px] rounded-full bg-[#e27a53]" />
                          )}
                          <span>{readTime}</span>
                        </div>

                        <h3 className="line-clamp-2 text-[17px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                          {post.blogTitle}
                        </h3>

                        {excerpt && (
                          <p className="line-clamp-2 text-[13.5px] font-normal leading-[21px] text-[#6f6f6f]">
                            {excerpt}
                          </p>
                        )}

                        <div className="mt-auto flex items-center justify-between border-t border-black/[0.05] pt-3">
                          <div className="flex min-w-0 items-center gap-2">
                            {author.avatar ? (
                              <img
                                src={author.avatar}
                                alt={author.name}
                                className="size-6 shrink-0 rounded-full object-cover"
                              />
                            ) : (
                              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f5f4f1] text-[10px] font-bold text-[#111111]">
                                {author.name.slice(0, 1).toUpperCase()}
                              </span>
                            )}
                            <span className="truncate text-[12px] font-medium text-[#555555]">
                              {author.name}
                            </span>
                          </div>

                          <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#111218] underline-offset-4 group-hover:underline">
                            Read
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 12 12"
                              fill="none"
                              className="transition-transform duration-200 group-hover:translate-x-0.5"
                            >
                              <path
                                d="M2.5 6h7M6.5 3l3 3-3 3"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="relative flex flex-col gap-4">
                {displayedBlogs.map((post) => {
                  const imgSrc = buildCdnUrl(post.blogAvatar);
                  const categoryLabel = getPrimaryCategory(post);
                  const dateLabel = formatBlogDate(post.createdAt, post.id);
                  const readTime = estimateReadTime(
                    post.blogDescriptionHtml || post.blogDescription
                  );
                  const excerpt = getCleanExcerpt(post);

                  return (
                    <Link
                      key={post.id}
                      href={`/blogs/${post.slug}`}
                      className="group flex flex-col gap-5 rounded-[20px] border border-black/[0.07] bg-white p-4 shadow-[0_4px_18px_rgba(0,0,0,0.025)] transition-all duration-200 hover:border-black/15 hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] sm:flex-row sm:items-center"
                    >
                      <div className="relative h-[160px] w-full shrink-0 overflow-hidden rounded-[14px] bg-[#eae4d8] sm:h-[120px] sm:w-[210px]">
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={post.blogTitle || "Blog cover"}
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex size-full items-center justify-center text-[12px] font-medium text-[#858792]">
                            PulsePlay Insights
                          </div>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-[#858792]">
                          <span className="rounded-full bg-[#f5f4f1] px-3 py-0.5 font-semibold text-[#111218]">
                            {categoryLabel}
                          </span>
                          {dateLabel && <span>{dateLabel}</span>}
                          {dateLabel && (
                            <span className="size-[4px] rounded-full bg-[#e27a53]" />
                          )}
                          <span>{readTime}</span>
                        </div>

                        <h3 className="line-clamp-1 text-[18px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                          {post.blogTitle}
                        </h3>

                        {excerpt && (
                          <p className="line-clamp-2 max-w-[760px] text-[14px] leading-[22px] text-[#6f6f6f]">
                            {excerpt}
                          </p>
                        )}
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#111218] underline-offset-4 group-hover:underline sm:pr-2">
                        Read article
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 12 12"
                          fill="none"
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          <path
                            d="M2.5 6h7M6.5 3l3 3-3 3"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}

            {hasMore && (
              <div className="relative mt-[46px] flex justify-center">
                <ActionPill
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 8)}
                  className="px-[28px]"
                >
                  Load More Articles
                </ActionPill>
              </div>
            )}
          </>
        )}

        {/* Related & Recommended Blogs across Topics */}
        {!loading && relatedBlogs.length > 0 && (
          <div className="mt-20 rounded-[28px] border border-black/[0.06] bg-[#f8f6f2] p-6 md:p-10">
            <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.1em] text-[#e27a53] uppercase">
                  Keep Exploring
                </span>
                <h2 className="mt-1 text-[24px] font-bold tracking-[-0.015em] text-[#111111] md:text-[30px]">
                  Related &amp; Recommended Reads
                </h2>
                <p className="mt-1 text-[14.5px] text-[#6f6f6f]">
                  Handpicked perspectives across AI, Strategy, Creative, and
                  Technology.
                </p>
              </div>
              {selectedCategory !== "All" && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="shrink-0 cursor-pointer self-start rounded-full border border-black/15 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-white sm:self-auto"
                >
                  View all topics
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedBlogs.map((post) => {
                const imgSrc = buildCdnUrl(post.blogAvatar);
                const categoryLabel = getPrimaryCategory(post);
                const dateLabel = formatBlogDate(post.createdAt, post.id);
                const readTime = estimateReadTime(
                  post.blogDescriptionHtml || post.blogDescription
                );

                return (
                  <Link
                    key={post.id}
                    href={`/blogs/${post.slug}`}
                    className="group flex flex-col overflow-hidden rounded-[20px] border border-black/[0.06] bg-white p-2.5 transition-all duration-200 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_16px_36px_rgba(0,0,0,0.07)]"
                  >
                    <div className="relative h-[168px] w-full overflow-hidden rounded-[14px] bg-[#eae4d8]">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={post.blogTitle || "Related blog"}
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-[12px] font-medium text-[#858792]">
                          PulsePlay Insights
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#111218] backdrop-blur-sm">
                        {categoryLabel}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-2 px-2 pb-2 pt-3.5">
                      <div className="flex items-center gap-2 text-[12px] text-[#858792]">
                        {dateLabel && <span>{dateLabel}</span>}
                        {dateLabel && (
                          <span className="size-[4px] rounded-full bg-[#e27a53]" />
                        )}
                        <span>{readTime}</span>
                      </div>

                      <h3 className="line-clamp-2 text-[15.5px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                        {post.blogTitle}
                      </h3>

                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[12px] font-semibold text-[#111111] underline-offset-4 group-hover:underline">
                        Read article
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 12 12"
                          fill="none"
                          className="transition-transform group-hover:translate-x-0.5"
                        >
                          <path
                            d="M2.5 6h7M6.5 3l3 3-3 3"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* FAQ Section */}
      <FaqSection borderTop />
    </div>
  );
}
