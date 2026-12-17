"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  useAllPublishedBlogs,
  useSingleBlogBySlug,
} from "@/apollo/actions";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";
import {
  buildCdnUrl,
  editorJsToHtml,
  estimateReadTime,
  formatBlogDate,
  stripHtml,
} from "@/lib/media";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

const WAVEFORM_BARS = [
  21, 22, 18, 19, 14, 16, 5, 21, 21, 23, 20, 24, 21, 23, 21, 20, 20, 23, 16,
  23, 19, 20, 9, 16, 7, 22, 20, 22, 19, 18, 15, 16, 23, 17, 18, 15, 24, 21,
  17, 17, 20, 12, 23, 20,
];

function normalizeArticleHtml(rawHtml: string, depth = 0): string {
  const trimmed = rawHtml.trim();
  if (!trimmed) return "";

  if (depth < 3 && trimmed.startsWith("{")) {
    const converted = editorJsToHtml(trimmed);
    if (converted) return converted;
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (
        parsed &&
        typeof parsed === "object" &&
        Array.isArray((parsed as { blocks?: unknown }).blocks)
      ) {
        return "";
      }
    } catch {
      // Fall through if not valid JSON
    }
  }

  if (depth < 3 && (trimmed.startsWith("[") || trimmed.startsWith('"'))) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed
          .filter((item): item is string => typeof item === "string")
          .join("\n");
      }
      if (typeof parsed === "string") {
        return normalizeArticleHtml(parsed, depth + 1);
      }
    } catch {
      // Fall through if not valid JSON
    }
  }

  return trimmed;
}

function normalizeTableHtml(tableHtml: string): string {
  // If a pasted/legacy table uses <th> for every cell (no <td> at all),
  // keep the first row as <th> headers and turn subsequent rows into <td>.
  if (/<td[\s>]/i.test(tableHtml)) {
    return tableHtml;
  }
  let rowIndex = 0;
  return tableHtml.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi, (row) => {
    rowIndex += 1;
    if (rowIndex === 1) return row;
    return row
      .replace(/<th(\b[^>]*)>/gi, "<td$1>")
      .replace(/<\/th>/gi, "</td>");
  });
}

function processArticleHtml(rawHtml: string): {
  html: string;
  toc: TocItem[];
} {
  const normalized = normalizeArticleHtml(rawHtml);
  if (!normalized) return { html: "", toc: [] };
  const toc: TocItem[] = [];
  let counter = 0;

  const cleaned = normalized.replace(/<section"\s*>/gi, "<section>");

  const withTables = cleaned.replace(
    /<table\b[\s\S]*?<\/table>/gi,
    (table) => `<div class="blog-table-wrap">${normalizeTableHtml(table)}</div>`
  );

  const html = withTables.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (full, tag: string, attrs: string, inner: string) => {
      const text = stripHtml(inner);
      if (!text) return full;
      counter += 1;
      const slugId =
        text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || `section-${counter}`;
      const id = `${slugId}-${counter}`;
      toc.push({
        id,
        text,
        level: tag.toLowerCase() === "h3" ? 3 : 2,
      });
      if (/id\s*=/i.test(attrs)) {
        return `<${tag}${attrs}>${inner}</${tag}>`;
      }
      return `<${tag} id="${id}"${attrs}>${inner}</${tag}>`;
    }
  );

  return { html, toc };
}

function formatAuthorNames(names: string[]): string {
  if (names.length === 0) return "PulsePlay Digital";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export function BlogDetailClient({ slug }: { slug: string }) {
  const { data, loading } = useSingleBlogBySlug(slug);
  const { data: allBlogsData } = useAllPublishedBlogs();
  const [activeHeadingId, setActiveHeadingId] = useState<string>("");
  const [tocOpen, setTocOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const post = data?.getSingleBlogSlug ?? null;

  const rawBody =
    post?.blogDescriptionHtml?.trim() || post?.blogDescription?.trim() || "";

  const { html: processedHtml, toc } = useMemo(
    () => processArticleHtml(rawBody),
    [rawBody]
  );

  const inShortPoints = useMemo(() => {
    const points: { lead?: string; text: string }[] = [];
    if (post?.blogSubTitle?.trim()) {
      points.push({
        lead: "Key takeaway:",
        text: post.blogSubTitle.trim(),
      });
    }
    const h2Items = toc.filter((item) => item.level === 2).slice(0, 3);
    h2Items.forEach((item) => {
      if (points.length < 3) {
        points.push({ text: item.text });
      }
    });
    return points;
  }, [post, toc]);

  const authors = useMemo(() => {
    const list: { name: string; avatar: string }[] = [];
    const rawAuthors = post?.author ?? [];
    rawAuthors.forEach((a) => {
      const m = a?.member;
      if (m?.memberName?.trim()) {
        list.push({
          name: m.memberName.trim(),
          avatar: buildCdnUrl(m.memberAvatar || m.memberCover),
        });
      }
    });
    if (list.length === 0 && post?.user?.member?.memberName?.trim()) {
      const m = post.user.member;
      list.push({
        name: m.memberName!.trim(),
        avatar: buildCdnUrl(m.memberAvatar || m.memberCover),
      });
    }
    return list;
  }, [post]);

  const relatedBlogs = useMemo(() => {
    const all = allBlogsData?.getAllPublishedBlog ?? [];
    return all
      .filter((b) => b.slug && b.id !== post?.id && b.slug !== slug)
      .slice(0, 3);
  }, [allBlogsData, post?.id, slug]);

  // Scroll-spy for TOC active heading
  useEffect(() => {
    if (toc.length === 0 || typeof window === "undefined") return;

    const elements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveHeadingId(visible.target.id);
        }
      },
      { rootMargin: "-110px 0px -65% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  const currentActiveHeadingId = activeHeadingId || toc[0]?.id || "";

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleListen = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const plainText = `${post?.blogTitle || ""}. ${post?.blogSubTitle || ""}. ${stripHtml(rawBody)}`;
    if (!plainText.trim()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyLink = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  if (loading && !post) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[1440px] items-center justify-center px-6 md:px-10">
        <span className="size-10 animate-spin rounded-full border-[3px] border-[#111111]/15 border-t-[#111111]" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[32px] font-bold text-[#111111]">
          Article Not Found
        </h1>
        <p className="mt-3 text-[15px] text-[#6f6f6f]">
          We couldn&apos;t find the blog post you&apos;re looking for.
        </p>
        <Link
          href="/blogs"
          className="mt-6 rounded-full bg-[#111111] px-6 py-3 text-[14px] font-medium text-white transition hover:bg-black/85"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  const coverImg = buildCdnUrl(post.blogAvatar);
  const primaryCategory = post.category?.[0]?.label?.trim() || "";
  const dateLabel = formatBlogDate(post.createdAt, post.id);
  const readTime = estimateReadTime(rawBody);
  const shareUrl =
    typeof window !== "undefined" ? encodeURIComponent(window.location.href) : "";
  const shareTitle = encodeURIComponent(post.blogTitle || "");

  return (
    <div className="relative w-full bg-white">
      {/* Ambient pastel radial mesh matching Figma Frame 154 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[960px] overflow-hidden"
      >
        <AmbientPastelBg />
      </div>

      {/* Hero matching Figma Header (53:6703) */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-4 pt-10 md:px-10 md:pt-[72px]">
        <div className="flex flex-col gap-[30px]">
          <div className="flex flex-col gap-[15px]">
            {(primaryCategory || dateLabel) && (
              <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-medium text-[#626366]">
                {primaryCategory && (
                  <span className="rounded-full border border-black/10 bg-white/85 px-3 py-1 text-[11.5px] font-semibold text-[#1c1d1f]">
                    {primaryCategory}
                  </span>
                )}
                {dateLabel && <span>Published {dateLabel}</span>}
                {dateLabel && <span>·</span>}
                <span>{readTime}</span>
              </div>
            )}
            <h1 className="max-w-[1040px] text-[34px] font-bold leading-[1.18] tracking-[-0.01em] text-[#1c1d1f] md:text-[48px] md:leading-[1.15]">
              {post.blogTitle}
            </h1>

            {post.blogSubTitle && (
              <p className="max-w-[1040px] text-[16px] font-normal leading-[28px] text-[#494c52] md:text-[18px] md:leading-[30px]">
                {post.blogSubTitle}
              </p>
            )}
          </div>

          {coverImg && (
            <div className="aspect-[16/9] max-h-[720px] w-full overflow-hidden rounded-[16px] bg-[#111111]">
              <img
                src={coverImg}
                alt={post.blogTitle || "Blog cover"}
                className="size-full object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* 3-Column Editorial Body matching Figma Section (53:6710) */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-24 pt-10 md:px-10 md:pt-[56px]">
        <div className="grid grid-cols-1 items-start justify-between gap-10 lg:grid-cols-[256px_minmax(0,680px)_256px]">
          {/* Left Sticky Sidebar: Author + Collapsible TOC + Date */}
          <aside className="flex flex-col gap-[32px] lg:sticky lg:top-[108px] lg:max-h-[calc(100vh-132px)] lg:self-start lg:overflow-y-auto lg:pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex flex-col gap-[12px]">
              <span className="font-[var(--font-inter)] text-[14px] font-normal leading-[20px] tracking-[-0.176px] text-[#626366]">
                Written by
              </span>
              <div className="flex flex-col gap-[10px]">
                {authors.length > 0 && (
                  <div className="flex -space-x-2">
                    {authors.map((a, idx) =>
                      a.avatar ? (
                        <img
                          key={`${a.name}-${idx}`}
                          src={a.avatar}
                          alt={a.name}
                          className="size-[32px] rounded-full border-2 border-white bg-[#f5f1eb] object-cover object-top"
                        />
                      ) : (
                        <span
                          key={`${a.name}-${idx}`}
                          className="flex size-[32px] items-center justify-center rounded-full border-2 border-white bg-[#1c1d1f] text-[12px] font-semibold text-white"
                        >
                          {a.name.charAt(0)}
                        </span>
                      )
                    )}
                  </div>
                )}
                <p className="font-[var(--font-inter)] text-[15px] font-medium leading-[22px] tracking-[-0.176px] text-[#1c1d1f]">
                  {formatAuthorNames(authors.map((a) => a.name))}
                </p>
              </div>
            </div>

            {toc.length > 0 && (
              <div className="flex flex-col gap-[12px]">
                <button
                  type="button"
                  onClick={() => setTocOpen((prev) => !prev)}
                  aria-expanded={tocOpen}
                  className="flex w-full cursor-pointer items-center gap-[8px] text-left font-[var(--font-inter)] text-[14px] font-normal leading-[20px] tracking-[-0.176px] text-[#626366] transition hover:text-[#1c1d1f]"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="shrink-0"
                  >
                    <path
                      d="M2.5 4h11M2.5 8h8M2.5 12h11"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>In this article</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className={`ml-auto shrink-0 transition-transform ${tocOpen ? "rotate-180" : ""
                      }`}
                  >
                    <path
                      d="M3 4.5L6 7.5L9 4.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {tocOpen && (
                  <nav className="relative flex flex-col border-l border-[#d6d6d6]">
                    {toc.map((item) => {
                      const isActive = currentActiveHeadingId === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={() => setActiveHeadingId(item.id)}
                          className={`relative py-[6px] pl-[16px] font-[var(--font-inter)] text-[15px] leading-[22px] tracking-[-0.176px] transition-colors ${item.level === 3 ? "pl-[24px] text-[14px]" : ""
                            } ${isActive
                              ? "font-medium text-[#1c1d1f]"
                              : "font-normal text-[#8c8e91] hover:text-[#1c1d1f]"
                            }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-0 left-[-1px] w-[2px] bg-[#1c1d1f]"
                            />
                          )}
                          {item.text}
                        </a>
                      );
                    })}
                  </nav>
                )}
              </div>
            )}

            <div className="flex items-center gap-[6px] font-[var(--font-inter)] text-[14px] font-normal leading-[20px] tracking-[-0.176px] text-[#626366]">
              {dateLabel && <span>{dateLabel}</span>}
              {dateLabel && <span>·</span>}
              <span>{readTime}</span>
            </div>
          </aside>

          {/* Center Article Content matching Figma Article (53:6777) */}
          <article className="min-w-0 max-w-[680px]">
            {/* "In short." warm summary box */}
            {inShortPoints.length > 0 && (
              <div className="mb-[40px] rounded-[12px] bg-[#fbf3ec] p-[20px]">
                <h2 className="text-[24px] font-semibold leading-[1.2] text-[#1c1d1f]">
                  In short.
                </h2>
                <ul className="mt-[14px] flex flex-col gap-[10px]">
                  {inShortPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="relative pl-[20px] text-[16px] leading-[26px] text-[#494c52]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[9px] size-[6px] rounded-[3px] bg-[#f92810]"
                      />
                      {pt.lead && (
                        <strong className="font-semibold tracking-[0.2px] text-[#1c1d1f]">
                          {pt.lead}{" "}
                        </strong>
                      )}
                      <span>{pt.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {processedHtml ? (
              <div
                className="blog-content text-[18px] font-normal leading-[30px] text-[#1c1d1f] [&_a]:font-medium [&_a]:text-[#1c1d1f] [&_a]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[#f92810] [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mb-[16px] [&_h2]:mt-[40px] [&_h2]:scroll-mt-28 [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[1.25] [&_h2]:text-[#1c1d1f] [&_h3]:mb-[12px] [&_h3]:mt-[32px] [&_h3]:scroll-mt-28 [&_h3]:text-[22px] [&_h3]:font-bold [&_h3]:leading-[1.3] [&_h3]:text-[#1c1d1f] [&_img]:my-6 [&_img]:rounded-[16px] [&_li]:mb-[8px] [&_ol]:mb-[20px] [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-[14px] [&_strong]:font-bold [&_strong]:text-[#1c1d1f] [&_ul]:mb-[20px] [&_ul]:list-disc [&_ul]:pl-6 [&_.blog-table-wrap]:my-7 [&_.blog-table-wrap]:w-full [&_.blog-table-wrap]:max-w-full [&_.blog-table-wrap]:overflow-x-auto [&_.blog-table-wrap]:rounded-[14px] [&_.blog-table-wrap]:border [&_.blog-table-wrap]:border-black/10 [&_.blog-table-wrap]:bg-white [&_.blog-table-wrap]:shadow-[0_2px_10px_rgba(0,0,0,0.03)] [&_table]:w-full [&_table]:min-w-[760px] [&_table]:border-collapse [&_table]:text-left [&_table]:text-[14px] [&_table]:leading-[1.55] [&_th]:border-b [&_th]:border-r [&_th]:border-black/10 [&_th]:bg-[#f7f5f1] [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:align-top [&_th]:font-semibold [&_th]:whitespace-nowrap [&_th]:text-[#1c1d1f] [&_th:last-child]:border-r-0 [&_td]:border-b [&_td]:border-r [&_td]:border-black/[0.07] [&_td]:px-4 [&_td]:py-3 [&_td]:text-left [&_td]:align-top [&_td]:font-normal [&_td]:text-[#494c52] [&_td:last-child]:border-r-0 [&_tr>td:first-child]:whitespace-nowrap [&_tr>td:first-child]:font-semibold [&_tr>td:first-child]:text-[#1c1d1f] [&_tr:last-child>td]:border-b-0 [&_tr:hover>td]:bg-[#faf9f6] [&_table_p]:mb-0"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
            ) : (
              <p className="text-[18px] leading-[30px] text-[#6f6f6f]">
                No article body content available.
              </p>
            )}
          </article>

          {/* Right Sticky Sidebar: Listen + Share + Quick Links (53:6847) */}
          <aside className="flex flex-col gap-[32px] lg:sticky lg:top-[108px] lg:self-start">
            {/* Listen to this post audio card */}
            <div className="flex flex-col gap-[12px] rounded-[12px] border border-[#eaedea] bg-white p-[14px]">
              <div className="flex items-center gap-[10px]">
                <button
                  type="button"
                  onClick={handleToggleListen}
                  aria-label={
                    isSpeaking ? "Stop listening" : "Listen to this post"
                  }
                  className="flex size-[36px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d6d6d6] bg-white text-[#1c1d1f] transition hover:border-[#1c1d1f] hover:bg-[#1c1d1f] hover:text-white"
                >
                  {isSpeaking ? (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                      <rect x="1" y="1" width="3" height="8" rx="0.8" />
                      <rect x="6" y="1" width="3" height="8" rx="0.8" />
                    </svg>
                  ) : (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="currentColor"
                      className="translate-x-[1px]"
                    >
                      <path d="M2 1.2L8.8 5L2 8.8V1.2Z" />
                    </svg>
                  )}
                </button>
                <div className="min-w-0">
                  <p className="truncate font-[var(--font-inter)] text-[14px] font-medium leading-[20px] tracking-[-0.176px] text-[#1c1d1f]">
                    {isSpeaking ? "Listening..." : "Listen to this post"}
                  </p>
                  <p className="font-[var(--font-inter)] text-[13px] font-normal leading-[18px] tracking-[-0.176px] text-[#8c8e91]">
                    {readTime}
                  </p>
                </div>
              </div>

              {/* Waveform visualizer matching Figma 53:6858 */}
              <div
                aria-hidden="true"
                className="flex h-[24px] w-full items-center justify-between gap-[2px]"
              >
                {WAVEFORM_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${height}px` }}
                    className={`w-[2px] rounded-[2px] transition-colors duration-300 ${isSpeaking
                      ? idx % 3 === 0
                        ? "bg-[#1c1d1f]/75"
                        : "bg-[#1c1d1f]/35"
                      : "bg-[rgba(28,29,31,0.14)]"
                      }`}
                  />
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="flex flex-col gap-[12px]">
              <span className="font-[var(--font-inter)] text-[14px] font-normal leading-[20px] tracking-[-0.176px] text-[#626366]">
                Share
              </span>
              <div className="flex items-center gap-[8px]">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title={copied ? "Copied!" : "Copy link"}
                  aria-label="Copy article link"
                  className="flex size-[36px] cursor-pointer items-center justify-center rounded-full border border-[#d6d6d6] bg-white text-[#1c1d1f] transition hover:border-[#1c1d1f] hover:bg-[#1c1d1f] hover:text-white"
                >
                  {copied ? (
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M6.8 9.2L9.2 6.8M5.2 10.8L4.1 11.9a2.2 2.2 0 01-3.1-3.1l1.8-1.8a2.2 2.2 0 013.1 0M10.8 5.2l1.1-1.1a2.2 2.2 0 013.1 3.1l-1.8 1.8a2.2 2.2 0 01-3.1 0"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                  className="flex size-[36px] items-center justify-center rounded-full border border-[#d6d6d6] bg-white text-[#1c1d1f] transition hover:border-[#1c1d1f] hover:bg-[#1c1d1f] hover:text-white"
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M3.5 5.8H1.2V14h2.3V5.8zM2.35 2a1.35 1.35 0 100 2.7 1.35 1.35 0 000-2.7zM14 14h-2.3V9.7c0-1.03-.02-2.35-1.43-2.35-1.43 0-1.65 1.12-1.65 2.28V14H6.3V5.8h2.2v1.12h.03c.31-.58 1.06-1.2 2.18-1.2 2.33 0 2.76 1.53 2.76 3.53V14H14z" />
                  </svg>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on X"
                  className="flex size-[36px] items-center justify-center rounded-full border border-[#d6d6d6] bg-white text-[#1c1d1f] transition hover:border-[#1c1d1f] hover:bg-[#1c1d1f] hover:text-white"
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M9.52 6.77L14.48 1h-1.18L9 6.01 5.56 1H1.58l5.2 7.57L1.58 14.6h1.18l4.54-5.28 3.63 5.28h3.98L9.52 6.77zm-1.61 1.87l-.53-.76L3.18 1.89h1.81l3.4 4.86.53.76 4.41 6.31h-1.81L7.91 8.64z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links matching Figma 53:6916 */}
            <div className="flex flex-col border-t border-[#eaedea]">
              <Link
                href="/#contact"
                className="flex items-center justify-between border-b border-[#eaedea] py-[12px] text-[16px] font-semibold leading-[24px] tracking-[0.5px] text-[#1c1d1f] transition hover:text-black/65"
              >
                <span>Schedule a demo</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="/"
                className="flex items-center justify-between border-b border-[#eaedea] py-[12px] text-[16px] font-semibold leading-[24px] tracking-[0.5px] text-[#1c1d1f] transition hover:text-black/65"
              >
                <span>Explore PulsePlay Digital</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Articles matching Figma 53:6932 */}
      {relatedBlogs.length > 0 && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-20 md:px-10">
          <h2 className="mb-[30px] text-center text-[34px] font-bold text-[#111111] md:text-[42px] xl:text-[48px]">
            Related{" "}
            <span className="font-serif-italic font-normal">Articles</span>
          </h2>

          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
            {relatedBlogs.map((rel) => {
              const relImg = buildCdnUrl(rel.blogAvatar);
              const relCategory =
                rel.category?.[0]?.label?.trim() || "Insights";
              const relDate = formatBlogDate(rel.createdAt, rel.id);
              const relRead = estimateReadTime(
                rel.blogDescriptionHtml || rel.blogDescription
              );
              const relExcerpt =
                rel.blogSubTitle?.trim() || stripHtml(rel.blogDescription);

              return (
                <Link
                  key={rel.id}
                  href={`/blogs/${rel.slug}`}
                  className="group flex flex-col gap-[18px] rounded-[20px] border border-[#e2dcd0] bg-white px-[10px] pb-[20px] pt-[10px] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)]"
                >
                  <div className="relative h-[200px] w-full overflow-hidden rounded-[15px] bg-[#eae4d8]">
                    {relImg ? (
                      <img
                        src={relImg}
                        alt={rel.blogTitle || "Related article"}
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center text-[13px] font-medium text-[#858792]">
                        PulsePlay Insights
                      </div>
                    )}
                    <span className="absolute left-[14px] top-[14px] rounded-full bg-[#f4f1ea]/80 px-[15px] py-[6px] text-[12px] font-medium leading-[16px] tracking-[0.5px] text-[#111218] backdrop-blur-sm">
                      {relCategory}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-[10px] px-[8px]">
                    <div className="flex items-center gap-[8px] text-[14px] leading-[20.3px] tracking-[-0.07px] text-[#858792]">
                      {relDate && <span>{relDate}</span>}
                      {relDate && (
                        <span className="size-[6px] rounded-full bg-[#e27a53]" />
                      )}
                      <span>{relRead}</span>
                    </div>
                    <h3 className="line-clamp-2 text-[18px] font-bold leading-[1.35] text-[#111218] transition-colors group-hover:text-black/75">
                      {rel.blogTitle}
                    </h3>
                    {relExcerpt && (
                      <p className="line-clamp-2 text-[14px] font-normal leading-[22px] tracking-[0.5px] text-[#858792]">
                        {relExcerpt}
                      </p>
                    )}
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
