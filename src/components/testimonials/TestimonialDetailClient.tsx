"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePublicTestimonials } from "@/apollo/actions";
import { getTestimonialSlug } from "@/components/testimonials/TestimonialsListingClient";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import { FaArrowLeft } from "@/components/shared/FaArrow";
import { buildCdnUrl, extractYouTubeId, stripHtml } from "@/lib/media";

function isHtmlString(value: string): boolean {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

export function TestimonialDetailClient({ slug }: { slug: string }) {
  const { data, loading } = usePublicTestimonials();
  const [playingVideo, setPlayingVideo] = useState(false);

  const allTestimonials = useMemo(
    () =>
      (data?.getTestimonialClientWeb ?? []).filter(
        (item) => item.status !== false
      ),
    [data]
  );

  const testimonial = useMemo(() => {
    const target = decodeURIComponent(slug).trim().toLowerCase();
    return (
      allTestimonials.find(
        (item) =>
          item.slug?.trim().toLowerCase() === target ||
          item.id?.trim().toLowerCase() === target
      ) ?? null
    );
  }, [allTestimonials, slug]);

  const related = useMemo(() => {
    if (!testimonial) return [];
    return allTestimonials
      .filter((item) => item.id !== testimonial.id && getTestimonialSlug(item))
      .slice(0, 3);
  }, [allTestimonials, testimonial]);

  if (loading && !testimonial) {
    return (
      <div className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden bg-white">
        <AmbientPastelBg />
        <span className="relative z-10 size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!testimonial) {
    return (
      <div className="relative flex min-h-[60vh] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-white px-6 text-center">
        <AmbientPastelBg />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <h1 className="text-[32px] font-bold text-[#111111]">
            Testimonial Not Found
          </h1>
          <p className="max-w-[440px] text-[15px] text-[#6f6f6f]">
            We couldn&apos;t find the client story you&apos;re looking for.
          </p>
          <ActionPill href="/testimonials">Back to Testimonials</ActionPill>
        </div>
      </div>
    );
  }

  const name = stripHtml(testimonial.testimonialName) || "Client";
  const role = stripHtml(testimonial.testimoniaDesignation);
  const company = stripHtml(testimonial.caseStudies?.label);
  const avatar = buildCdnUrl(testimonial.testimonialImage);
  const rawDescription = testimonial.testimonialDescription?.trim() || "";
  const descriptionIsHtml = isHtmlString(rawDescription);

  const rawVideoUrl = testimonial.youtubeUrl?.trim() || "";
  const ytId = rawVideoUrl ? extractYouTubeId(rawVideoUrl) : null;
  const directVideoSrc = rawVideoUrl && !ytId ? buildCdnUrl(rawVideoUrl) : "";
  const hasVideo = Boolean(ytId || directVideoSrc);
  const posterSrc =
    (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : "") ||
    avatar;
  const isYoutubePoster = Boolean(ytId);

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      <article className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-10 md:px-10 md:pt-14">
        <Link
          href="/testimonials"
          className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/90 px-4 py-1.5 text-[12.5px] font-medium text-[#494c52] backdrop-blur-sm transition hover:border-black/25 hover:text-[#111111]"
        >
          <FaArrowLeft className="size-3" />
          <span>All Testimonials</span>
        </Link>

        {/* Client Header */}
        <header className="mt-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="size-20 shrink-0 rounded-[18px] border border-black/[0.08] object-cover object-top shadow-[0_10px_24px_rgba(0,0,0,0.08)] sm:size-24"
            />
          ) : (
            <div className="flex size-20 shrink-0 items-center justify-center rounded-[18px] bg-[#f3f0ff] text-[28px] font-bold text-[#111218] sm:size-24">
              {name.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            {company && (
              <span className="mb-2 inline-flex items-center rounded-full border border-black/[0.08] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#333333] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                {company}
              </span>
            )}
            <h1 className="text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111] md:text-[40px]">
              {name}
            </h1>
            {role && (
              <p className="mt-1.5 text-[14.5px] leading-[22px] text-[#6f6f6f] md:text-[15.5px]">
                {role}
              </p>
            )}
          </div>
        </header>

        {/* Video Testimonial Player */}
        {hasVideo && (
          <div
            className={`mt-8 overflow-hidden rounded-[20px] border border-black/[0.07] bg-[#111218] shadow-[0_16px_40px_rgba(0,0,0,0.1)] ${
              /\/shorts\//i.test(rawVideoUrl)
                ? "mx-auto max-w-[340px]"
                : "mx-auto max-w-[760px]"
            }`}
          >
            <div
              className={`relative w-full ${
                /\/shorts\//i.test(rawVideoUrl)
                  ? "aspect-[9/16]"
                  : "aspect-[16/9]"
              }`}
            >
              {playingVideo ? (
                ytId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
                    title={`Video testimonial from ${name}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="size-full border-0"
                  />
                ) : (
                  <video
                    src={directVideoSrc}
                    controls
                    autoPlay
                    playsInline
                    className="size-full bg-black object-contain"
                  />
                )
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingVideo(true)}
                  aria-label={`Play video testimonial from ${name}`}
                  className="group relative flex size-full cursor-pointer items-center justify-center overflow-hidden"
                >
                  {posterSrc ? (
                    <img
                      src={posterSrc}
                      alt={name}
                      className={`absolute inset-0 size-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        isYoutubePoster
                          ? "object-cover object-center"
                          : "object-contain bg-[#111218]"
                      }`}
                    />
                  ) : (
                    <div className="absolute inset-0 size-full bg-[#1c1d1f]" />
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30"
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
          </div>
        )}

        {/* Full Written Testimonial Card */}
        {rawDescription && (
          <div className="mt-8 rounded-[22px] border border-black/[0.07] bg-white/95 p-7 shadow-[0_12px_36px_rgba(0,0,0,0.035)] backdrop-blur-sm md:p-10">
            <div
              aria-hidden="true"
              className="mb-3 font-serif text-[48px] leading-none text-[#e4e4e7] select-none"
            >
              &ldquo;
            </div>

            {descriptionIsHtml ? (
              <div
                className="prose prose-neutral max-w-none text-[16px] leading-[29px] text-[#2b2d33] prose-p:my-4 md:text-[17px] md:leading-[31px]"
                dangerouslySetInnerHTML={{ __html: rawDescription }}
              />
            ) : (
              <p className="whitespace-pre-line text-[16px] leading-[29px] text-[#2b2d33] md:text-[17px] md:leading-[31px]">
                {rawDescription}
              </p>
            )}
          </div>
        )}
      </article>

      {/* More Client Stories */}
      {related.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 pt-6 md:px-10">
          <h2 className="mb-8 text-center text-[30px] leading-[1.15] text-[#111111] md:text-[38px]">
            <span className="font-bold">More Client</span>{" "}
            <span className="font-serif-italic font-normal">Stories</span>
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {related.map((item, idx) => {
              const relSlug = getTestimonialSlug(item);
              const relName = stripHtml(item.testimonialName) || "Client";
              const relRole = stripHtml(item.testimoniaDesignation);
              const relCompany = stripHtml(item.caseStudies?.label) || relName;
              const relQuote = stripHtml(item.testimonialDescription);
              const relAvatar = buildCdnUrl(item.testimonialImage);

              return (
                <Link
                  key={item.id || `${relSlug}-${idx}`}
                  href={`/testimonials/${relSlug}`}
                  className="group flex flex-col justify-between rounded-[18px] border border-black/[0.08] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.07)]"
                >
                  <div>
                    <span className="inline-flex max-w-full truncate rounded-full border border-black/[0.08] bg-[#fafafa] px-3 py-1 text-[11px] font-semibold text-[#111218]">
                      {relCompany}
                    </span>
                    <p className="mt-4 line-clamp-4 text-[13.5px] leading-[22px] text-[#494c52]">
                      {relQuote}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-black/[0.06] pt-4">
                    {relAvatar ? (
                      <img
                        src={relAvatar}
                        alt={relName}
                        className="size-9 shrink-0 rounded-full object-cover object-top"
                      />
                    ) : (
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f3f0ff] text-[12px] font-bold text-[#111218]">
                        {relName.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-bold text-[#111218]">
                        {relName}
                      </p>
                      {relRole && (
                        <p className="truncate text-[11px] text-[#7a7c85]">
                          {relRole}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
