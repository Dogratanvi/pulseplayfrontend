"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ActionPill } from "./ActionPill";

const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "AI", href: "/#ai-capability" },
  { label: "About us", href: "/about/line-of-business" },
  { label: "Resources", href: "/blogs" },
];

export function Header() {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.04] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-4 px-5 py-[14px] md:px-10 md:py-[18px] xl:px-[56px]">
        <motion.div
          whileHover={reduceMotion ? undefined : { scale: 1.03 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className="flex shrink-0 items-center"
        >
          <Link
            href="/"
            aria-label="PulsePlay Digital home"
            className="flex shrink-0 items-center"
          >
            <img
              src="/images/pulseplaydigital-logo.svg"
              alt="PulsePlay Digital"
              className="h-[42px] w-auto object-contain md:h-[52px] xl:h-[60px]"
            />
          </Link>
        </motion.div>

        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="hidden h-[44px] items-center gap-[8px] rounded-full bg-[rgba(241,241,241,0.55)] px-[12px] py-[6px] md:flex lg:gap-[16px] lg:px-[16px]"
        >
          {NAV_ITEMS.map((item) => {
            const isHovered = hoveredNav === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.label)}
                className="relative whitespace-nowrap rounded-full px-[12px] py-[4px] text-[14px] font-semibold leading-[24px] tracking-[0.4px] text-[#2b2b2b] transition-colors hover:text-[#111111] lg:px-[14px] lg:text-[16px] lg:tracking-[0.5px]"
              >
                {isHovered && !reduceMotion && (
                  <motion.span
                    layoutId="header-nav-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(17,17,17,0.06)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <ActionPill
            href="/contact"
            className="h-[42px] px-[18px] text-[14px] md:h-[48px] md:px-[22px] md:text-[16px]"
          >
            Book a Call
          </ActionPill>
        </div>
      </div>
    </header>
  );
}
