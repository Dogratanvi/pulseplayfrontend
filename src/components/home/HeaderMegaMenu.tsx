"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ActionPill } from "./ActionPill";
import { FaArrowRight } from "@/components/shared/FaArrow";
import {
  ABOUT_MENU_ITEMS,
  AI_MENU_ITEMS,
  RESOURCE_MENU_ITEMS,
  TOP_NAV_ITEMS,
  type NavMenuKey,
  type ProductMenuItem,
  type ServiceCategoryGroup,
  type SimpleMenuItem,
} from "./headerMenuData";

const SERVICE_DIRECTORY_COLUMNS: string[][] = [
  ["seo", "content-marketing"],
  ["creative-branding", "ai-video-production"],
  ["website-design-dev", "social-media-marketing"],
  ["strategy-data", "technology-crm-martech", "performance-marketing"],
];

const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const HOVER_SPRING = { type: "spring" as const, stiffness: 480, damping: 34 };
const PANEL_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 28,
  mass: 0.8,
};

function HoverArrow() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="relative z-10 size-3.5 shrink-0 -translate-x-1.5 text-[#9a9a9a] opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:text-[#111111] group-hover:opacity-100"
    >
      <path
        d="M3 7h8m0 0L7.75 3.75M11 7l-3.25 3.25"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VerticalProductsList({
  products,
  onClose,
}: {
  products: ProductMenuItem[];
  onClose: () => void;
}) {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <ul
      onMouseLeave={() => setHoveredTitle(null)}
      className="divide-y divide-black/[0.05] overflow-hidden rounded-[18px] border border-black/[0.07] bg-white shadow-[0_24px_56px_-14px_rgba(17,17,17,0.14),0_4px_12px_-4px_rgba(17,17,17,0.05)]"
    >
      {products.map((product, idx) => {
        const isHovered = hoveredTitle === product.title;
        return (
          <motion.li
            key={product.title}
            initial={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.22,
              delay: reduceMotion ? 0 : idx * 0.035,
              ease: SMOOTH_EASE,
            }}
            onMouseEnter={() => setHoveredTitle(product.title)}
            className="relative"
          >
            {isHovered && (
              <motion.span
                layoutId="dropdown-hover-row"
                transition={reduceMotion ? { duration: 0 } : HOVER_SPRING}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#f6f6f8]"
              />
            )}
            <Link
              href={product.href}
              onClick={onClose}
              className="group relative z-10 flex items-center justify-between gap-3 px-5 py-3.5"
            >
              <div className="min-w-0 transition-transform duration-200 ease-out group-hover:translate-x-1">
                <span className="block text-[14.5px] font-semibold leading-[20px] text-[#111111]">
                  {product.title}
                </span>
                <span className="mt-0.5 line-clamp-1 text-[12.5px] font-normal leading-[18px] text-[#6f6f6f]">
                  {product.subtitle}
                </span>
              </div>
              <HoverArrow />
            </Link>
          </motion.li>
        );
      })}
    </ul>
  );
}

function SimpleDropdownList({
  items,
  onClose,
}: {
  items: SimpleMenuItem[];
  onClose: () => void;
}) {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <ul
      onMouseLeave={() => setHoveredLabel(null)}
      className="divide-y divide-black/[0.05] overflow-hidden rounded-[18px] border border-black/[0.07] bg-white shadow-[0_24px_56px_-14px_rgba(17,17,17,0.14),0_4px_12px_-4px_rgba(17,17,17,0.05)]"
    >
      {items.map((item, idx) => {
        const isHovered = hoveredLabel === item.label;
        const inner = (
          <>
            <span className="relative z-10 text-[14.5px] font-medium leading-[20px] text-[#2b2b2b] transition-all duration-200 ease-out group-hover:translate-x-1 group-hover:text-[#111111]">
              {item.label}
            </span>
            <HoverArrow />
          </>
        );

        return (
          <motion.li
            key={item.label}
            initial={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.22,
              delay: reduceMotion ? 0 : idx * 0.03,
              ease: SMOOTH_EASE,
            }}
            onMouseEnter={() => setHoveredLabel(item.label)}
            className="relative"
          >
            {isHovered && (
              <motion.span
                layoutId="dropdown-hover-row"
                transition={reduceMotion ? { duration: 0 } : HOVER_SPRING}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#f6f6f8]"
              />
            )}
            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group relative z-10 flex items-center justify-between gap-3 px-5 py-3.5"
              >
                {inner}
              </a>
            ) : (
              <Link
                href={item.href}
                onClick={onClose}
                className="group relative z-10 flex items-center justify-between gap-3 px-5 py-3.5"
              >
                {inner}
              </Link>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}

export function AnchoredDropdown({
  menuKey,
  aiItems = AI_MENU_ITEMS,
  serviceCategories = [],
  services,
  products,
  onClose,
}: {
  menuKey: NavMenuKey;
  aiItems?: SimpleMenuItem[];
  serviceCategories?: ServiceCategoryGroup[];
  services: SimpleMenuItem[];
  products: ProductMenuItem[];
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const hasDynamicServiceCategories = serviceCategories.length > 0;

  const widthClass =
    menuKey === "products"
      ? "w-[350px]"
      : menuKey === "services"
        ? hasDynamicServiceCategories
          ? "w-[560px] lg:w-[680px]"
          : "w-[290px]"
        : menuKey === "ai"
          ? "w-[310px]"
          : "w-[230px]";

  const alignClass =
    menuKey === "resources"
      ? "right-0"
      : menuKey === "services" && hasDynamicServiceCategories
        ? "left-1/2 -translate-x-1/2"
        : "left-0";

  return (
    <motion.div
      style={{ transformOrigin: "top center" }}
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -12, scale: 0.96, filter: "blur(4px)" }
      }
      animate={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      }
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -6, scale: 0.98, filter: "blur(2px)" }
      }
      transition={reduceMotion ? { duration: 0.1 } : PANEL_SPRING}
      className={`absolute ${alignClass} top-full z-50 pt-3 ${widthClass}`}
    >
      {menuKey === "ai" && (
        <SimpleDropdownList items={aiItems} onClose={onClose} />
      )}
      {menuKey === "services" &&
        (hasDynamicServiceCategories ? (
          <div className="overflow-hidden rounded-[20px] border border-black/[0.07] bg-white shadow-[0_24px_56px_-14px_rgba(17,17,17,0.14),0_4px_12px_-4px_rgba(17,17,17,0.05)]">
            <div className="grid grid-cols-1 gap-3 bg-gradient-to-br from-white via-white to-[#faf6f1]/70 p-4 sm:grid-cols-2">
              {serviceCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex flex-col rounded-[14px] border border-black/[0.05] bg-white/90 p-3.5 transition-colors hover:border-black/[0.12] hover:bg-[#faf8f6]"
                >
                  <Link
                    href={cat.href}
                    onClick={onClose}
                    className="group flex items-center justify-between gap-2 text-[14px] font-semibold leading-[20px] text-[#111111]"
                  >
                    <span>{cat.title}</span>
                    <HoverArrow />
                  </Link>
                  {cat.items.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {cat.items.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={onClose}
                            className="inline-flex rounded-full border border-black/[0.07] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#555555] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-black/[0.06] bg-[#faf8f6] px-5 py-3">
              <span className="text-[12px] text-[#6f6f6f]">
                End-to-end digital, creative &amp; AI solutions
              </span>
              <Link
                href="/services"
                onClick={onClose}
                className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111111] transition-opacity hover:opacity-75"
              >
                <span>Explore Services</span>
                <FaArrowRight className="size-3" />
              </Link>
            </div>
          </div>
        ) : (
          <SimpleDropdownList items={services} onClose={onClose} />
        ))}
      {menuKey === "products" && (
        <VerticalProductsList products={products} onClose={onClose} />
      )}
      {menuKey === "about" && (
        <SimpleDropdownList items={ABOUT_MENU_ITEMS} onClose={onClose} />
      )}
      {menuKey === "resources" && (
        <SimpleDropdownList items={RESOURCE_MENU_ITEMS} onClose={onClose} />
      )}
    </motion.div>
  );
}

export function ServicesMegaMenu({
  open,
  categories,
  loading = false,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: {
  open: boolean;
  categories: ServiceCategoryGroup[];
  loading?: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const colClass =
    categories.length <= 2
      ? "grid-cols-1 sm:grid-cols-2"
      : categories.length === 3
        ? "grid-cols-2 lg:grid-cols-3"
        : "grid-cols-2 lg:grid-cols-4";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="services-mega-menu"
          style={{ transformOrigin: "top center" }}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -12, scale: 0.985, filter: "blur(4px)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          }
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -6, scale: 0.99, filter: "blur(2px)" }
          }
          transition={reduceMotion ? { duration: 0.1 } : PANEL_SPRING}
          className="pointer-events-none absolute inset-x-0 top-full z-50 hidden justify-center px-4 md:flex"
        >
          <div
            onMouseEnter={onMouseEnter}
            onMouseLeave={() => {
              setHoveredKey(null);
              onMouseLeave();
            }}
            className="pointer-events-auto w-full max-w-[1160px] pt-2"
          >
            <div
              role="region"
              aria-label="Services menu"
              className="w-full overflow-hidden rounded-[20px] border border-black/[0.08] bg-white shadow-[0_32px_80px_-20px_rgba(17,17,17,0.18),0_6px_20px_-6px_rgba(17,17,17,0.06)]"
            >
            <div
              onMouseLeave={() => setHoveredKey(null)}
              className={`grid max-h-[70vh] overflow-y-auto ${categories.length === 0 && loading
                ? "grid-cols-2 lg:grid-cols-4"
                : colClass
                } gap-x-4 gap-y-3.5 bg-white px-4 py-3.5`}
            >
              {categories.length === 0 && loading ? (
                Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="flex animate-pulse flex-col gap-2.5">
                    <div className="h-4 w-36 rounded bg-black/[0.08]" />
                    <div className="h-px w-full bg-black/[0.06]" />
                    <div className="h-3.5 w-28 rounded bg-black/[0.05]" />
                    <div className="h-3.5 w-24 rounded bg-black/[0.05]" />
                  </div>
                ))
              ) : categories.length === 0 ? (
                <p className="col-span-full py-4 text-center text-[13.5px] text-[#6f6f6f]">
                  No services available right now.
                </p>
              ) : (
                categories.map((cat, colIdx) => (
                  <motion.div
                    key={cat.id}
                    initial={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: reduceMotion ? 0 : Math.min(colIdx, 7) * 0.03,
                      ease: SMOOTH_EASE,
                    }}
                    className="flex flex-col"
                  >
                    <Link
                      href={cat.href}
                      onClick={onClose}
                      className="group flex min-h-[38px] items-start justify-between gap-2 border-b border-black/[0.08] pb-1.5 text-[14px] font-bold leading-[18px] tracking-[-0.01em] text-[#111111] transition-colors hover:text-[#3f3568]"
                    >
                      <span className="line-clamp-2">
                        {cat.title.includes("Digital, Technology & Growth Services") ? (
                          <>
                            <span className="block">Digital, Technology &amp;</span>
                            <span className="block">Growth Services</span>
                          </>
                        ) : cat.title.includes("Creative Design, Story Telling & Video Production") ? (
                          <>
                            <span className="block">Creative Design, Story Telling &amp;</span>
                            <span className="block">Video Production</span>
                          </>
                        ) : (
                          cat.title
                        )}
                      </span>
                      <HoverArrow />
                    </Link>

                    {cat.items.length > 0 ? (
                      <ul className="mt-1.5 flex flex-col gap-0">
                        {cat.items.map((item) => {
                          const itemKey = `${cat.id}:${item.href}`;
                          const isHovered = hoveredKey === itemKey;
                          return (
                            <li
                              key={item.href}
                              onMouseEnter={() => setHoveredKey(itemKey)}
                              className="relative -mx-1.5"
                            >
                              {isHovered && (
                                <motion.span
                                  layoutId="services-hover-pill"
                                  transition={
                                    reduceMotion
                                      ? { duration: 0 }
                                      : HOVER_SPRING
                                  }
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 rounded-[7px] bg-[#f6f3ee]"
                                />
                              )}
                              <Link
                                href={item.href}
                                onClick={onClose}
                                className="group relative z-10 flex items-center justify-between gap-1.5 px-1.5 py-[3px] text-[13px] font-medium leading-[17.5px] text-[#555860] transition-colors duration-150 hover:text-[#111111]"
                              >
                                <span className="transition-transform duration-200 ease-out group-hover:translate-x-0.5">
                                  {item.label}
                                </span>
                                <HoverArrow />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <Link
                        href={cat.href}
                        onClick={onClose}
                        className="group mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#757882] transition-colors hover:text-[#111111]"
                      >
                        <span>View overview</span>
                        <FaArrowRight className="size-3" />
                      </Link>
                    )}
                  </motion.div>
                ))
              )}
            </div>

            <div className="flex items-center justify-end border-t border-black/[0.06] bg-[#faf7f2] px-4 py-2.5">
              <Link
                href="/services"
                onClick={onClose}
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-black/85"
              >
                <span>Explore Services</span>
                <FaArrowRight className="size-3" />
              </Link>
            </div>
          </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AiMegaMenu({
  open,
  items,
  loading = false,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: {
  open: boolean;
  items: SimpleMenuItem[];
  loading?: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}) {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="ai-mega-menu"
          style={{ transformOrigin: "top center" }}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -12, scale: 0.985, filter: "blur(4px)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          }
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -6, scale: 0.99, filter: "blur(2px)" }
          }
          transition={reduceMotion ? { duration: 0.1 } : PANEL_SPRING}
          className="pointer-events-none absolute inset-x-0 top-full z-50 hidden justify-center px-6 md:flex"
        >
          <div
            onMouseEnter={onMouseEnter}
            onMouseLeave={() => {
              setHoveredLabel(null);
              onMouseLeave();
            }}
            className="pointer-events-auto w-full max-w-[980px] pt-3"
          >
            <div
              role="region"
              aria-label="AI Services menu"
              className="w-full overflow-hidden rounded-[22px] border border-black/[0.08] bg-white shadow-[0_32px_80px_-20px_rgba(17,17,17,0.18),0_6px_20px_-6px_rgba(17,17,17,0.06)]"
            >
            <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr]">
              {/* Left Editorial Panel matching ProductsMegaMenu */}
              <div className="flex flex-col justify-between border-b border-black/[0.06] bg-[#faf7f2] p-7 lg:border-b-0 lg:border-r">
                <div>
                  <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111111]">
                    AI Services
                    <span className="font-serif-italic mt-0.5 block text-[23px] font-normal text-[#222222]">
                      Built for the Agentic Era.
                    </span>
                  </h3>
                  <p className="mt-3 text-[13px] leading-[20px] text-[#5c5f66]">
                    Intelligent automation, AI agents, and custom copilots
                    designed to transform workflows and scale your business.
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/ai"
                    onClick={onClose}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-black/85"
                  >
                    <span>Explore AI Services</span>
                    <FaArrowRight className="size-3" />
                  </Link>
                </div>
              </div>

              {/* Right Dynamic AI Services Grid */}
              <div
                onMouseLeave={() => setHoveredLabel(null)}
                className="grid max-h-[66vh] grid-cols-1 gap-2 overflow-y-auto bg-white p-5 sm:grid-cols-2"
              >
                {items.length === 0 && loading ? (
                  Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex animate-pulse items-start gap-3.5 rounded-[14px] p-3.5"
                    >
                      <div className="flex-1 space-y-2">
                        <div className="h-4 w-36 rounded bg-black/[0.08]" />
                        <div className="h-3 w-full rounded bg-black/[0.05]" />
                      </div>
                    </div>
                  ))
                ) : items.length === 0 ? (
                  <p className="col-span-full py-6 text-center text-[13.5px] text-[#6f6f6f]">
                    No AI services available right now.
                  </p>
                ) : (
                  items.map((item, idx) => {
                    const isHovered = hoveredLabel === item.label;
                    return (
                      <motion.div
                        key={`${item.href}-${idx}`}
                        initial={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.22,
                          delay: reduceMotion ? 0 : Math.min(idx, 7) * 0.03,
                          ease: SMOOTH_EASE,
                        }}
                        onMouseEnter={() => setHoveredLabel(item.label)}
                        className="relative"
                      >
                        {isHovered && (
                          <motion.span
                            layoutId="ai-hover-card"
                            transition={
                              reduceMotion ? { duration: 0 } : HOVER_SPRING
                            }
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[14px] bg-[#f6f3ee]"
                          />
                        )}
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="group relative z-10 flex items-start gap-3.5 rounded-[14px] p-3.5"
                        >
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-black/[0.06] bg-[#faf7f2] text-[12px] font-bold text-[#111111] shadow-2xs">
                            {String(idx + 1).padStart(2, "0")}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate text-[14px] font-bold leading-[19px] text-[#111111]">
                                {item.label}
                              </span>
                              <HoverArrow />
                            </div>
                            {item.description && (
                              <span className="mt-1 line-clamp-2 text-[12px] leading-[17px] text-[#6f6f6f]">
                                {item.description}
                              </span>
                            )}
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProductsMegaMenu({
  open,
  products,
  loading = false,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: {
  open: boolean;
  products: ProductMenuItem[];
  loading?: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}) {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="products-mega-menu"
          style={{ transformOrigin: "top center" }}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -12, scale: 0.985, filter: "blur(4px)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          }
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -6, scale: 0.99, filter: "blur(2px)" }
          }
          transition={reduceMotion ? { duration: 0.1 } : PANEL_SPRING}
          className="pointer-events-none absolute inset-x-0 top-full z-50 hidden justify-center px-6 md:flex"
        >
          <div
            onMouseEnter={onMouseEnter}
            onMouseLeave={() => {
              setHoveredTitle(null);
              onMouseLeave();
            }}
            className="pointer-events-auto w-full max-w-[980px] pt-3"
          >
            <div
              role="region"
              aria-label="Products menu"
              className="w-full overflow-hidden rounded-[22px] border border-black/[0.08] bg-white shadow-[0_32px_80px_-20px_rgba(17,17,17,0.18),0_6px_20px_-6px_rgba(17,17,17,0.06)]"
            >
            <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr]">
              {/* Left Editorial Panel */}
              <div className="flex flex-col justify-between border-b border-black/[0.06] bg-[#faf7f2] p-7 lg:border-b-0 lg:border-r">
                <div>
                  <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#111111]">
                    Delivering Products,
                    <span className="font-serif-italic mt-0.5 block text-[23px] font-normal text-[#222222]">
                      For an Intelligent World.
                    </span>
                  </h3>
                  <p className="mt-3 text-[13px] leading-[20px] text-[#5c5f66]">
                    AI-powered platforms and digital products engineered for
                    modern communities, events, and enterprises.
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-black/85"
                  >
                    <span>Explore Products</span>
                    <FaArrowRight className="size-3" />
                  </Link>
                </div>
              </div>

              {/* Right Dynamic Products Grid */}
              <div
                onMouseLeave={() => setHoveredTitle(null)}
                className="grid max-h-[66vh] grid-cols-1 gap-2 overflow-y-auto bg-white p-5 sm:grid-cols-2"
              >
                {products.length === 0 && loading ? (
                  Array.from({ length: 4 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex animate-pulse items-start gap-3.5 rounded-[14px] p-3.5"
                    >
                      <div className="size-11 shrink-0 rounded-[10px] bg-black/[0.07]" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 w-32 rounded bg-black/[0.08]" />
                        <div className="h-3 w-full rounded bg-black/[0.05]" />
                      </div>
                    </div>
                  ))
                ) : products.length === 0 ? (
                  <p className="col-span-full py-6 text-center text-[13.5px] text-[#6f6f6f]">
                    No products available right now.
                  </p>
                ) : (
                  products.map((product, idx) => {
                    const isHovered = hoveredTitle === product.title;
                    return (
                      <motion.div
                        key={`${product.href}-${idx}`}
                        initial={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.22,
                          delay: reduceMotion ? 0 : Math.min(idx, 7) * 0.03,
                          ease: SMOOTH_EASE,
                        }}
                        onMouseEnter={() => setHoveredTitle(product.title)}
                        className="relative"
                      >
                        {isHovered && (
                          <motion.span
                            layoutId="products-hover-card"
                            transition={
                              reduceMotion ? { duration: 0 } : HOVER_SPRING
                            }
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[14px] bg-[#f6f3ee]"
                          />
                        )}
                        <Link
                          href={product.href}
                          onClick={onClose}
                          className="group relative z-10 flex items-start gap-3.5 rounded-[14px] p-3.5"
                        >
                          {product.image && (
                            <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-black/[0.06] bg-white shadow-2xs">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="size-full object-cover"
                              />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate text-[14px] font-bold leading-[19px] text-[#111111]">
                                {product.title}
                              </span>
                              <HoverArrow />
                            </div>
                            <p className="mt-1 line-clamp-2 text-[12.5px] leading-[18px] text-[#666970]">
                              {product.subtitle}
                            </p>
                            {product.tag && (
                              <span className="mt-2 inline-block rounded-full border border-black/[0.07] bg-white px-2 py-0.5 text-[10.5px] font-medium text-[#555555]">
                                {product.tag}
                              </span>
                            )}
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SmoothAccordionBody({
  isOpen,
  children,
}: {
  isOpen: boolean;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { height: 0, opacity: 0, y: -4 }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { height: "auto", opacity: 1, y: 0 }
          }
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { height: 0, opacity: 0, y: -4 }
          }
          transition={{
            height: { duration: reduceMotion ? 0 : 0.3, ease: SMOOTH_EASE },
            opacity: { duration: reduceMotion ? 0.1 : 0.24, ease: "easeOut" },
            y: { duration: reduceMotion ? 0 : 0.26, ease: SMOOTH_EASE },
          }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface MobileNavDrawerProps {
  open: boolean;
  aiItems?: SimpleMenuItem[];
  serviceCategories?: ServiceCategoryGroup[];
  services: SimpleMenuItem[];
  products: ProductMenuItem[];
  onClose: () => void;
}

export function MobileNavDrawer({
  open,
  aiItems = AI_MENU_ITEMS,
  serviceCategories = [],
  services,
  products,
  onClose,
}: MobileNavDrawerProps) {
  const [openSection, setOpenSection] = useState<NavMenuKey | null>(null);
  const reduceMotion = useReducedMotion();

  const toggleSection = (key: NavMenuKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-nav-drawer"
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -18, filter: "blur(4px)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -12, filter: "blur(2px)" }
          }
          transition={
            reduceMotion
              ? { duration: 0.12 }
              : { type: "spring", stiffness: 340, damping: 30 }
          }
          className="fixed inset-x-0 bottom-0 top-[71px] z-40 overflow-y-auto border-t border-black/[0.06] bg-white px-5 pb-10 pt-4 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-lg flex-col divide-y divide-black/[0.06]"
          >
            {TOP_NAV_ITEMS.map((nav, idx) => {
              if (nav.isDirectLink) {
                return (
                  <motion.div
                    key={nav.key}
                    initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.26,
                      delay: reduceMotion ? 0 : idx * 0.045,
                      ease: SMOOTH_EASE,
                    }}
                    className="py-1"
                  >
                    <Link
                      href={nav.href}
                      onClick={onClose}
                      className="flex w-full items-center justify-between py-3 text-left text-[16px] font-semibold text-[#111111]"
                    >
                      <span>{nav.label}</span>
                    </Link>
                  </motion.div>
                );
              }
              const isOpen = openSection === nav.key;
              return (
                <motion.div
                  key={nav.key}
                  initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.26,
                    delay: reduceMotion ? 0 : idx * 0.045,
                    ease: SMOOTH_EASE,
                  }}
                  className="py-1"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleSection(nav.key)}
                    className="flex w-full items-center justify-between py-3 text-left text-[16px] font-semibold text-[#111111]"
                  >
                    <span>{nav.label}</span>
                    <svg
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className={`size-4 text-[#555555] transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""
                        }`}
                    >
                      <path
                        d="M3.5 5.25L7 8.75l3.5-3.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <SmoothAccordionBody isOpen={isOpen}>
                    <div className="pb-3 pl-2">
                      {nav.key === "ai" && (
                        <ul className="divide-y divide-black/[0.05]">
                          {aiItems.map((item, itemIdx) => (
                            <motion.li
                              key={item.label}
                              initial={
                                reduceMotion ? undefined : { opacity: 0, x: -6 }
                              }
                              animate={
                                reduceMotion ? undefined : { opacity: 1, x: 0 }
                              }
                              transition={{
                                duration: 0.2,
                                delay: reduceMotion ? 0 : itemIdx * 0.025,
                                ease: SMOOTH_EASE,
                              }}
                            >
                              <Link
                                href={item.href}
                                onClick={onClose}
                                className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
                              >
                                <span>{item.label}</span>
                                <HoverArrow />
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                      )}

                      {nav.key === "services" &&
                        (serviceCategories.length > 0 ? (
                          <div className="flex flex-col divide-y divide-black/[0.06]">
                            {serviceCategories.map((cat) => (
                              <div key={cat.id} className="py-2.5">
                                <Link
                                  href={cat.href}
                                  onClick={onClose}
                                  className="group flex items-center justify-between py-1.5 text-[14px] font-semibold text-[#111111] transition-colors hover:text-[#3f3568]"
                                >
                                  <span>{cat.title}</span>
                                  <HoverArrow />
                                </Link>
                                {cat.items.length > 0 && (
                                  <ul className="mt-0.5 divide-y divide-black/[0.05] pl-3">
                                    {cat.items.map((sub) => (
                                      <li key={sub.href}>
                                        <Link
                                          href={sub.href}
                                          onClick={onClose}
                                          className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
                                        >
                                          <span>{sub.label}</span>
                                          <HoverArrow />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                            <div className="pt-3">
                              <Link
                                href="/services"
                                onClick={onClose}
                                className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111111]"
                              >
                                <span>Explore Services</span>
                                <FaArrowRight className="size-3" />
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <ul className="divide-y divide-black/[0.05]">
                            {services.map((item, sIdx) => (
                              <motion.li
                                key={item.label}
                                initial={
                                  reduceMotion ? undefined : { opacity: 0, x: -6 }
                                }
                                animate={
                                  reduceMotion ? undefined : { opacity: 1, x: 0 }
                                }
                                transition={{
                                  duration: 0.2,
                                  delay: reduceMotion ? 0 : sIdx * 0.025,
                                  ease: SMOOTH_EASE,
                                }}
                              >
                                <Link
                                  href={item.href}
                                  onClick={onClose}
                                  className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
                                >
                                  <span>{item.label}</span>
                                  <HoverArrow />
                                </Link>
                              </motion.li>
                            ))}
                          </ul>
                        ))}

                      {nav.key === "products" && (
                        <ul className="divide-y divide-black/[0.05]">
                          {products.map((product, pIdx) => (
                            <motion.li
                              key={product.title}
                              initial={
                                reduceMotion ? undefined : { opacity: 0, x: -6 }
                              }
                              animate={
                                reduceMotion ? undefined : { opacity: 1, x: 0 }
                              }
                              transition={{
                                duration: 0.2,
                                delay: reduceMotion ? 0 : pIdx * 0.03,
                                ease: SMOOTH_EASE,
                              }}
                            >
                              <Link
                                href={product.href}
                                onClick={onClose}
                                className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
                              >
                                <span>{product.title}</span>
                                <HoverArrow />
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                      )}

                      {nav.key === "about" && (
                        <ul className="divide-y divide-black/[0.05]">
                          {ABOUT_MENU_ITEMS.map((item, aIdx) => (
                            <motion.li
                              key={item.label}
                              initial={
                                reduceMotion ? undefined : { opacity: 0, x: -6 }
                              }
                              animate={
                                reduceMotion ? undefined : { opacity: 1, x: 0 }
                              }
                              transition={{
                                duration: 0.2,
                                delay: reduceMotion ? 0 : aIdx * 0.03,
                                ease: SMOOTH_EASE,
                              }}
                            >
                              <Link
                                href={item.href}
                                onClick={onClose}
                                className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
                              >
                                <span>{item.label}</span>
                                <HoverArrow />
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                      )}

                      {nav.key === "resources" && (
                        <ul className="divide-y divide-black/[0.05]">
                          {RESOURCE_MENU_ITEMS.map((item, rIdx) => (
                            <motion.li
                              key={item.label}
                              initial={
                                reduceMotion ? undefined : { opacity: 0, x: -6 }
                              }
                              animate={
                                reduceMotion ? undefined : { opacity: 1, x: 0 }
                              }
                              transition={{
                                duration: 0.2,
                                delay: reduceMotion ? 0 : rIdx * 0.03,
                                ease: SMOOTH_EASE,
                              }}
                            >
                              {item.external ? (
                                <a
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={onClose}
                                  className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
                                >
                                  <span>{item.label}</span>
                                  <HoverArrow />
                                </a>
                              ) : (
                                <Link
                                  href={item.href}
                                  onClick={onClose}
                                  className="group flex items-center justify-between py-2.5 text-[14px] font-medium text-[#333333] transition-colors hover:text-[#111111]"
                                >
                                  <span>{item.label}</span>
                                  <HoverArrow />
                                </Link>
                              )}
                            </motion.li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </SmoothAccordionBody>
                </motion.div>
              );
            })}

            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: reduceMotion ? 0 : 0.22,
                ease: SMOOTH_EASE,
              }}
              className="pt-6 text-center"
              onClick={onClose}
            >
              <ActionPill href="/contact" className="px-8">
                Book a Call
              </ActionPill>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
