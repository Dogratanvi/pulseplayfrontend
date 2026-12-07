"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  useAllPublishedBlogs,
  useSingleBlogBySlug,
} from "@/apollo/actions";
import {
  buildCdnUrl,
  estimateReadTime,
  formatBlogDate,
  stripHtml,
} from "@/lib/media";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

function normalizeArticleHtml(rawHtml: string): string {
  const trimmed = rawHtml.trim();
  if (!trimmed) return "";

  if (trimmed.startsWith("[") || trimmed.startsWith('"')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed
          .filter((item): item is string => typeof item === "string")
          .join("\n");
      }
      if (typeof parsed === "string") {
        return parsed;
      }
    } catch {
      // Fall through if not valid JSON
    }
  }

  return trimmed;
}

function processArticleHtml(rawHtml: string): {
  html: string;
  toc: TocItem[];
} {
  const normalized = normalizeArticleHtml(rawHtml);
  if (!normalized) return { html: "", toc: [] };
  const toc: TocItem[] = [];
  let counter = 0;

  const html = normalized.replace(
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
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const post = data?.getSingleBlogSlug ?? null;

  const rawBody =
    post?.blogDescriptionHtml?.trim() || post?.blogDescription?.trim() || "";

  const { html: processedHtml, toc } = useMemo(
    () => processArticleHtml(rawBody),
    [rawBody]
  );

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
      <div className="mx-auto flex min-h-[60vh] max-w-[1520px] items-center justify-center px-6">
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
  const dateLabel = formatBlogDate(post.createdAt);
  const readTime = estimateReadTime(rawBody);
  const shareUrl =
    typeof window !== "undefined" ? encodeURIComponent(window.location.href) : "";
  const shareTitle = encodeURIComponent(post.blogTitle || "");

  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="relative mx-auto max-w-[1120px] px-6 pb-12 pt-12 md:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-0 size-[340px] rounded-full bg-[#ece7ff]/50 blur-3xl"
        />

        <div className="relative">
          <h1 className="max-w-[820px] text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] md:text-[42px]">
            {post.blogTitle}
          </h1>

          {post.blogSubTitle && (
            <p className="mt-4 max-w-[760px] text-[14px] leading-[1.6] text-[#6f6f6f] md:text-[15px]">
              {post.blogSubTitle}
            </p>
          )}

          {coverImg && (
            <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#f4f4f4] shadow-xs">
              <img
                src={coverImg}
                alt={post.blogTitle || "Blog cover"}
                className="size-full object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* 3-column Editorial Body */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[220px_minmax(0,1fr)_240px]">
          {/* Left Sticky Sidebar: Author + TOC + Date */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28">
            <div>
              <span className="text-[11px] font-medium text-[#888888]">
                Written by
              </span>
              {authors.length > 0 && (
                <div className="mt-2.5 flex -space-x-2">
                  {authors.map((a, idx) =>
                    a.avatar ? (
                      <img
                        key={`${a.name}-${idx}`}
                        src={a.avatar}
                        alt={a.name}
                        className="size-8 rounded-full border-2 border-white object-cover object-top"
                      />
                    ) : (
                      <span
                        key={`${a.name}-${idx}`}
                        className="flex size-8 items-center justify-center rounded-full border-2 border-white bg-[#111111] text-[11px] font-semibold text-white"
                      >
                        {a.name.charAt(0)}
                      </span>
                    )
                  )}
                </div>
              )}
              <p className="mt-2 text-[12px] font-semibold text-[#111111]">
                {formatAuthorNames(authors.map((a) => a.name))}
              </p>
            </div>

            {toc.length > 0 && (
              <div className="border-t border-black/[0.08] pt-5">
                <span className="text-[11px] font-semibold text-[#111111]">
                  In this article
                </span>
                <nav className="mt-3 flex flex-col gap-2 border-l border-black/[0.08] pl-3">
                  {toc.map((item) => {
                    const isActive = activeHeadingId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setActiveHeadingId(item.id)}
                        className={`text-[12px] leading-[1.4] transition-colors ${
                          item.level === 3 ? "pl-2" : ""
                        } ${
                          isActive
                            ? "font-semibold text-[#111111]"
                            : "text-[#777777] hover:text-[#111111]"
                        }`}
                      >
                        {item.text}
                      </a>
                    );
                  })}
                </nav>
              </div>
            )}

            <div className="border-t border-black/[0.08] pt-4 text-[11px] text-[#888888]">
              {dateLabel && <span>{dateLabel}</span>}
              {dateLabel && <span> · </span>}
              <span>{readTime}</span>
            </div>
          </aside>

          {/* Center Article Content */}
          <article className="min-w-0">
            {processedHtml ? (
              <div
                className="blog-content text-[15px] leading-[1.75] text-[#3a3a3a] [&_a]:font-medium [&_a]:text-[#111111] [&_a]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[#e27a53] [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:scroll-mt-28 [&_h2]:text-[24px] [&_h2]:font-bold [&_h2]:leading-[1.25] [&_h2]:text-[#111111] [&_h3]:mb-3 [&_h3]:mt-7 [&_h3]:scroll-mt-28 [&_h3]:text-[19px] [&_h3]:font-semibold [&_h3]:text-[#111111] [&_img]:my-6 [&_img]:rounded-[16px] [&_li]:mb-2 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-5 [&_strong]:font-semibold [&_strong]:text-[#111111] [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
            ) : (
              <p className="text-[15px] text-[#6f6f6f]">
                No article body content available.
              </p>
            )}
          </article>

          {/* Right Sticky Sidebar: Listen + Share + Quick Links */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="rounded-[14px] border border-black/[0.08] bg-white p-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleListen}
                  aria-label={
                    isSpeaking ? "Stop listening" : "Listen to this post"
                  }
                  className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f4f4f4] text-[12px] text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  {isSpeaking ? "■" : "▶"}
                </button>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[#111111]">
                    {isSpeaking ? "Listening..." : "Listen to this post"}
                  </p>
                  <p className="text-[11px] text-[#888888]">{readTime}</p>
                </div>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-medium text-[#888888]">
                Share
              </span>
              <div className="mt-2.5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Copy link"
                  aria-label="Copy article link"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[12px] text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  {copied ? "✓" : "🔗"}
                </button>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                  className="flex size-9 items-center justify-center rounded-full border border-black/10 bg-white text-[12px] font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  in
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on X"
                  className="flex size-9 items-center justify-center rounded-full border border-black/10 bg-white text-[12px] font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  𝕏
                </a>
              </div>
            </div>

            <div className="flex flex-col border-t border-black/[0.08] pt-3">
              <Link
                href="/#contact"
                className="flex items-center justify-between border-b border-black/[0.06] py-3 text-[12px] font-semibold text-[#111111] transition hover:text-black/70"
              >
                <span>Schedule a demo</span>
                <span>↗</span>
              </Link>
              <Link
                href="/"
                className="flex items-center justify-between py-3 text-[12px] font-semibold text-[#111111] transition hover:text-black/70"
              >
                <span>Explore PulsePlay Digital</span>
                <span>↗</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Blogs */}
      {relatedBlogs.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-20">
          <h2 className="mb-10 text-center text-[32px] font-bold text-[#111111] md:text-[38px]">
            Related{" "}
            <span className="font-serif-italic font-normal">Blogs</span>
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedBlogs.map((rel) => {
              const relImg = buildCdnUrl(rel.blogAvatar);
              const relCategory =
                rel.category?.[0]?.label?.trim() || "Insights";
              const relDate = formatBlogDate(rel.createdAt);
              const relRead = estimateReadTime(
                rel.blogDescriptionHtml || rel.blogDescription
              );
              const relExcerpt =
                rel.blogSubTitle?.trim() || stripHtml(rel.blogDescription);

              return (
                <Link
                  key={rel.id}
                  href={`/blogs/${rel.slug}`}
                  className="group flex flex-col rounded-[18px] border border-black/[0.06] bg-white p-3.5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#f4f4f4]">
                    {relImg && (
                      <img
                        src={relImg}
                        alt={rel.blogTitle || "Related blog"}
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-medium text-[#111111] shadow-xs">
                      {relCategory}
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-1 flex-col px-1 pb-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#888888]">
                      {relDate && <span>{relDate}</span>}
                      {relDate && <span className="text-[#e27a53]">•</span>}
                      <span>{relRead}</span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-[1.35] text-[#111111]">
                      {rel.blogTitle}
                    </h3>
                    {relExcerpt && (
                      <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.55] text-[#6f6f6f]">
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

      {/* Bottom CTA */}
      <section className="mx-auto max-w-[900px] px-6 pb-20 pt-6 text-center">
        <h2 className="text-[#111111]">
          <span className="block text-[30px] font-bold leading-[1.15] md:text-[38px]">
            Ready to Make Your Next Move?
          </span>
          <span className="font-serif-italic mt-1 block text-[30px] font-normal leading-[1.15] md:text-[38px]">
            Let&apos;s make it meaningful.
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-[560px] text-[14px] leading-[1.6] text-[#6f6f6f]">
          Have an ambitious idea, a business challenge, or a vision for
          what&apos;s next? Let&apos;s bring the right strategy, creativity,
          technology, and AI together to turn it into reality.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/#contact"
            className="rounded-full bg-[#111111] px-6 py-3 text-[13px] font-medium text-white shadow-sm transition hover:bg-black/85"
          >
            Book a Strategy Call
          </Link>
          <span className="font-serif-italic text-[14px] text-[#6f6f6f]">
            30 minutes. No pressure. Just possibilities.
          </span>
        </div>
      </section>
    </div>
  );
}

