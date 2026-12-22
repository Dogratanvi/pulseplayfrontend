"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ServiceContentBlock } from "@/apollo/queries";
import { buildCdnUrl, extractYouTubeId } from "@/lib/media";

const HEADER_OFFSET = 112;

const LIST_ITEM_TINTS = [
  "from-[#f6f9ff] to-[#eef3fc]",
  "from-[#f5faf7] to-[#ecf5ef]",
  "from-[#fffaf3] to-[#fbf2e6]",
  "from-[#faf6fe] to-[#f2ebfa]",
];

const MINOR_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "by",
  "for",
  "from",
  "in",
  "into",
  "of",
  "on",
  "or",
  "the",
  "to",
  "with",
]);

function formatConsistentHeading(raw?: string | null): string {
  const trimmed = raw?.trim() || "";
  if (!trimmed) return "";

  let capitalizeNext = true;
  return trimmed
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token)) return token;
      // Preserve punctuation-only tokens like "–", "—", "&", "/" and capitalize word after them
      if (/^[–—:\-/|&]+$/.test(token)) {
        if (/^[–—:]$/.test(token)) capitalizeNext = true;
        return token;
      }

      const lower = token.toLowerCase();
      // Preserve existing acronyms (all-caps >= 2 letters like SEO, ASO, GEO, AI, API, CRM, VAPT)
      if (/^[A-Z]{2,}(?:s)?$/.test(token) || /^(?:e-commerce|ui\/ux|b2b|b2c)$/i.test(token)) {
        capitalizeNext = false;
        return token;
      }

      const shouldCap = capitalizeNext || !MINOR_WORDS.has(lower);
      capitalizeNext = /[:–—]$/.test(token);

      if (shouldCap) {
        return token.charAt(0).toUpperCase() + token.slice(1);
      }
      return lower;
    })
    .join("");
}

const hasHtml = (val: string) => /<[a-z][\s\S]*>/i.test(val);
const isRichEmpty = (val: string) =>
  val.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

const FALLBACK_TYPE_LABELS: Record<string, string> = {
  title: "Overview",
  description: "Overview",
  list: "Key Highlights",
  table: "Comparison",
  image: "Visual Showcase",
  video: "Video Walkthrough",
  shorts: "Quick Shorts",
};

interface ResolvedBlockVideo {
  key: string;
  rawUrl: string;
  ytId: string | null;
  directSrc: string;
  isShort: boolean;
  title: string;
}

function collectBlockVideos(block: ServiceContentBlock): {
  youtubeVideos: ResolvedBlockVideo[];
  shortVideos: ResolvedBlockVideo[];
  total: number;
} {
  const seen = new Set<string>();
  const youtubeVideos: ResolvedBlockVideo[] = [];
  const shortVideos: ResolvedBlockVideo[] = [];

  const pushItem = (
    rawUrl?: string | null,
    explicitShort = false,
    title?: string | null
  ) => {
    const trimmed = rawUrl?.trim() || "";
    if (!trimmed) return;
    const ytId = extractYouTubeId(trimmed);
    const directSrc = ytId ? "" : buildCdnUrl(trimmed);
    if (!ytId && !directSrc) return;

    const isShort = explicitShort || /\/shorts\//i.test(trimmed);
    const dedupeKey = `${isShort ? "short" : "yt"}:${ytId || directSrc}`;
    if (seen.has(dedupeKey)) return;
    seen.add(dedupeKey);

    const entry: ResolvedBlockVideo = {
      key: dedupeKey,
      rawUrl: trimmed,
      ytId,
      directSrc,
      isShort,
      title: title?.trim() || "",
    };

    if (isShort) {
      shortVideos.push(entry);
    } else {
      youtubeVideos.push(entry);
    }
  };

  pushItem(block.youtubeUrl, block.type === "shorts", "");
  pushItem(block.shortsUrl, true, "");

  for (const v of block.videos ?? []) {
    if (!v?.url) continue;
    pushItem(v.url, v.videoType === "short", v.title);
  }

  return {
    youtubeVideos,
    shortVideos,
    total: youtubeVideos.length + shortVideos.length,
  };
}

function ContentVideoPlayerCard({
  item,
  fallbackLabel,
}: {
  item: ResolvedBlockVideo;
  fallbackLabel?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [thumbQuality, setThumbQuality] = useState<"maxresdefault" | "hqdefault">(
    "maxresdefault"
  );

  const posterSrc = item.ytId
    ? `https://img.youtube.com/vi/${item.ytId}/${thumbQuality}.jpg`
    : "";

  const label =
    item.title ||
    fallbackLabel ||
    (item.isShort ? "YouTube Short" : "YouTube Video");

  return (
    <div className="flex flex-col">
      <div
        className={`relative overflow-hidden rounded-[18px] border border-black/[0.08] bg-[#111218] shadow-[0_12px_32px_rgba(15,23,42,0.08)] ${
          item.isShort ? "aspect-[9/16] w-full" : "aspect-[16/9] w-full"
        }`}
      >
        {playing ? (
          item.ytId ? (
            <iframe
              src={`https://www.youtube.com/embed/${item.ytId}?autoplay=1&rel=0`}
              title={label}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="size-full border-0"
            />
          ) : (
            <video
              src={item.directSrc}
              controls
              autoPlay
              playsInline
              className="size-full bg-black object-contain"
            />
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${label}`}
            className="group relative flex size-full cursor-pointer items-center justify-center overflow-hidden text-left"
          >
            {posterSrc ? (
              <img
                src={posterSrc}
                alt={label}
                loading="lazy"
                onLoad={(e) => {
                  if (
                    thumbQuality === "maxresdefault" &&
                    e.currentTarget.naturalWidth <= 120
                  ) {
                    setThumbQuality("hqdefault");
                  }
                }}
                onError={() => {
                  if (thumbQuality === "maxresdefault") {
                    setThumbQuality("hqdefault");
                  }
                }}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 size-full bg-gradient-to-br from-[#181920] to-[#0f1014]" />
            )}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/10 transition-colors duration-200 group-hover:via-black/25"
            />

            {item.isShort && (
              <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold tracking-[0.03em] text-white backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#ff0033]" />
                Shorts
              </span>
            )}

            <span className="relative z-10 flex size-15 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-[0_12px_32px_rgba(0,0,0,0.32)] transition-transform duration-200 group-hover:scale-110">
              <svg
                className="ml-0.5 size-6"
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

      {item.title && (
        <p className="mt-2.5 px-0.5 text-[13.5px] font-medium leading-[1.45] text-[#494c52]">
          {item.title}
        </p>
      )}
    </div>
  );
}

function BlockMediaShowcase({
  youtubeVideos,
  shortVideos,
  hasTopContent = false,
  fallbackTitle,
}: {
  youtubeVideos: ResolvedBlockVideo[];
  shortVideos: ResolvedBlockVideo[];
  hasTopContent?: boolean;
  fallbackTitle?: string;
}) {
  if (youtubeVideos.length === 0 && shortVideos.length === 0) return null;

  const shortsGridClass =
    shortVideos.length === 1
      ? "grid-cols-1 max-w-[290px]"
      : shortVideos.length === 2
      ? "grid-cols-1 sm:grid-cols-2 max-w-[596px]"
      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3";

  return (
    <div
      className={
        hasTopContent
          ? "mt-6 flex flex-col gap-6 border-t border-black/[0.06] pt-6"
          : "flex flex-col gap-6"
      }
    >
      {youtubeVideos.length > 0 && (
        <div
          className={
            youtubeVideos.length === 1
              ? "grid grid-cols-1 gap-4"
              : "grid grid-cols-1 gap-4 md:grid-cols-2"
          }
        >
          {youtubeVideos.map((vid) => (
            <ContentVideoPlayerCard
              key={vid.key}
              item={vid}
              fallbackLabel={fallbackTitle}
            />
          ))}
        </div>
      )}

      {shortVideos.length > 0 && (
        <div className={`grid gap-4 ${shortsGridClass}`}>
          {shortVideos.map((shortVid) => (
            <ContentVideoPlayerCard
              key={shortVid.key}
              item={shortVid}
              fallbackLabel={fallbackTitle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export interface ExtraNavSection {
  id: string;
  label: string;
}

interface ServiceContentBlocksProps {
  blocks?: (ServiceContentBlock | null)[] | null;
  extraSections?: ExtraNavSection[];
  hideSidebar?: boolean;
}

export function ServiceContentBlocks({
  blocks,
  extraSections = [],
  hideSidebar = false,
}: ServiceContentBlocksProps) {

  const validBlocks = useMemo(
    () =>
      (blocks ?? []).filter((b): b is ServiceContentBlock => {
        if (!b || !b.type) return false;
        const hasMedia = collectBlockVideos(b).total > 0;
        if (b.type === "title")
          return Boolean(b.title?.trim() || b.subTitle?.trim());
        if (b.type === "description")
          return Boolean(
            b.title?.trim() ||
              (b.description && !isRichEmpty(b.description)) ||
              hasMedia
          );
        if (b.type === "list")
          return Boolean(
            b.title?.trim() ||
              (b.listItems ?? []).some((i) => i?.trim()) ||
              hasMedia
          );
        if (b.type === "table")
          return Boolean(
            b.tableHtml?.trim() ||
              (b.tableHeaders ?? []).some((h) => h?.trim()) ||
              (b.tableRows ?? []).some((r) =>
                (r ?? []).some((c) => c?.trim())
              ) ||
              hasMedia
          );
        if (b.type === "image") return Boolean(b.image?.trim() || hasMedia);
        if (b.type === "video" || b.type === "shorts") return hasMedia;
        return false;
      }),
    [blocks]
  );

  // Build sticky sidebar anchors:
  // - If there are 2+ "title" blocks, use those as main section anchors.
  // - Otherwise, index every block that has a heading (or fallback label) so the sticky sidebar always works.
  const { blockAnchorMap, navItems } = useMemo(() => {
    const titleIndices: number[] = [];
    validBlocks.forEach((b, idx) => {
      if (b.type === "title" && (b.title?.trim() || b.subTitle?.trim())) {
        titleIndices.push(idx);
      }
    });

    const map = new Map<number, string>();
    const items: { id: string; label: string; isExternal?: boolean }[] = [];

    if (titleIndices.length >= 2) {
      titleIndices.forEach((bIdx) => {
        const b = validBlocks[bIdx];
        const anchorId = `svc-blk-${b.id || bIdx}`;
        map.set(bIdx, anchorId);
        items.push({
          id: anchorId,
          label: formatConsistentHeading(b.title?.trim() || b.subTitle?.trim() || "Section"),
        });
      });
    } else {
      validBlocks.forEach((b, bIdx) => {
        const label =
          formatConsistentHeading(
            b.title?.trim() ||
              (b.type === "title" ? b.subTitle?.trim() : "") ||
              (b.type === "image" || b.type === "video" || b.type === "shorts"
                ? b.caption?.trim()
                : "") ||
              FALLBACK_TYPE_LABELS[b.type || ""] ||
              `Section ${bIdx + 1}`
          );
        const anchorId = `svc-blk-${b.id || bIdx}`;
        map.set(bIdx, anchorId);
        items.push({ id: anchorId, label });
      });
    }

    extraSections.forEach((sec) => {
      if (sec.id && sec.label) {
        items.push({ id: sec.id, label: sec.label, isExternal: true });
      }
    });

    return { blockAnchorMap: map, navItems: items };
  }, [validBlocks, extraSections]);

  const showSidebar = !hideSidebar && navItems.length >= 1;
  const [activeId, setActiveId] = useState<string>(() => navItems[0]?.id ?? "");
  const isClickScrollingRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navScrollRef = useRef<HTMLElement>(null);
  const navBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (navItems.length > 0 && !navItems.some((n) => n.id === activeId)) {
      setActiveId(navItems[0].id);
    }
  }, [navItems, activeId]);

  // Auto-center the active pill in the horizontal mobile tab bar whenever activeId changes
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const navEl = navScrollRef.current;
    const activeBtn = navBtnRefs.current[activeId];
    if (!navEl || !activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - navEl.clientWidth / 2 + activeBtn.clientWidth / 2;
    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeId]);

  useEffect(() => {
    if (!showSidebar || navItems.length <= 1) return;
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      if (isClickScrollingRef.current) return;
      const triggerY =
        window.innerWidth < 1024 ? 175 : HEADER_OFFSET + 60;
      let nextId = navItems[0]?.id ?? "";

      for (let i = 0; i < navItems.length; i++) {
        const el = document.getElementById(navItems[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          nextId = navItems[i].id;
        } else {
          break;
        }
      }
      setActiveId((prev) => (prev === nextId ? prev : nextId));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, [showSidebar, navItems]);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;
    isClickScrollingRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);

    const offset = window.innerWidth < 1024 ? 148 : HEADER_OFFSET;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });

    const unlock = () => {
      isClickScrollingRef.current = false;
      if (lockTimerRef.current) {
        clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
      window.removeEventListener("scrollend", unlock);
    };
    window.addEventListener("scrollend", unlock, { once: true });
    lockTimerRef.current = setTimeout(unlock, 800);
  };

  if (validBlocks.length === 0) return null;

  let titleCounter = 0;
  let cardCounter = 0;

  const getCardSurface = (isBeige: boolean) =>
    isBeige
      ? "border border-[#E8DCCE] bg-[#F7EFE6]"
      : "border border-black/[0.06] bg-white/95";

  const contentBody = (
    <div className="flex flex-col gap-6 md:gap-8">
      {validBlocks.map((block, idx) => {
        const key = block.id || `${block.type}-${idx}`;
        const anchorId = blockAnchorMap.get(idx);
        const blockMedia = collectBlockVideos(block);

        /* ── 1. TITLE BLOCK ───────────────────────────────────────────── */
        if (block.type === "title") {
          titleCounter += 1;
          const sectionNum = String(titleCounter).padStart(2, "0");

          return (
            <div
              key={key}
              id={anchorId}
              className="scroll-mt-[148px] pt-5 first:pt-0 lg:scroll-mt-[112px]"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-[#e2dcd0] bg-white px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.08em] text-[#666666]">
                  {sectionNum}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-black/15 via-black/[0.06] to-transparent" />
              </div>

              {block.title?.trim() && (
                <h2 className="mt-3.5 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111] md:text-[36px]">
                  {formatConsistentHeading(block.title)}
                </h2>
              )}

              {block.subTitle?.trim() && (
                <p className="font-serif-italic mt-1.5 text-[23px] font-normal leading-[1.25] text-[#3a3a3a] md:text-[30px]">
                  {block.subTitle.trim()}
                </p>
              )}
            </div>
          );
        }

        /* ── 2. DESCRIPTION BLOCK ─────────────────────────────────────── */
        if (block.type === "description") {
          const isBeige = cardCounter % 2 === 1;
          cardCounter += 1;
          const desc = block.description?.trim() || "";
          const hasDesc = Boolean(desc && !isRichEmpty(desc));
          return (
            <div
              key={key}
              id={anchorId}
              className={`scroll-mt-[148px] relative overflow-hidden rounded-[22px] px-6 py-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] backdrop-blur-sm md:px-9 md:py-8 lg:scroll-mt-[112px] ${getCardSurface(isBeige)}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#111111]/70 via-[#111111]/20 to-transparent"
              />

              {block.title?.trim() && (
                <h3 className="mb-3.5 text-[20px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111111] md:text-[23px]">
                  {formatConsistentHeading(block.title)}
                </h3>
              )}

              {hasDesc &&
                (hasHtml(desc) ? (
                  <div
                    className="text-[15px] font-normal leading-[1.8] text-[#45484f] md:text-[16px] [&_a]:font-medium [&_a]:text-[#111111] [&_a]:underline [&_a]:decoration-black/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-[#111111] [&_blockquote]:my-5 [&_blockquote]:rounded-r-[14px] [&_blockquote]:border-l-[3px] [&_blockquote]:border-[#111111] [&_blockquote]:bg-[#f8f8fa] [&_blockquote]:px-5 [&_blockquote]:py-3.5 [&_blockquote]:font-serif-italic [&_blockquote]:text-[17px] [&_blockquote]:text-[#222222] [&_h1]:mb-3 [&_h1]:mt-4 [&_h1]:text-[24px] [&_h1]:font-bold [&_h1]:text-[#111111] [&_h2]:mb-2.5 [&_h2]:mt-4 [&_h2]:text-[20px] [&_h2]:font-bold [&_h2]:text-[#111111] [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:text-[17.5px] [&_h3]:font-semibold [&_h3]:text-[#111111] [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_s]:line-through [&_strong]:font-semibold [&_strong]:text-[#111111] [&_u]:underline [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_.ql-indent-1]:pl-6 [&_.ql-indent-2]:pl-12 [&_.ql-indent-3]:pl-16"
                    dangerouslySetInnerHTML={{ __html: desc }}
                  />
                ) : (
                  <p className="whitespace-pre-line text-[15px] leading-[1.8] text-[#45484f] md:text-[16px]">
                    {desc}
                  </p>
                ))}

              <BlockMediaShowcase
                youtubeVideos={blockMedia.youtubeVideos}
                shortVideos={blockMedia.shortVideos}
                hasTopContent={Boolean(block.title?.trim() || hasDesc)}
                fallbackTitle={block.title?.trim()}
              />
            </div>
          );
        }

        /* ── 3. LIST BLOCK ────────────────────────────────────────────── */
        if (block.type === "list") {
          const isBeige = cardCounter % 2 === 1;
          cardCounter += 1;
          const items = (block.listItems ?? [])
            .map((i) => i?.trim())
            .filter((i): i is string => Boolean(i));
          const isNumbered = block.listStyle === "numbered";
          const useTwoColBullets =
            items.length >= 2 && items.every((item) => item.length <= 95);

          return (
            <div
              key={key}
              id={anchorId}
              className={`scroll-mt-[148px] rounded-[22px] px-6 py-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] backdrop-blur-sm md:px-9 md:py-8 lg:scroll-mt-[112px] ${getCardSurface(isBeige)}`}
            >
              {block.title?.trim() && (
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-black/[0.06] pb-4">
                  <h3 className="text-[19px] font-bold leading-[1.3] tracking-[-0.01em] text-[#111111] md:text-[22px]">
                    {formatConsistentHeading(block.title)}
                  </h3>
                  {items.length > 0 && (
                    <span className="shrink-0 rounded-full border border-black/[0.08] bg-[#f7f7f8] px-3 py-1 text-[11.5px] font-semibold text-[#555555]">
                      {items.length} {items.length === 1 ? "Point" : "Points"}
                    </span>
                  )}
                </div>
              )}

              {items.length > 0 &&
                (isNumbered ? (
                  <ol className="relative space-y-3.5">
                    {items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="group flex items-start gap-4 rounded-[16px] border border-black/[0.05] bg-[#fafafa]/85 px-4 py-3.5 transition-all duration-200 hover:border-black/[0.12] hover:bg-white hover:shadow-[0_6px_18px_rgba(15,23,42,0.04)]"
                      >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[12px] font-bold text-white shadow-xs">
                          {String(iIdx + 1).padStart(2, "0")}
                        </span>
                        <span className="pt-0.5 text-[15px] leading-[1.65] text-[#2f3238] md:text-[15.5px]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul
                    className={`grid grid-cols-1 gap-3 ${
                      useTwoColBullets ? "sm:grid-cols-2" : ""
                    }`}
                  >
                    {items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className={`flex items-start gap-3 rounded-[14px] border border-black/[0.05] bg-gradient-to-br px-4 py-3.5 transition-all duration-200 hover:border-black/[0.12] hover:shadow-[0_6px_18px_rgba(15,23,42,0.04)] ${
                          LIST_ITEM_TINTS[iIdx % LIST_ITEM_TINTS.length]
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white"
                        >
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M2.5 6.2L5 8.7L9.5 3.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="text-[14.5px] font-medium leading-[1.6] text-[#22252a] md:text-[15px]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ))}

              <BlockMediaShowcase
                youtubeVideos={blockMedia.youtubeVideos}
                shortVideos={blockMedia.shortVideos}
                hasTopContent={Boolean(block.title?.trim() || items.length > 0)}
                fallbackTitle={block.title?.trim()}
              />
            </div>
          );
        }

        /* ── 4. TABLE BLOCK ───────────────────────────────────────────── */
        if (block.type === "table") {
          const isBeige = cardCounter % 2 === 1;
          cardCounter += 1;
          const tableHtml = block.tableHtml?.trim() || "";
          const headers = (block.tableHeaders ?? []).map(
            (h) => h?.trim() || ""
          );
          const rows = (block.tableRows ?? [])
            .map((r) => (r ?? []).map((c) => c?.trim() || ""))
            .filter((r) => r.some(Boolean));
          const colCount = Math.max(
            headers.length,
            ...rows.map((r) => r.length),
            0
          );

          return (
            <div
              key={key}
              id={anchorId}
              className={`scroll-mt-[148px] overflow-hidden rounded-[22px] p-5 shadow-[0_12px_36px_rgba(15,23,42,0.045)] md:p-8 lg:scroll-mt-[112px] ${getCardSurface(isBeige)}`}
            >
              {block.title?.trim() && (
                <h3 className="mb-5 text-[19px] font-bold leading-[1.3] tracking-[-0.01em] text-[#111111] md:text-[22px]">
                  {formatConsistentHeading(block.title)}
                </h3>
              )}

              {tableHtml ? (
                <div
                  className="overflow-x-auto rounded-[14px] border border-black/[0.08] [&_table]:w-full [&_table]:min-w-[520px] [&_table]:border-collapse [&_table]:text-left [&_table]:text-[14px] [&_thead_tr]:bg-[#111218] [&_th]:border-b [&_th]:border-white/10 [&_th]:bg-[#111218] [&_th]:px-4 [&_th]:py-3.5 [&_th]:text-[13px] [&_th]:font-semibold [&_th]:tracking-[0.01em] [&_th]:text-white [&_tbody_tr]:border-b [&_tbody_tr]:border-black/[0.06] [&_tbody_tr:last-child]:border-b-0 [&_tbody_tr:nth-child(odd)]:bg-white [&_tbody_tr:nth-child(even)]:bg-[#f8f9fb] [&_tbody_tr:hover]:bg-[#f1f5f9] [&_td]:px-4 [&_td]:py-3.5 [&_td]:leading-[22px] [&_td]:text-[#45484f] [&_tbody_td:first-child]:font-semibold [&_tbody_td:first-child]:text-[#111111]"
                  dangerouslySetInnerHTML={{ __html: tableHtml }}
                />
              ) : (
                <div className="overflow-x-auto rounded-[14px] border border-black/[0.08]">
                  <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                    {headers.some(Boolean) && (
                      <thead>
                        <tr className="bg-[#111218] text-white">
                          {Array.from({ length: colCount }).map((_, hIdx) => (
                            <th
                              key={hIdx}
                              className="border-b border-white/10 px-4 py-3.5 text-[13px] font-semibold tracking-[0.01em]"
                            >
                              {headers[hIdx] || ""}
                            </th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody>
                      {rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="border-b border-black/[0.06] last:border-b-0 odd:bg-white even:bg-[#f8f9fb] transition-colors hover:bg-[#f1f5f9]"
                        >
                          {Array.from({ length: colCount }).map((_, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 leading-[22px] ${
                                cIdx === 0
                                  ? "font-semibold text-[#111111]"
                                  : "text-[#45484f]"
                              }`}
                            >
                              {row[cIdx] || "—"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <BlockMediaShowcase
                youtubeVideos={blockMedia.youtubeVideos}
                shortVideos={blockMedia.shortVideos}
                hasTopContent={Boolean(
                  block.title?.trim() || tableHtml || colCount > 0
                )}
                fallbackTitle={block.title?.trim()}
              />
            </div>
          );
        }

        /* ── 5. IMAGE BLOCK ───────────────────────────────────────────── */
        if (block.type === "image") {
          const imgUrl = buildCdnUrl(block.image);
          if (!imgUrl && blockMedia.total === 0) return null;
          const isBeige = cardCounter % 2 === 1;
          cardCounter += 1;
          return (
            <figure
              key={key}
              id={anchorId}
              className={`scroll-mt-[148px] group overflow-hidden rounded-[24px] p-3 shadow-[0_18px_48px_rgba(15,23,42,0.07)] lg:scroll-mt-[112px] ${
                isBeige
                  ? "border border-[#E8DCCE] bg-[#F7EFE6]"
                  : "border border-black/[0.07] bg-gradient-to-b from-white to-[#f7f7f9]"
              }`}
            >
              {imgUrl && (
                <div className="overflow-hidden rounded-[16px] bg-[#f4f5f7]">
                  <img
                    src={imgUrl}
                    alt={block.caption?.trim() || "Service showcase"}
                    loading="lazy"
                    className="max-h-[540px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              )}
              {block.caption?.trim() && (
                <figcaption className="px-3 pb-1.5 pt-3.5 text-center text-[13.5px] font-medium text-[#666666]">
                  {block.caption.trim()}
                </figcaption>
              )}
              {blockMedia.total > 0 && (
                <div className="px-2 pb-2">
                  <BlockMediaShowcase
                    youtubeVideos={blockMedia.youtubeVideos}
                    shortVideos={blockMedia.shortVideos}
                    hasTopContent={Boolean(imgUrl || block.caption?.trim())}
                    fallbackTitle={block.caption?.trim()}
                  />
                </div>
              )}
            </figure>
          );
        }

        /* ── 6. YOUTUBE VIDEO / SHORTS BLOCK ──────────────────────────── */
        if (block.type === "video" || block.type === "shorts") {
          if (blockMedia.total === 0) return null;
          const isBeige = cardCounter % 2 === 1;
          cardCounter += 1;
          return (
            <div
              key={key}
              id={anchorId}
              className={`scroll-mt-[148px] rounded-[22px] px-6 py-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] backdrop-blur-sm md:px-9 md:py-8 lg:scroll-mt-[112px] ${getCardSurface(isBeige)}`}
            >
              {block.title?.trim() && (
                <h3 className="mb-5 text-[20px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111111] md:text-[23px]">
                  {formatConsistentHeading(block.title)}
                </h3>
              )}

              <BlockMediaShowcase
                youtubeVideos={blockMedia.youtubeVideos}
                shortVideos={blockMedia.shortVideos}
                hasTopContent={false}
                fallbackTitle={block.title?.trim() || block.caption?.trim()}
              />

              {block.caption?.trim() && (
                <p className="mt-4 text-[13.5px] font-medium text-[#666666]">
                  {block.caption.trim()}
                </p>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );

  const activeIndex = Math.max(
    0,
    navItems.findIndex((n) => n.id === activeId)
  );
  const progressPct =
    navItems.length > 0
      ? Math.round(((activeIndex + 1) / navItems.length) * 100)
      : 0;

  return (
    <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-2 md:px-10 md:pb-24">
      {showSidebar ? (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[265px_1fr] lg:gap-12">
          {/* Left Sticky Sidebar Navigation (Flush mobile sticky tab bar + desktop vertical rail) */}
          <aside className="sticky top-[70px] z-30 -mx-6 border-b border-black/[0.08] bg-white px-4 pb-2.5 pt-2.5 shadow-[0_8px_24px_rgba(17,17,17,0.06)] md:top-[88px] md:-mx-10 md:px-10 lg:top-[110px] lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            <div className="lg:rounded-[18px] lg:border lg:border-black/[0.06] lg:bg-white/85 lg:p-4 lg:shadow-[0_8px_28px_rgba(15,23,42,0.04)] lg:backdrop-blur-md">
              {/* Mobile active section counter */}
              <div className="mb-2 flex items-center justify-between px-0.5 lg:hidden">
                <span className="text-[10.5px] font-semibold tracking-[0.08em] text-[#858792] uppercase">
                  On This Page
                </span>
                <span className="rounded-full bg-[#f5f4f1] px-2.5 py-0.5 text-[10.5px] font-semibold tabular-nums text-[#111111]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(navItems.length).padStart(2, "0")}
                </span>
              </div>

              <p className="mb-3 hidden px-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#888888] uppercase lg:block">
                On This Page
              </p>

              <div className="relative">
                <nav
                  ref={navScrollRef}
                  aria-label="Service sections"
                  className="flex gap-2 overflow-x-auto pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0.5 lg:overflow-visible lg:pr-0"
                >
                  {navItems.map((item, idx) => {
                    const active = item.id === activeId;
                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          navBtnRefs.current[item.id] = el;
                        }}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-left text-[12.5px] transition-all lg:w-full lg:min-w-0 lg:shrink lg:gap-2.5 lg:rounded-none lg:border-l-2 lg:px-3.5 lg:py-2.5 lg:text-[13.5px] lg:whitespace-normal ${
                          active
                            ? "bg-[#111111] font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.14)] lg:border-[#111111] lg:bg-[#111111]/[0.04] lg:text-[#111111] lg:shadow-none"
                            : "border border-black/[0.09] bg-[#f7f6f3] font-medium text-[#5c5f66] hover:border-black/20 hover:text-[#111111] lg:border-0 lg:border-l lg:border-black/[0.08] lg:bg-transparent lg:hover:bg-black/[0.02]"
                        }`}
                      >
                        <span
                          className={`shrink-0 text-[10.5px] font-bold tabular-nums ${
                            active
                              ? "text-white/80 lg:text-[#111111]"
                              : "text-[#9ca3af]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 break-words leading-[1.35]">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>

                {/* Right-edge scroll cue fade on mobile */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent lg:hidden"
                />
              </div>
            </div>

            {/* Subtle reading progress bar along bottom edge on mobile */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-black/[0.05] lg:hidden"
            >
              <div
                className="h-full bg-[#111111] transition-all duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </aside>
          <div className="min-w-0">{contentBody}</div>
        </div>
      ) : (
        <div className="w-full">{contentBody}</div>
      )}
    </section>
  );
}
