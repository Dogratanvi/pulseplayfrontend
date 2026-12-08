import Link from "next/link";
import { ActionPill } from "./ActionPill";

const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/#products" },
  { label: "AI", href: "/#ai-capability" },
  { label: "About us", href: "/about/line-of-business" },
  { label: "Resources", href: "/blogs" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/[0.04] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-4 px-5 py-[14px] md:px-10 md:py-[18px] xl:px-[56px]">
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

        <nav
          aria-label="Primary navigation"
          className="hidden h-[44px] items-center gap-[20px] rounded-full bg-[rgba(241,241,241,0.55)] px-[22px] py-[10px] md:flex lg:gap-[34px] lg:px-[30px]"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-[14px] font-semibold leading-[24px] tracking-[0.4px] text-[#2b2b2b] transition-colors hover:text-[#111111] lg:text-[16px] lg:tracking-[0.5px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <ActionPill href="/contact" className="h-[42px] px-[18px] text-[14px] md:h-[48px] md:px-[22px] md:text-[16px]">
            Book a Call
          </ActionPill>
        </div>
      </div>
    </header>
  );
}
