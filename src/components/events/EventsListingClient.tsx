"use client";

import { useMemo, useState } from "react";
import { useAllEventsWeb } from "@/apollo/actions";
import { EventCard } from "@/components/events/EventCard";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { DEFAULT_FAQS, FaqSection } from "@/components/shared/FaqSection";

const PAGE_SIZE = 6;

export function EventsListingClient() {
  const { data, loading } = useAllEventsWeb();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const allEvents = useMemo(
    () =>
      (data?.getAllEventsWeb ?? []).filter(
        (ev) => ev.status !== false && Boolean(ev.slug)
      ),
    [data]
  );

  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const ev of allEvents) {
      const cat = ev.category?.trim();
      if (cat && !seen.has(cat.toLowerCase())) {
        seen.set(cat.toLowerCase(), cat);
      }
    }
    return ["All", ...Array.from(seen.values())];
  }, [allEvents]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allEvents.filter((ev) => {
      if (
        selectedCategory !== "All" &&
        ev.category?.trim().toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (!q) return true;
      return (
        ev.title?.toLowerCase().includes(q) ||
        ev.location?.toLowerCase().includes(q) ||
        ev.category?.toLowerCase().includes(q) ||
        ev.shortDescription?.toLowerCase().includes(q)
      );
    });
  }, [allEvents, selectedCategory, searchQuery]);

  const visibleEvents = filteredEvents.slice(0, visibleCount);
  const hasMore = visibleCount < filteredEvents.length;

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pb-10 pt-12 text-center md:px-10 md:pb-12 md:pt-16">
        <span className="mb-5 inline-flex items-center rounded-full border border-black/[0.06] bg-white/95 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-[#333333] uppercase shadow-[0_3px_14px_rgba(0,0,0,0.06)] backdrop-blur-sm">
          LIFE AT PULSEPLAY | EVENTS &amp; EXPERIENCES
        </span>

        <h1 className="text-[#111111]">
          <span className="block text-[36px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[50px] xl:text-[58px] xl:leading-[1.12]">
            People. Places. Experiences.

          </span>
          <span className="font-serif-italic mt-1 block text-[38px] font-normal leading-[1.15] md:text-[52px] xl:text-[58px] xl:leading-[1.15]">
            A Journey We Share.
          </span>
        </h1>

        <p className="mt-4 max-w-[920px] text-[16px] font-normal leading-[28px] text-[#6f6f6f] md:text-[18px] md:leading-[30px]">
          From team celebrations and personal milestones to industry events, conferences and shared experiences, here's a glimpse of the moments that make our journey special. A little work, a lot of learning, and memories we create together.
        </p>
      </section>

      {/* Filter bar + Events Grid */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 md:px-10">
        {/* Category pills + Search */}
        <div className="sticky top-[78px] z-30 mb-7 flex flex-col items-stretch justify-between gap-4 rounded-[20px] border border-black/[0.07] bg-white/95 px-4 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.06)] backdrop-blur-md sm:flex-row sm:items-center md:top-[96px] xl:top-[104px]">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active =
                cat.toLowerCase() === selectedCategory.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-medium transition-all ${active
                      ? "border-[#111111] bg-[#111111] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
                      : "border-black/[0.08] bg-white text-[#494c52] hover:border-black/25 hover:text-[#111111]"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-[240px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search"
              aria-label="Search events"
              className="h-[38px] w-full rounded-full border border-black/[0.08] bg-white px-4 text-[13px] text-[#111218] placeholder:text-[#858792] outline-none transition focus:border-black/25 focus:shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
            />
          </div>
        </div>

        {/* Grid */}
        {loading && allEvents.length === 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="flex animate-pulse flex-col rounded-[16px] border border-black/[0.08] bg-white p-3"
              >
                <div className="aspect-[16/10] w-full rounded-[12px] bg-[#f1f1f4]" />
                <div className="px-1.5 pb-1 pt-3.5">
                  <div className="h-3 w-20 rounded bg-black/[0.06]" />
                  <div className="mt-2 h-5 w-4/5 rounded bg-black/[0.08]" />
                  <div className="mt-1.5 h-5 w-3/5 rounded bg-black/[0.06]" />
                  <div className="mt-5 border-t border-black/[0.06] pt-2.5">
                    <div className="h-3 w-full rounded bg-black/[0.05]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : visibleEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[18px] border border-black/[0.08] bg-white py-16 text-center">
            <p className="text-[18px] font-bold text-[#111111]">
              No events found
            </p>
            <p className="mt-1.5 text-[14px] text-[#6f6f6f]">
              {searchQuery || selectedCategory !== "All"
                ? "Try adjusting your category filter or search query."
                : "Publish an event in the admin dashboard to see it here."}
            </p>
            {(searchQuery || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                  setVisibleCount(PAGE_SIZE);
                }}
                className="mt-5 cursor-pointer rounded-full bg-[#111111] px-5 py-2 text-[13px] font-semibold text-white transition hover:opacity-90"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="relative inline-flex h-[44px] cursor-pointer items-center justify-center overflow-hidden rounded-full px-7 text-[14px] font-semibold text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition hover:scale-[1.02]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]"
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    Load More
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* FAQ Section matching Screenshot 1 */}
      <FaqSection borderTop items={DEFAULT_FAQS} />
    </div>
  );
}

