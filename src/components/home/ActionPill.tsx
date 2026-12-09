"use client";

import Link from "next/link";
import type { ReactNode, MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface ActionPillProps {
  href?: string;
  external?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

/**
 * Shared dark glossy pill CTA matching the Figma button token:
 * Manrope SemiBold 16px, 48px height, 100px radius, subtle top highlight.
 */
export function ActionPill({
  href,
  external = false,
  children,
  className = "",
  onClick,
  type = "button",
}: ActionPillProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.45 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.12);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.12);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const baseClass =
    "group relative inline-flex h-[48px] items-center justify-center overflow-hidden rounded-full px-[22px] text-[16px] font-semibold leading-[24px] tracking-[0.5px] text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] ";

  const inner = (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[260%]"
      />
      <span className="relative z-10 whitespace-nowrap transition-transform duration-200 group-hover:scale-[1.01]">{children}</span>
    </>
  );

  const motionProps = {
    style: reduceMotion ? undefined : { x: springX, y: springY },
    whileHover: reduceMotion ? undefined : { scale: 1.03 },
    whileTap: reduceMotion ? undefined : { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 420, damping: 24 },
  };

  if (href) {
    if (external) {
      return (
        <motion.span onMouseMove={handleMouseMove} onMouseLeave={reset} {...motionProps} className="inline-flex">
          <a href={href} target="_blank" rel="noopener noreferrer" className={`${baseClass}${className}`}>{inner}</a>
        </motion.span>
      );
    }
    return (
      <motion.span onMouseMove={handleMouseMove} onMouseLeave={reset} {...motionProps} className="inline-flex">
        <Link href={href} className={`${baseClass}${className}`}>{inner}</Link>
      </motion.span>
    );
  }

  return (
    <motion.span onMouseMove={handleMouseMove} onMouseLeave={reset} {...motionProps} className="inline-flex">
      <button type={type} onClick={onClick} className={`${baseClass}${className} cursor-pointer`}>{inner}</button>
    </motion.span>
  );
}

