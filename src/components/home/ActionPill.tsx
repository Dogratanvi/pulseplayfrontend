import Link from "next/link";
import type { ReactNode } from "react";

interface ActionPillProps {
  href?: string;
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
  children,
  className = "",
  onClick,
  type = "button",
}: ActionPillProps) {
  const baseClass =
    "relative inline-flex h-[48px] items-center justify-center overflow-hidden rounded-full px-[22px] text-[16px] font-semibold leading-[24px] tracking-[0.5px] text-white shadow-[0px_2px_0px_0px_rgba(0,0,0,0.08),0px_10px_18px_-8px_rgba(0,0,0,0.35)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] " +
    className;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#3a3a3a] to-[#161616]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-[#0a0a0a] shadow-[inset_0px_2px_0px_0px_rgba(255,255,255,0.18),inset_0px_-2px_0px_0px_rgba(0,0,0,0.35)]"
      />
      <span className="relative z-10 whitespace-nowrap">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${baseClass} cursor-pointer`}>
      {inner}
    </button>
  );
}

