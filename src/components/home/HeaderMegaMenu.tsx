"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ActionPill } from "./ActionPill";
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
                <span className="mt-0.5 block text-[12.5px] font-normal leading-[18px] text-[#6f6f6f]">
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
  products,
  onClose,
}: {
  menuKey: Exclude<NavMenuKey, "services">;
  products: ProductMenuItem[];
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();

  const widthClass =
    menuKey === "products"
      ? "w-[335px]"
      : menuKey === "ai"
        ? "w-[300px]"
        : "w-[225px]";

  const alignClass = menuKey === "resources" ? "right-0" : "left-0";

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
        <SimpleDropdownList items={AI_MENU_ITEMS} onClose={onClose} />
      )}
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
  onMouseEnter,
  onMouseLeave,
  onClose,
}: {
  open: boolean;
  categories: ServiceCategoryGroup[];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="services-mega-menu"
          style={{ transformOrigin: "top center" }}
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -14, scale: 0.975, filter: "blur(4px)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          }
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -8, scale: 0.985, filter: "blur(2px)" }
          }
          transition={reduceMotion ? { duration: 0.1 } : PANEL_SPRING}
          onMouseEnter={onMouseEnter}
          onMouseLeave={() => {
            setHoveredKey(null);
            onMouseLeave();
          }}
          className="pointer-events-none absolute inset-x-0 top-full z-50 hidden justify-center px-6 pt-2.5 md:flex"
        >
          <div
            role="region"
            aria-label="Services menu"
            className="pointer-events-auto w-full max-w-[1060px] rounded-[20px] border border-black/[0.07] bg-white px-8 py-6 shadow-[0_24px_60px_-16px_rgba(17,17,17,0.14),0_6px_18px_-6px_rgba(17,17,17,0.05)]"
          >
            <div
              onMouseLeave={() => setHoveredKey(null)}
              className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-black/[0.06]"
            >
              {SERVICE_DIRECTORY_COLUMNS.map((colIds, colIdx) => (
                <motion.div
                  key={colIdx}
                  initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: reduceMotion ? 0 : colIdx * 0.045,
                    ease: SMOOTH_EASE,
                  }}
                  className="flex flex-col gap-5 lg:px-7 first:lg:pl-0 last:lg:pr-0"
                >
                  {colIds.map((catId) => {
                    const cat = categories.find((c) => c.id === catId);
                    if (!cat) return null;
                    return (
                      <div key={cat.id} className="flex flex-col gap-1.5">
                        <Link
                          href={cat.href}
                          onClick={onClose}
                          className="group flex items-center justify-between gap-2 text-[14px] font-semibold leading-[20px] text-[#111111] transition-opacity duration-200 hover:opacity-75"
                        >
                          <span>{cat.title}</span>
                          <HoverArrow />
                        </Link>
                        <ul className="flex flex-col gap-0.5">
                          {cat.items.map((item) => {
                            const itemKey = `${cat.id}:${item.label}`;
                            const isHovered = hoveredKey === itemKey;
                            return (
                              <li
                                key={item.label}
                                onMouseEnter={() => setHoveredKey(itemKey)}
                                className="relative -mx-2"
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
                                    className="pointer-events-none absolute inset-0 rounded-[7px] bg-[#f4f4f6]"
                                  />
                                )}
                                <Link
                                  href={item.href}
                                  onClick={onClose}
                                  className="group relative z-10 flex items-center justify-between gap-1.5 px-2 py-[4px] text-[13px] font-normal leading-[18px] text-[#5c5c5c] transition-colors duration-150 hover:text-[#111111]"
                                >
                                  <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">
                                    {item.label}
                                  </span>
                                  <HoverArrow />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </motion.div>
              ))}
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
  serviceCategories: ServiceCategoryGroup[];
  products: ProductMenuItem[];
  onClose: () => void;
}

export function MobileNavDrawer({
  open,
  serviceCategories,
  products,
  onClose,
}: MobileNavDrawerProps) {
  const [openSection, setOpenSection] = useState<NavMenuKey | null>(null);
  const [openServiceCat, setOpenServiceCat] = useState<string | null>(null);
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
                      className={`size-4 text-[#555555] transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-180" : ""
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
                          {AI_MENU_ITEMS.map((item, itemIdx) => (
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
                                className="group flex items-center justify-between py-2.5 text-[14px] text-[#333333] transition-colors hover:text-[#111111]"
                              >
                                <span>{item.label}</span>
                                <HoverArrow />
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                      )}

                      {nav.key === "services" && (
                        <div className="flex flex-col divide-y divide-black/[0.05]">
                          {serviceCategories.map((cat) => {
                            const catOpen = openServiceCat === cat.id;
                            return (
                              <div key={cat.id}>
                                <button
                                  type="button"
                                  aria-expanded={catOpen}
                                  onClick={() =>
                                    setOpenServiceCat(catOpen ? null : cat.id)
                                  }
                                  className="flex w-full items-center justify-between py-2.5 text-left text-[14px] font-semibold text-[#111111]"
                                >
                                  <span>{cat.title}</span>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    aria-hidden="true"
                                    className={`size-3.5 text-[#666666] transition-transform duration-300 ease-out ${
                                      catOpen ? "rotate-180" : ""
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
                                <SmoothAccordionBody isOpen={catOpen}>
                                  <ul className="flex flex-col gap-1 pb-2.5 pl-3">
                                    {cat.items.map((sub, subIdx) => (
                                      <motion.li
                                        key={sub.label}
                                        initial={
                                          reduceMotion
                                            ? undefined
                                            : { opacity: 0, x: -5 }
                                        }
                                        animate={
                                          reduceMotion
                                            ? undefined
                                            : { opacity: 1, x: 0 }
                                        }
                                        transition={{
                                          duration: 0.18,
                                          delay: reduceMotion
                                            ? 0
                                            : subIdx * 0.02,
                                          ease: SMOOTH_EASE,
                                        }}
                                      >
                                        <Link
                                          href={sub.href}
                                          onClick={onClose}
                                          className="block py-1.5 text-[13.5px] text-[#555555] transition-colors hover:text-[#111111]"
                                        >
                                          {sub.label}
                                        </Link>
                                      </motion.li>
                                    ))}
                                  </ul>
                                </SmoothAccordionBody>
                              </div>
                            );
                          })}
                        </div>
                      )}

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
                                className="block py-2.5 transition-opacity hover:opacity-80"
                              >
                                <span className="block text-[14px] font-semibold text-[#111111]">
                                  {product.title}
                                </span>
                                <span className="mt-0.5 block text-[12.5px] text-[#757575]">
                                  {product.subtitle}
                                </span>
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
                                className="block py-2.5 text-[14px] text-[#333333] transition-colors hover:text-[#111111]"
                              >
                                {item.label}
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
                                  className="block py-2.5 text-[14px] text-[#333333] transition-colors hover:text-[#111111]"
                                >
                                  {item.label}
                                </a>
                              ) : (
                                <Link
                                  href={item.href}
                                  onClick={onClose}
                                  className="block py-2.5 text-[14px] text-[#333333] transition-colors hover:text-[#111111]"
                                >
                                  {item.label}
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
