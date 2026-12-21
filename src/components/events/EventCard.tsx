"use client";

import Link from "next/link";
import type { EventItemData } from "@/apollo/queries";
import { buildCdnUrl } from "@/lib/media";

export function formatEventDate(raw?: string | null): string {
  const value = raw?.trim();
  if (!value) return "";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function formatEventDateRange(event: {
  startDate?: string | null;
  endDate?: string | null;
  eventDate?: string | null;
  createdAt?: string | null;
}): string {
  const startRaw = (event.startDate || event.eventDate || "").trim();
  const endRaw = (event.endDate || "").trim();

  if (!startRaw && !endRaw) {
    return formatEventDate(event.createdAt);
  }
  if (!endRaw || startRaw === endRaw) {
    return formatEventDate(startRaw || endRaw);
  }
  if (!startRaw) {
    return formatEventDate(endRaw);
  }

  const startObj = new Date(startRaw);
  const endObj = new Date(endRaw);
  if (Number.isNaN(startObj.getTime()) || Number.isNaN(endObj.getTime())) {
    return `${startRaw} – ${endRaw}`;
  }

  const sameYear = startObj.getFullYear() === endObj.getFullYear();
  const sameMonth = sameYear && startObj.getMonth() === endObj.getMonth();

  if (sameMonth) {
    const month = startObj.toLocaleDateString("en-US", { month: "short" });
    const startDay = startObj.toLocaleDateString("en-US", { day: "2-digit" });
    const endDay = endObj.toLocaleDateString("en-US", { day: "2-digit" });
    return `${month} ${startDay} – ${endDay}, ${startObj.getFullYear()}`;
  }

  if (sameYear) {
    const startPart = startObj.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
    });
    const endPart = endObj.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
    });
    return `${startPart} – ${endPart}, ${startObj.getFullYear()}`;
  }

  return `${formatEventDate(startRaw)} – ${formatEventDate(endRaw)}`;
}

export function EventCard({ event }: { event: EventItemData }) {
  const coverSrc = buildCdnUrl(
    event.featuredImage || event.galleryImages?.[0]?.url
  );
  const dateLabel = formatEventDateRange(event);
  const category = event.category?.trim();
  const location = event.location?.trim();

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex flex-col overflow-hidden rounded-[16px] border border-black/[0.08] bg-white p-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-1 hover:border-black/[0.14] hover:shadow-[0_14px_32px_rgba(0,0,0,0.07)]"
    >
      {/* Cover image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#f4f4f6]">
        {coverSrc ? (
          <img
            src={coverSrc}
            alt={event.title}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-[#f3f0ff] p-4 text-center">
            <span className="text-[15px] font-bold text-[#111218]">
              {event.title}
            </span>
          </div>
        )}

        {category && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-black/55 px-2.5 py-1 text-[10.5px] font-medium leading-none text-white backdrop-blur-sm">
            {category}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3.5">
        {dateLabel && (
          <span className="text-[11.5px] font-normal text-[#858792]">
            {dateLabel}
          </span>
        )}

        <h3 className="mt-1.5 line-clamp-2 text-[16px] font-bold leading-[1.35] tracking-[-0.01em] text-[#111218]">
          {event.title}
        </h3>

        {location && (
          <div className="mt-auto pt-4">
            <div className="flex items-start gap-1.5 border-t border-black/[0.06] pt-2.5 text-[11.5px] leading-[17px] text-[#7a7c85]">
              <svg
                className="mt-[2px] size-3.5 shrink-0 text-[#858792]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="line-clamp-2">{location}</span>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

