"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ServiceContentBlock } from "@/apollo/queries";
import { buildCdnUrl } from "@/lib/media";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HEADER_OFFSET = 112;

const LIST_ITEM_TINTS = [
  "from-[#f6f9ff] to-[#eef3fc]",
  "from-[#f5faf7] to-[#ecf5ef]",
  "from-[#fffaf3] to-[#fbf2e6]",
  "from-[#faf6fe] to-[#f2ebfa]",
];

const hasHtml = (val: string) => /<[a-z][\s\S]*>/i.test(val);
const isRichEmpty = (val: string) =>
  val.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, "").trim() === "";

const FALLBACK_TYPE_LABELS: Record<string, string> = {
  title: "Overview",
  description: "Overview",
  list: "Key Highlights",
  table: "Comparison",
  image: "Visual Showcase",
};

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
  const reduceMotion = useReducedMotion();

  const validBlocks = useMemo(
    () =>
      (blocks ?? []).filter((b): b is ServiceContentBlock => {
        if (!b || !b.type) return false;
        if (b.type === "title")
          return Boolean(b.title?.trim() || b.subTitle?.trim());
        if (b.type === "description")
          return Boolean(
            b.title?.trim() || (b.description && !isRichEmpty(b.description))
          );
        if (b.type === "list")
          return Boolean(
            b.title?.trim() || (b.listItems ?? []).some((i) => i?.trim())
          );
        if (b.type === "table")
          return Boolean(
            b.tableHtml?.trim() ||
              (b.tableHeaders ?? []).some((h) => h?.trim()) ||
              (b.tableRows ?? []).some((r) => (r ?? []).some((c) => c?.trim()))
          );
        if (b.type === "image") return Boolean(b.image?.trim());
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
          label: b.title?.trim() || b.subTitle?.trim() || "Section",
        });
      });
    } else {
      validBlocks.forEach((b, bIdx) => {
        const label =
          b.title?.trim() ||
          (b.type === "title" ? b.subTitle?.trim() : "") ||
          (b.type === "image" ? b.caption?.trim() : "") ||
          FALLBACK_TYPE_LABELS[b.type || ""] ||
          `Section ${bIdx + 1}`;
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

  useEffect(() => {
    if (navItems.length > 0 && !navItems.some((n) => n.id === activeId)) {
      setActiveId(navItems[0].id);
    }
  }, [navItems, activeId]);

  useEffect(() => {
    if (!showSidebar || navItems.length <= 1) return;
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      if (isClickScrollingRef.current) return;
      const triggerY = HEADER_OFFSET + 60;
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

    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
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

  const contentBody = (
    <div className="flex flex-col gap-6 md:gap-8">
      {validBlocks.map((block, idx) => {
        const key = block.id || `${block.type}-${idx}`;
        const anchorId = blockAnchorMap.get(idx);

        /* ── 1. TITLE BLOCK ───────────────────────────────────────────── */
        if (block.type === "title") {
          titleCounter += 1;
          const sectionNum = String(titleCounter).padStart(2, "0");

          return (
            <motion.div
              key={key}
              id={anchorId}
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="scroll-mt-[112px] pt-5 first:pt-0"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-[#e2dcd0] bg-white px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.08em] text-[#666666]">
                  {sectionNum}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-black/15 via-black/[0.06] to-transparent" />
              </div>

              {block.title?.trim() && (
                <h2 className="mt-3.5 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111] md:text-[36px]">
                  {block.title.trim()}
                </h2>
              )}

              {block.subTitle?.trim() && (
                <p className="font-serif-italic mt-1.5 text-[23px] font-normal leading-[1.25] text-[#3a3a3a] md:text-[30px]">
                  {block.subTitle.trim()}
                </p>
              )}
            </motion.div>
          );
        }

        /* ── 2. DESCRIPTION BLOCK ─────────────────────────────────────── */
        if (block.type === "description") {
          const desc = block.description?.trim() || "";
          const hasDesc = Boolean(desc && !isRichEmpty(desc));
          return (
            <motion.div
              key={key}
              id={anchorId}
              initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="scroll-mt-[112px] relative overflow-hidden rounded-[22px] border border-black/[0.06] bg-white/92 px-6 py-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] backdrop-blur-sm md:px-9 md:py-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#111111]/70 via-[#111111]/20 to-transparent"
              />

              {block.title?.trim() && (
                <h3 className="mb-3.5 text-[20px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111111] md:text-[23px]">
                  {block.title.trim()}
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
            </motion.div>
          );
        }

        /* ── 3. LIST BLOCK ────────────────────────────────────────────── */
        if (block.type === "list") {
          const items = (block.listItems ?? [])
            .map((i) => i?.trim())
            .filter((i): i is string => Boolean(i));
          const isNumbered = block.listStyle === "numbered";
          const useTwoColBullets =
            items.length >= 2 && items.every((item) => item.length <= 95);

          return (
            <motion.div
              key={key}
              id={anchorId}
              initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="scroll-mt-[112px] rounded-[22px] border border-black/[0.06] bg-white/92 px-6 py-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] backdrop-blur-sm md:px-9 md:py-8"
            >
              {block.title?.trim() && (
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-black/[0.06] pb-4">
                  <h3 className="text-[19px] font-bold leading-[1.3] tracking-[-0.01em] text-[#111111] md:text-[22px]">
                    {block.title.trim()}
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
            </motion.div>
          );
        }

        /* ── 4. TABLE BLOCK ───────────────────────────────────────────── */
        if (block.type === "table") {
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
            <motion.div
              key={key}
              id={anchorId}
              initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="scroll-mt-[112px] overflow-hidden rounded-[22px] border border-black/[0.07] bg-white p-5 shadow-[0_12px_36px_rgba(15,23,42,0.045)] md:p-8"
            >
              {block.title?.trim() && (
                <h3 className="mb-5 text-[19px] font-bold leading-[1.3] tracking-[-0.01em] text-[#111111] md:text-[22px]">
                  {block.title.trim()}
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
            </motion.div>
          );
        }

        /* ── 5. IMAGE BLOCK ───────────────────────────────────────────── */
        if (block.type === "image") {
          const imgUrl = buildCdnUrl(block.image);
          if (!imgUrl) return null;
          return (
            <motion.figure
              key={key}
              id={anchorId}
              initial={
                reduceMotion ? undefined : { opacity: 0, y: 20, scale: 0.985 }
              }
              whileInView={
                reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
              }
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="scroll-mt-[112px] group overflow-hidden rounded-[24px] border border-black/[0.07] bg-gradient-to-b from-white to-[#f7f7f9] p-3 shadow-[0_18px_48px_rgba(15,23,42,0.07)]"
            >
              <div className="overflow-hidden rounded-[16px] bg-[#f4f5f7]">
                <img
                  src={imgUrl}
                  alt={block.caption?.trim() || "Service showcase"}
                  loading="lazy"
                  className="max-h-[540px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
              {block.caption?.trim() && (
                <figcaption className="px-3 pb-1.5 pt-3.5 text-center text-[13.5px] font-medium text-[#666666]">
                  {block.caption.trim()}
                </figcaption>
              )}
            </motion.figure>
          );
        }

        return null;
      })}
    </div>
  );

  return (
    <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-2 md:px-10 md:pb-24">
      {showSidebar ? (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
          {/* Left Sticky Sidebar Navigation */}
          <aside className="sticky top-[84px] z-20 -mx-6 bg-white/90 px-6 py-3 backdrop-blur-md lg:top-[110px] lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <div className="lg:rounded-[18px] lg:border lg:border-black/[0.06] lg:bg-white/85 lg:p-4 lg:shadow-[0_8px_28px_rgba(15,23,42,0.04)] lg:backdrop-blur-md">
              <p className="mb-3 hidden px-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#888888] uppercase lg:block">
                On This Page
              </p>
              <nav
                aria-label="Service sections"
                className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-0.5 lg:overflow-visible"
              >
                {navItems.map((item, idx) => {
                  const active = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full px-3.5 py-2 text-left text-[13.5px] transition-all lg:w-full lg:rounded-none lg:border-l-2 lg:px-3.5 lg:py-2.5 lg:whitespace-normal ${
                        active
                          ? "bg-[#111111] font-semibold text-white lg:border-[#111111] lg:bg-[#111111]/[0.04] lg:text-[#111111]"
                          : "border border-black/10 bg-white/90 font-medium text-[#666970] hover:text-[#111111] lg:border-0 lg:border-l lg:border-black/[0.08] lg:bg-transparent lg:hover:bg-black/[0.02]"
                      }`}
                    >
                      <span
                        className={`text-[10.5px] font-bold tabular-nums ${
                          active
                            ? "text-white/75 lg:text-[#111111]"
                            : "text-[#9ca3af]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-[1.35]">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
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
