"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ActionPill } from "./ActionPill";
import { SectionShadowDivider } from "./SectionShadowDivider";
import { FaArrowRight } from "@/components/shared/FaArrow";
import { AnimatedSplitText, InteractiveItalicText } from "./PremiumMotion";
import { Reveal } from "./Reveal";
import {
  useAllBlogCategory,
  useAllPublishedBlogs,
  usePublicTestimonials,
} from "@/apollo/actions";
import type { PublicTestimonial } from "@/apollo/queries";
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

interface VideoTestimonial {
  name: string;
  role: string;
  image: string;
  videoUrl: string;
  bgClass: string;
}

interface WrittenTestimonial {
  id: string;
  slug?: string;
  company: string;
  companyLogo?: string;
  badgeBg?: string;
  badgeText?: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

const TESTIMONIAL_IMAGE_BASE = (
  process.env.NEXT_PUBLIC_IMG ||
  "https://pulseplaydigital.sgp1.cdn.digitaloceanspaces.com/"
).replace(/\/+$/, "");

function resolveTestimonialAsset(path: string | null | undefined): string {
  if (!path) return "";
  if (/^(https?:|blob:|data:)/i.test(path)) return path;
  return `${TESTIMONIAL_IMAGE_BASE}/${path.replace(/^\/+/, "")}`;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    let videoId = "";

    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
    } else if (parsed.hostname.includes("youtube.com") || parsed.hostname.includes("youtube-nocookie.com")) {
      if (parsed.pathname.startsWith("/shorts/") || parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/")[2] || "";
      } else {
        videoId = parsed.searchParams.get("v") || "";
      }
    }

    if (!videoId) return null;
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1&rel=0`;
  } catch {
    return null;
  }
}

const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [
  {
    id: "audici",
    company: "audici",
    badgeBg: "bg-[#f5f5f5]",
    badgeText: "text-[#111111]",
    quote:
      "Dear Pulse100x Team, I hope this message finds you in great spirits. I am writing on behalf of Audici Technologies Private Limited to express our heartfelt appreciation for the outstanding work, dedication, and strategic clarity your team brought to our digital transformation.",
    author: "SUNIL DUTT SHARMA",
    role: "Director, Audici Technologies Private Limited",
    avatar: "/images/home/b68f5.png",
  },
  {
    id: "wealocity",
    company: "Wealocity Analytics",
    quote:
      "The PulsePlay Digital team is always on dot particularly on what the customer expects, they come out with solutions that suit the business and the true representation of the businesses. Delivering the desired output within the timelines is simply exemplary. We at Wealocity Analytics had an amazing experience working with the PulsePlay Digital team. Importantly, the way they provide solutions to some of the unarticulated problems, as if they read our minds. That's the command they exhibit not just on their trade but ours too. I wish them best wishes to scale newer heights and continue to create cherishing experiences to their customers. Thank you and all the best!!!",
    author: "NARESH KUMAR K",
    role: "Partner, Wealocity Analytics",
    avatar: "/images/home/84f32.png",
  },
  {
    id: "untam3d",
    company: "UNTAM3D",
    companyLogo: "/images/home/f2075.png",
    badgeBg: "bg-[#5a1e5c]",
    badgeText: "text-white",
    quote:
      "Pulseplay Digital (PPD) has just been the team that we didn't have. As an entrepreneur, one must wear many hats, while it's liberating to handle everything, having a dependable partner who anticipates needs and executes with precision makes all the difference.",
    author: "SHAONIE MAITRA",
    role: "Co-founder, Untam3d",
    avatar: "/images/home/fa73b.png",
  },
  {
    id: "webkart",
    company: "Webkart",
    badgeBg: "bg-[#f7b924]",
    badgeText: "text-[#111111]",
    quote:
      "Dear Pulse100x Team, Greetings from Webkart Media Experts Private Limited! We wanted to take a moment to express our sincere gratitude for your seamless collaboration, consistent quality, and commitment to delivering measurable outcomes.",
    author: "BUSINESS TEAM",
    role: "Business Development, Webkart Media Private Limited",
    avatar: "/images/home/ac965.png",
  },
  {
    id: "aetna",
    company: "Aetna",
    quote:
      "The custom agentic workflows they built reduced our manual data entry by 90%, saving us hundreds of hours weekly.",
    author: "MARCUS CHENG",
    role: "Head of AI, Aetna",
    avatar: "/images/home/38dd5.png",
  },
  {
    id: "ang-infotech",
    company: "ANG Infotech",
    companyLogo: "/images/home/4755e.png",
    quote:
      "Working with PulsePlay Digital elevated both our brand presence and engineering velocity. Their team operates as a true extension of ours—always proactive, transparent, and deeply invested in long-term results.",
    author: "NIRANJAN REDDY",
    role: "President, ANG Infotech",
    avatar: "/images/home/b68f5.png",
  },
];

const INSIGHTS = [
  {
    href: "/blogs",
    tag: "AI Agents",
    date: "Nov 30, 2026",
    readTime: "5 min read",
    title: "What Is Agentic AI? How Intelligent Agents Are Changing Business",
    excerpt:
      "Discover how AI agents move beyond traditional chatbots to understand goals, make decisions and execute multi-step business tasks with human oversight.",
    image: "/images/home/bd229.png",
    cardBg: "bg-[#f3f8f5]",
  },
  {
    href: "/blogs",
    tag: "AI & Marketing",
    date: "Sep 18, 2026",
    readTime: "6 min read",
    title: "AI Agents for Sales & Marketing: From Lead Generation to Conversion",
    excerpt:
      "Explore how intelligent AI agents can identify prospects, qualify leads, personalize customer interactions and optimize marketing campaigns to drive business growth.",
    image: "/images/home/c6ffc.png",
    cardBg: "bg-[#fdf3f4]",
  },
  {
    href: "/blogs",
    tag: "AI Automation",
    date: "Aug 27, 2026",
    readTime: "4 min read",
    title: "Beyond Automation: How Agentic AI Connects Your Business Workflows",
    excerpt:
      "Discover how connected AI agents work across business tools and teams to streamline operations, eliminate repetitive tasks and create smarter workflows.",
    image: "/images/home/e4994.png",
    cardBg: "bg-[#f7f3fb]",
  },
];

const TOPICS = ["Strategy", "Filming", "Editing", "Captions & posting"];

// Shared smooth speed for BOTH written & video testimonial sliders (px/sec)
const TESTIMONIAL_MARQUEE_SPEED = 38;

function useDraggableMarquee({
  direction = "left",
  paused = false,
  speedPxPerSec = TESTIMONIAL_MARQUEE_SPEED,
}: {
  direction?: "left" | "right";
  paused?: boolean;
  speedPxPerSec?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragRef = useRef(false);
  const pausedRef = useRef(paused);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          if (!isHoveredRef.current && !isDraggingRef.current && !pausedRef.current) {
            const delta = speedPxPerSec * dt;
            offsetRef.current += direction === "right" ? delta : -delta;
          }

          // Seamless modulo wrap in both drag directions
          let x = offsetRef.current % halfWidth;
          if (x > 0) x -= halfWidth;
          offsetRef.current = x;

          track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [direction, speedPxPerSec]);

  const handlePointerEnter = () => {
    isHoveredRef.current = true;
  };

  const handlePointerLeave = () => {
    isHoveredRef.current = false;
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsDragging(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow direct interactions inside iframes/video controls
    const target = e.target as HTMLElement;
    if (target.closest("video, iframe")) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      didDragRef.current = true;
    }
    offsetRef.current = dragStartOffsetRef.current + dx;
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didDragRef.current = false;
    }
  };

  return {
    trackRef,
    isDragging,
    containerProps: {
      onPointerEnter: handlePointerEnter,
      onPointerLeave: handlePointerLeave,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture: handleClickCapture,
    },
  };
}

function VideoSliderRow({
  rowId,
  items,
  direction = "left",
  playingCardId,
  isVideoPlaying,
  onSelectCard,
  onVideoStateChange,
  onStop,
}: {
  rowId: string;
  items: VideoTestimonial[];
  direction?: "left" | "right";
  playingCardId: string | null;
  isVideoPlaying: boolean;
  onSelectCard: (cardId: string) => void;
  onVideoStateChange: (playing: boolean) => void;
  onStop: () => void;
}) {
  const repeatCount = items.length > 0 ? Math.max(2, Math.ceil(10 / items.length)) : 2;
  const baseItems = Array.from({ length: repeatCount }, () => items).flat();
  const trackItems = [...baseItems, ...baseItems];

  const { trackRef, isDragging, containerProps } = useDraggableMarquee({
    direction,
    paused: isVideoPlaying,
    speedPxPerSec: TESTIMONIAL_MARQUEE_SPEED,
  });

  return (
    <div
      {...containerProps}
      className={`flex w-full select-none overflow-hidden touch-pan-y ${isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
    >
      <div
        ref={trackRef}
        className="flex w-max shrink-0 gap-[16px] pr-[16px] will-change-transform"
      >
        {trackItems.map((person, idx) => {
          const cardId = `${rowId}-${idx}`;
          const isThisCard = playingCardId === cardId;

          return (
            <article
              key={cardId}
              className={`group/card relative aspect-[4/5] w-[220px] shrink-0 overflow-hidden rounded-[18px] ${person.bgClass} sm:w-[245px] xl:w-[265px]`}
            >
              {isThisCard ? (
                <>
                  {getYouTubeEmbedUrl(person.videoUrl) ? (
                    <iframe
                      src={getYouTubeEmbedUrl(person.videoUrl) || undefined}
                      title={`Video testimonial from ${person.name}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="size-full border-0"
                    />
                  ) : (
                    <video
                      src={person.videoUrl}
                      poster={person.image}
                      autoPlay
                      controls
                      playsInline
                      onPlay={() => onVideoStateChange(true)}
                      onPause={() => onVideoStateChange(false)}
                      onEnded={onStop}
                      className="size-full object-cover"
                    />
                  )}
                  <button
                    type="button"
                    onClick={onStop}
                    aria-label={`Close ${person.name} video`}
                    className="absolute right-3 top-3 z-10 flex size-[34px] cursor-pointer items-center justify-center rounded-full bg-black/65 text-[14px] text-white shadow-sm transition-colors hover:bg-black/90"
                  >
                    ✕
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectCard(cardId)}
                  aria-label={`Play video testimonial from ${person.name}`}
                  className="relative size-full cursor-pointer text-left"
                >
                  <img
                    src={person.image}
                    alt={person.name}
                    className="size-full object-cover object-top transition-transform duration-300 group-hover/card:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex size-[36px] items-center justify-center rounded-full bg-white/95 shadow-md transition-transform duration-200 group-hover/card:scale-110"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-[16px] translate-x-[1px] text-[#111111]"
                    >
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                    <h3 className="text-[14px] font-semibold leading-[1.2]">
                      {person.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] font-normal leading-[1.35] text-white/80">
                      {person.role}
                    </p>
                  </div>
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

const HOME_STICKY_PALETTE = [
  { bg: "#EAE4FF", fold: "#D0C4FA", rotate: "-rotate-[1.8deg]" },
  { bg: "#F7E9D6", fold: "#E5CFAF", rotate: "rotate-[1.5deg]" },
  { bg: "#DFF1F2", fold: "#BCE0E2", rotate: "-rotate-[1.4deg]" },
  { bg: "#F5E5EC", fold: "#E4C5D4", rotate: "rotate-[1.7deg]" },
  { bg: "#E9E7DF", fold: "#D4D0C2", rotate: "-rotate-[1.5deg]" },
];

function WrittenSlider({
  items,
  isPaused,
  onReadMore,
}: {
  items: WrittenTestimonial[];
  isPaused: boolean;
  onReadMore: (item: WrittenTestimonial) => void;
}) {
  // Keep total track width under Chrome's GPU texture limit so text never blanks out during animation
  const visibleItems = items.slice(0, 12);
  const trackItems = [...visibleItems, ...visibleItems];

  const { trackRef, isDragging, containerProps } = useDraggableMarquee({
    direction: "left",
    paused: isPaused,
    speedPxPerSec: TESTIMONIAL_MARQUEE_SPEED,
  });

  return (
    <div
      {...containerProps}
      className={`flex w-full select-none overflow-hidden py-7 touch-pan-y ${isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
    >
      <div
        ref={trackRef}
        className="flex w-max shrink-0 gap-[26px] pr-[26px] will-change-transform"
      >
        {trackItems.map((item, idx) => {
          const note = HOME_STICKY_PALETTE[idx % HOME_STICKY_PALETTE.length];

          return (
            <article
              key={`${item.id}-${idx}`}
              style={{
                backgroundColor: note.bg,
                clipPath:
                  "polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%)",
              }}
              className={`group/note relative flex h-[360px] w-[300px] shrink-0 flex-col justify-between p-6 pt-7 shadow-[0_12px_28px_rgba(17,17,17,0.08)] transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2.5 hover:rotate-0 hover:scale-[1.03] hover:shadow-[0_22px_44px_rgba(17,17,17,0.16)] sm:w-[330px] ${note.rotate}`}
            >
              {/* Top-right folded paper corner (dog-ear) */}
              <span
                aria-hidden="true"
                style={{ borderBottomColor: note.fold }}
                className="pointer-events-none absolute right-0 top-0 size-0 border-b-[32px] border-r-[32px] border-r-transparent shadow-[-3px_3px_6px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover/note:scale-110"
              />

              <div>
                {/* Company pill */}
                <div className="mb-4 flex h-[30px] items-center pr-7">
                  {item.companyLogo ? (
                    <div className="inline-flex h-[30px] items-center rounded-full bg-white/80 px-3.5 backdrop-blur-xs">
                      <img
                        src={item.companyLogo}
                        alt={item.company}
                        className="max-h-[16px] w-auto object-contain"
                      />
                    </div>
                  ) : (
                    <span className="inline-flex max-w-[210px] truncate rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold text-[#111218] backdrop-blur-xs">
                      {toPlainText(item.company)}
                    </span>
                  )}
                </div>

                {/* Excerpt */}
                <p className="line-clamp-6 text-[14px] font-normal leading-[1.65] text-[#141518]">
                  {item.quote}
                </p>

                {item.slug ? (
                  <Link
                    href={`/testimonials/${item.slug}`}
                    className="group mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#111218] underline-offset-4 hover:underline"
                  >
                    <span>Read More</span>
                    <FaArrowRight className="size-3" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => onReadMore(item)}
                    className="group mt-2.5 inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-semibold text-[#111218] underline-offset-4 hover:underline"
                  >
                    <span>Read More</span>
                    <FaArrowRight className="size-3" />
                  </button>
                )}
              </div>

              {/* Author footer with small avatar */}
              <div className="flex items-center gap-3 border-t border-black/[0.08] pt-3.5">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="size-9 shrink-0 rounded-full border-2 border-white/80 object-cover object-top"
                  />
                ) : (
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/80 text-[12px] font-bold text-[#111218]">
                    {item.author.slice(0, 1).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-bold text-[#111218]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] leading-[1.35] text-[#141518]/75">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function toPlainText(value: string | null | undefined): string {
  if (!value) return "";

  const decoded = value
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCharCode(parseInt(code, 16))
    )
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCharCode(Number(code))
    );

  return decoded
    .replace(/<\/?(?:p|div)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/\n\s*\n/g, "\n")
    .replace(/[\t ]+/g, " ")
    .trim();
}

export function TestimonialsAndInsights({
  showInsights = true,
}: {
  showInsights?: boolean;
} = {}) {
  const [mode, setMode] = useState<"Video" | "Written">("Video");
  const [playingCardId, setPlayingCardId] = useState<string | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeWritten, setActiveWritten] = useState<WrittenTestimonial | null>(null);

  const { data } = usePublicTestimonials();
  const { data: blogsData } = useAllPublishedBlogs();
  const { data: categoryData } = useAllBlogCategory();

  const rawBlogs = sortBlogsByDateDesc(blogsData?.getAllPublishedBlog ?? []);
  const apiBlogs = rawBlogs
    .filter((post) => Boolean(post.slug?.trim()))
    .slice(0, 3)
    .map((post, idx) => ({
      href: `/blogs/${post.slug}`,
      tag: post.category?.[0]?.label?.trim() || "Insights",
      date: formatBlogDate(post.createdAt, post.id),
      readTime: estimateReadTime(
        post.blogDescriptionHtml || post.blogDescription
      ),
      title: post.blogTitle || "PulsePlay Insights",
      excerpt:
        post.blogSubTitle?.trim() ||
        stripHtml(post.blogDescription) ||
        stripHtml(post.blogDescriptionHtml),
      image:
        buildCdnUrl(post.blogAvatar) ||
        [
          "/images/home/bd229.png",
          "/images/home/c6ffc.png",
          "/images/home/e4994.png",
        ][idx % 3],
      cardBg: ["bg-[#f3f8f5]", "bg-[#fdf3f4]", "bg-[#f7f3fb]"][idx % 3],
    }));

  const insights = apiBlogs.length > 0 ? apiBlogs : INSIGHTS;
  const dynamicTopics = orderBlogCategoriesOldestFirst(
    categoryData?.getAllBlogCategory,
    rawBlogs
  ).slice(0, 8);
  const topics = dynamicTopics.length > 0 ? dynamicTopics : TOPICS;
  const apiTestimonials: PublicTestimonial[] =
    data?.getTestimonialClientWeb ?? [];

  const usableTestimonials = apiTestimonials.filter(
    (testimonial) =>
      testimonial.testimonialName?.trim() ||
      testimonial.testimonialDescription?.trim() ||
      testimonial.youtubeUrl?.trim()
  );
  const apiVideos: VideoTestimonial[] = usableTestimonials
    .filter((testimonial) => testimonial.youtubeUrl?.trim())
    .map((testimonial, index) => ({
      name: toPlainText(testimonial.testimonialName) || "Client",
      role: [
        toPlainText(testimonial.testimoniaDesignation),
        toPlainText(testimonial.company),
      ]
        .filter(Boolean)
        .join(", "),
      image: resolveTestimonialAsset(testimonial.testimonialImage) || "/images/home/ac965.png",
      videoUrl: resolveTestimonialAsset(testimonial.youtubeUrl),
      bgClass: ["bg-[#efeafd]", "bg-[#fdf4ec]", "bg-[#fdeff3]", "bg-[#eef7f2]"][index % 4],
    }));
  const apiWritten: WrittenTestimonial[] = usableTestimonials
    .filter((testimonial) => testimonial.testimonialDescription?.trim())
    .map((testimonial, index) => {
      const name = toPlainText(testimonial.testimonialName) || "Client";
      const companyText = toPlainText(testimonial.company);
      const company =
        companyText || toPlainText(testimonial.caseStudies?.label) || name;
      const role = [
        toPlainText(testimonial.testimoniaDesignation),
        companyText,
      ]
        .filter(Boolean)
        .join(", ");
      const image = resolveTestimonialAsset(testimonial.testimonialImage);
      const slugVal =
        testimonial.slug?.trim() || testimonial.id || undefined;
      return {
        id: testimonial.id || `testimonial-${index}`,
        slug: slugVal,
        company,
        quote: toPlainText(testimonial.testimonialDescription),
        author: name,
        role,
        avatar: image || "/images/home/ac965.png",
      };
    });
  const videoTestimonials = apiVideos;
  const writtenTestimonials = apiWritten.length ? apiWritten : WRITTEN_TESTIMONIALS;
  const splitIntoTwoRows = videoTestimonials.length > 6;
  const videoSplit = splitIntoTwoRows
    ? Math.ceil(videoTestimonials.length / 2)
    : videoTestimonials.length;
  const rawRow1 = videoTestimonials.slice(0, videoSplit);
  const rawRow2 = splitIntoTwoRows ? videoTestimonials.slice(videoSplit) : [];
  const isForceRow1 = (name: string) => {
    const n = name.toLowerCase();
    return n.includes("nitin") || n.includes("sreenivas");
  };
  const isForceRow2 = (name: string) => {
    const n = name.toLowerCase();
    return n.includes("hardik") || n.includes("sweta");
  };
  const videoRow1 = splitIntoTwoRows
    ? [
        ...rawRow1.filter((v) => !isForceRow2(v.name)),
        ...rawRow2.filter((v) => isForceRow1(v.name)),
      ]
    : rawRow1;
  const videoRow2 = splitIntoTwoRows
    ? [
        ...rawRow2.filter((v) => !isForceRow1(v.name)),
        ...rawRow1.filter((v) => isForceRow2(v.name)),
      ]
    : [];

  // Close modals on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPlayingCardId(null);
        setIsVideoPlaying(false);
        setActiveWritten(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelectCard = (cardId: string) => {
    setPlayingCardId(cardId);
    setIsVideoPlaying(true);
  };

  const handleStopVideo = () => {
    setPlayingCardId(null);
    setIsVideoPlaying(false);
  };

  return (
    <>
      {/* Testimonials Section */}
      <section
        aria-labelledby="testimonials-heading"
        className="w-full overflow-hidden bg-white py-[80px] xl:py-[100px]"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[32px] px-6 md:px-10">
          <Reveal
            variant="up"
            className="flex max-w-[900px] flex-col items-center gap-[15px] text-center"
          >
            <h2 id="testimonials-heading" className="text-[#111111]">
              <AnimatedSplitText
                text="Shared Journeys,"
                className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
              />
              <InteractiveItalicText
                delay={0.2}
                className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
              >
                In Our Clients’ Words.
              </InteractiveItalicText>
            </h2>
            <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
              We’re grateful for every opportunity to work together. Hear from our clients about their experiences, collaborations, and journeys with PulsePlay.            </p>
          </Reveal>

          {/* Video / Written pill toggle */}Everything You Need to Know.
          <div
            role="tablist"
            aria-label="Testimonial format"
            className="inline-flex items-center rounded-full border border-[rgba(17,17,17,0.1)] bg-[#f5f4f2] p-1"
          >
            {(["Video", "Written"] as const).map((tab) => {
              const active = mode === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setMode(tab);
                    setPlayingCardId(null);
                    setIsVideoPlaying(false);
                    setActiveWritten(null);
                  }}
                  className={`relative cursor-pointer rounded-full px-6 py-2 text-[14px] font-semibold transition-colors ${active
                    ? "text-white"
                    : "text-[#555555] hover:text-[#111111]"
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="testimonials-mode-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#161616] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-bleed horizontal sliders */}
        <div className="mt-[32px] w-full">
          {mode === "Video" ? (
            videoTestimonials.length > 0 ? (
              <div className="flex flex-col gap-[14px]">
                <VideoSliderRow
                  rowId="row1"
                  items={videoRow1}
                  direction="left"
                  playingCardId={playingCardId}
                  isVideoPlaying={isVideoPlaying}
                  onSelectCard={handleSelectCard}
                  onVideoStateChange={setIsVideoPlaying}
                  onStop={handleStopVideo}
                />
                {videoRow2.length > 0 && (
                  <VideoSliderRow
                    rowId="row2"
                    items={videoRow2}
                    direction="right"
                    playingCardId={playingCardId}
                    isVideoPlaying={isVideoPlaying}
                    onSelectCard={handleSelectCard}
                    onVideoStateChange={setIsVideoPlaying}
                    onStop={handleStopVideo}
                  />
                )}
              </div>
            ) : (
              <p className="px-6 py-12 text-center text-[15px] text-[#6f6f6f]">
                No video testimonials are available yet.
              </p>
            )
          ) : (
            <WrittenSlider
              items={writtenTestimonials}
              isPaused={activeWritten !== null}
              onReadMore={setActiveWritten}
            />
          )}
        </div>

        <div className="mt-9 flex justify-center px-6">
          <ActionPill href="/testimonials">View All Testimonials</ActionPill>
        </div>
      </section>

      {/* Written Testimonial Dialog */}
      {activeWritten && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Testimonial from ${activeWritten.author}`}
          onClick={() => setActiveWritten(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[680px] rounded-[20px] bg-white p-8 shadow-2xl md:p-10"
          >
            <button
              type="button"
              onClick={() => setActiveWritten(null)}
              aria-label="Close testimonial dialog"
              className="absolute right-5 top-5 flex size-8 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[14px] text-[#555555] transition-colors hover:bg-black/5 hover:text-[#111111]"
            >
              ✕
            </button>

            {/* Large quote mark */}
            <div
              aria-hidden="true"
              className="mb-3 font-serif text-[44px] leading-none text-[#e5e5e5] select-none"
            >
              &ldquo;
            </div>

            <p className="text-[15px] font-normal leading-[1.7] text-[#3a3a3a]">
              {activeWritten.quote}
            </p>

            <div className="my-6 h-px w-full bg-[rgba(17,17,17,0.08)]" />

            <div className="flex items-center gap-3.5">
              <img
                src={activeWritten.avatar}
                alt={activeWritten.author}
                className="size-11 rounded-full object-cover"
              />
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#111111]">
                  {activeWritten.author}
                </p>
                <p className="mt-0.5 text-[12px] text-[#6f6f6f]">
                  {activeWritten.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Insights / Blog Section */}
      {showInsights && (
        <>
          <SectionShadowDivider />
          <section
            id="insights"
            aria-labelledby="insights-heading"
            className="w-full bg-white py-[80px] xl:py-[110px]"
          >
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[40px] px-6 md:px-10">
          <Reveal
            variant="blur"
            className="flex max-w-[900px] flex-col items-center gap-[15px] text-center"
          >
            <h2 id="insights-heading" className="text-[#111111]">
              <AnimatedSplitText
                text="Beyond the Trends,"
                className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
              />
              <InteractiveItalicText
                delay={0.2}
                className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
              >
                Into What&apos;s Next.
              </InteractiveItalicText>
            </h2>
            <p className="text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
              Ideas, insights, and perspectives on strategy, creativity,
              technology, and AI — exploring what&apos;s changing, what matters,
              and what comes next.
            </p>
          </Reveal>

          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
            {insights.map((post, idx) => (
              <Reveal
                key={`${post.href}-${idx}`}
                variant="card"
                delay={idx * 90}
                className="flex"
              >
                <Link href={post.href} className="flex w-full">
                  <article className="group flex w-full flex-col overflow-hidden rounded-[20px] border border-[rgba(17,17,17,0.08)] bg-white transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg [&_img]:transition-transform [&_img]:duration-500 hover:[&_img]:scale-[1.03]">
                    <div
                      className={`relative h-[220px] w-full overflow-hidden ${post.cardBg} p-4`}
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className="size-full rounded-[12px] object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <div className="flex items-center justify-between text-[12px] font-medium leading-[18px] text-[#6f6f6f]">
                        <span className="rounded-full bg-[#f5f4f2] px-3 py-1 text-[#111111]">
                          {post.tag}
                        </span>
                        <span>
                          {post.date
                            ? `${post.date} · ${post.readTime}`
                            : post.readTime}
                        </span>
                      </div>
                      <h3 className="text-[18px] font-semibold leading-[1.35] text-[#111111]">
                        {post.title}
                      </h3>
                      <p className="line-clamp-3 text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#6f6f6f]">
                        {post.excerpt}
                      </p>
                    </div>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Topics strip */}
          <Reveal variant="up" delay={120} className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-[14px] font-semibold text-[#111111]">
              More Topics
            </span>
            {topics.map((topic) => (
              <Link
                key={topic}
                href="/blogs"
                className="rounded-full border border-[rgba(17,17,17,0.1)] bg-[#faf8f6] px-4 py-1.5 text-[12px] font-medium leading-[18px] tracking-[0.5px] text-[#3a3a3a] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white hover:shadow-xs"
              >
                {topic}
              </Link>
            ))}
          </Reveal>

          <ActionPill href="/blogs">View All </ActionPill>
        </div>
      </section>
        </>
      )}
    </>
  );
}
