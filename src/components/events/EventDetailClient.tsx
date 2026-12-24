"use client";

import { useEffect, useMemo, useState } from "react";
import { useAllEventsWeb, useSingleEventBySlug } from "@/apollo/actions";
import type { EventVideoItem } from "@/apollo/queries";
import {
  EventCard,
  formatEventDateRange,
} from "@/components/events/EventCard";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { Team3DCard } from "@/components/team/TeamListingClient";
import { buildCdnUrl, extractYouTubeId } from "@/lib/media";

function isHtmlString(value: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

function EventVideoCard({
  video,
  fallbackPoster,
}: {
  video: EventVideoItem;
  fallbackPoster: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [posterIdx, setPosterIdx] = useState(0);

  const rawUrl = video.url?.trim() || "";
  const ytId = extractYouTubeId(rawUrl);
  const isShort = video.videoType === "short" || /\/shorts\//i.test(rawUrl);
  const resolvedVideoSrc = ytId ? "" : buildCdnUrl(rawUrl);

  const posterCandidates = useMemo(() => {
    const list: string[] = [];
    const customThumb = buildCdnUrl(video.thumbnail);
    if (customThumb) list.push(customThumb);
    if (fallbackPoster) list.push(fallbackPoster);
    if (ytId) {
      list.push(`https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`);
      list.push(`https://img.youtube.com/vi/${ytId}/sddefault.jpg`);
      list.push(`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`);
    }
    return Array.from(new Set(list));
  }, [video.thumbnail, ytId, fallbackPoster]);

  useEffect(() => {
    setPosterIdx(0);
  }, [video.thumbnail, ytId, fallbackPoster]);

  const posterSrc = posterCandidates[posterIdx] || "";
  const advancePoster = () => {
    setPosterIdx((prev) =>
      prev + 1 < posterCandidates.length ? prev + 1 : posterCandidates.length
    );
  };

  const aspectClass = isShort
    ? "mx-auto aspect-[9/16] max-w-[380px]"
    : "aspect-[16/9] w-full";

  return (
    <div className="flex flex-col">
      <div
        className={`relative overflow-hidden rounded-[16px] border border-black/[0.06] bg-[#111218] ${aspectClass}`}
      >
        {playing ? (
          ytId ? (
            <iframe
              src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
              title={video.title || "Event video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="size-full border-0"
            />
          ) : (
            <video
              src={resolvedVideoSrc}
              controls
              autoPlay
              playsInline
              className="size-full object-contain bg-black"
            />
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title || "event video"}`}
            className="group relative flex size-full cursor-pointer items-center justify-center overflow-hidden text-left"
          >
            {posterSrc ? (
              <img
                src={posterSrc}
                alt={video.title || "Event video preview"}
                onError={advancePoster}
                onLoad={(e) => {
                  // YouTube serves a 120x90 gray placeholder when maxresdefault/hqdefault is missing
                  if (
                    posterSrc.includes("img.youtube.com") &&
                    e.currentTarget.naturalWidth <= 120
                  ) {
                    advancePoster();
                  }
                }}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="absolute inset-0 size-full bg-[#1c1d1f]" />
            )}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/15 transition-colors duration-200 group-hover:bg-black/25"
            />

            <span className="relative z-10 flex size-16 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-110">
              <svg
                className="ml-1 size-6"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      {video.title?.trim() && (
        <p className="mt-2.5 text-[14px] font-medium text-[#494c52]">
          {video.title}
        </p>
      )}
    </div>
  );
}

export function EventDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useSingleEventBySlug(slug);
  const { data: allEventsData } = useAllEventsWeb();

  const event = data?.getSingleEvent ?? null;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryImages = useMemo(() => {
    const raw = (event?.galleryImages ?? []).filter((img) => img?.url?.trim());
    return raw.map((img) => ({
      src: buildCdnUrl(img.url),
      caption: img.caption?.trim() || "",
    }));
  }, [event]);

  const videos = useMemo(
    () => (event?.videos ?? []).filter((v) => v?.url?.trim()),
    [event]
  );

  const moreEvents = useMemo(() => {
    const list = allEventsData?.getAllEventsWeb ?? [];
    return list
      .filter((ev) => ev.status !== false && ev.slug && ev.slug !== slug)
      .slice(0, 3);
  }, [allEventsData, slug]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null || galleryImages.length === 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % galleryImages.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, galleryImages.length]);

  if (loading && !event) {
    return (
      <div className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden bg-white">
        <AmbientPastelBg />
        <span className="relative z-10 size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="relative flex min-h-[60vh] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-white px-6 text-center">
        <AmbientPastelBg />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h1 className="text-[32px] font-bold text-[#111111]">
            Event Not Found
          </h1>
          <p className="max-w-[440px] text-[15px] text-[#6f6f6f]">
            We couldn&apos;t find the event you&apos;re looking for.
          </p>
          <ActionPill href="/events">Back to Events</ActionPill>
        </div>
      </div>
    );
  }

  const coverSrc = buildCdnUrl(
    event.featuredImage || event.galleryImages?.[0]?.url
  );
  const dateLabel = formatEventDateRange(event);
  const location = event.location?.trim();
  const bodyContent =
    event.description?.trim() || event.shortDescription?.trim() || "";
  const bodyIsHtml = isHtmlString(bodyContent);
  const plainParagraphs = bodyIsHtml
    ? []
    : bodyContent
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean);

  const galleryGridClass =
    galleryImages.length === 1
      ? "grid-cols-1"
      : galleryImages.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* Main Event Article */}
      <article className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-10 md:px-10 md:pt-14">
        {/* Title & Meta */}
        <header>
          <h1 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111111] md:text-[38px] xl:text-[42px]">
            {event.title}
          </h1>

          {(dateLabel || location) && (
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#7a7c85]">
              {dateLabel && (
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="size-3.5 shrink-0 text-[#858792]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M16 2v4" />
                    <path d="M8 2v4" />
                    <path d="M3 10h18" />
                  </svg>
                  <span>{dateLabel}</span>
                </span>
              )}

              {location && (
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="size-3.5 shrink-0 text-[#858792]"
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
                  <span>{location}</span>
                </span>
              )}
            </div>
          )}
        </header>

        {/* Featured Media (Video player when available, otherwise cover image) */}
        {videos.length > 0 ? (
          <div className="mt-6">
            <EventVideoCard video={videos[0]} fallbackPoster={coverSrc} />
          </div>
        ) : (
          coverSrc && (
            <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-[16px] border border-black/[0.06] bg-[#f4f4f6]">
              <img
                src={coverSrc}
                alt={event.title}
                className="size-full object-cover"
              />
            </div>
          )
        )}

        {/* Description / Body Content */}
        {bodyContent && (
          <div className="mt-8">
            {bodyIsHtml ? (
              <div
                className="prose prose-neutral max-w-none text-[15.5px] leading-[28px] text-[#3a3c42] prose-headings:font-bold prose-headings:text-[#111111] prose-p:my-4 prose-a:text-[#111111] prose-a:underline"
                dangerouslySetInnerHTML={{ __html: bodyContent }}
              />
            ) : (
              <div className="space-y-4 text-[15.5px] leading-[28px] text-[#3a3c42]">
                {plainParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Additional Videos (only when more than 1 video exists) */}
        {videos.length > 1 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {videos.slice(1).map((video, idx) => (
              <EventVideoCard
                key={`${video.url}-${idx}`}
                video={video}
                fallbackPoster={coverSrc}
              />
            ))}
          </div>
        )}

        {/* Multiple Gallery Images Section (rendered automatically when uploaded in backend) */}
        {galleryImages.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2 className="text-[22px] font-bold tracking-[-0.015em] text-[#111111] md:text-[26px]">
                Event{" "}
                <span className="font-serif-italic font-normal">Gallery</span>
              </h2>
              <span className="text-[12.5px] font-medium text-[#858792]">
                {galleryImages.length}{" "}
                {galleryImages.length === 1 ? "Photo" : "Photos"}
              </span>
            </div>

            <div className={`grid gap-4 ${galleryGridClass}`}>
              {galleryImages.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[16px] border border-black/[0.06] bg-[#f4f4f6] text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
                >
                  <div
                    className={`w-full overflow-hidden ${
                      galleryImages.length === 1
                        ? "aspect-[16/9]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.caption || `${event.title} photo ${idx + 1}`}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  {img.caption && (
                    <div className="w-full bg-white px-3.5 py-2.5 text-[12.5px] leading-[18px] text-[#494c52]">
                      {img.caption}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Event Team Members Section */}
      {(() => {
        const eventTeam = (event.team ?? []).filter((m) =>
          m?.memberName?.trim()
        );
        if (eventTeam.length === 0) return null;
        return (
          <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-4 md:px-10">
            <h2 className="mb-8 text-center text-[30px] leading-[1.15] text-[#111111] md:text-[38px]">
              <span className="font-bold">Team</span>{" "}
              <span className="font-serif-italic font-normal">Behind This Event</span>
            </h2>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {eventTeam.map((member, idx) => (
                <Team3DCard
                  key={member.id || `event-team-${idx}`}
                  slug={member.slug}
                  name={member.memberName?.trim() || "Team Member"}
                  designation={member.memberDesignation}
                  img={buildCdnUrl(member.memberCover || member.memberAvatar)}
                  index={idx}
                />
              ))}
            </ul>
          </section>
        );
      })()}

      {/* More Events Section (matching Screenshot 3) */}
      {moreEvents.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-8 md:px-10">
          <h2 className="mb-8 text-center text-[30px] leading-[1.15] text-[#111111] md:text-[38px]">
            <span className="font-bold">More</span>{" "}
            <span className="font-serif-italic font-normal">Events</span>
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {moreEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        </section>
      )}

      {/* Gallery Lightbox Modal */}
      {lightboxIndex !== null && galleryImages[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Event photo viewer"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-[1040px] flex-col items-center"
          >
            {/* Top bar */}
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <span className="text-[13px] font-medium text-white/80">
                {lightboxIndex + 1} / {galleryImages.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Image + Prev/Next */}
            <div className="relative flex w-full items-center justify-center">
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + galleryImages.length) %
                        galleryImages.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-2 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80 md:left-4"
                >
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
              )}

              <img
                src={galleryImages[lightboxIndex].src}
                alt={
                  galleryImages[lightboxIndex].caption ||
                  `${event.title} photo ${lightboxIndex + 1}`
                }
                className="max-h-[76vh] w-auto max-w-full rounded-[12px] object-contain"
              />

              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % galleryImages.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-2 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80 md:right-4"
                >
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              )}
            </div>

            {galleryImages[lightboxIndex].caption && (
              <p className="mt-3 text-center text-[13.5px] text-white/85">
                {galleryImages[lightboxIndex].caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

