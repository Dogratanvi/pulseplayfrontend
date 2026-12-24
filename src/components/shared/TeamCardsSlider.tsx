"use client";

import { useRef } from "react";
import { Team3DCard } from "@/components/team/TeamListingClient";

export interface TeamSliderMember {
  id: string;
  slug?: string | null;
  name: string;
  designation?: string | null;
  img?: string;
}

export function TeamCardsSlider({
  members,
}: {
  members: TeamSliderMember[];
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);

  if (members.length === 0) return null;

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6"
      >
        {members.map((member, index) => (
          <div
            key={member.id}
            className="w-[74%] shrink-0 snap-start sm:w-[44%] md:w-[30%] lg:w-[23%] xl:w-[18.6%]"
          >
            <Team3DCard
              slug={member.slug}
              name={member.name}
              designation={member.designation}
              img={member.img || ""}
              index={index}
            />
          </div>
        ))}
      </ul>

      {members.length > 2 && (
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous team members"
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
            aria-label="Next team members"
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
      )}
    </div>
  );
}
