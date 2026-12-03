"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealVariant = "up" | "card" | "pop" | "blur";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

const VARIANT_STYLES: Record<
  RevealVariant,
  { hidden: string; visible: string; timing: string }
> = {
  up: {
    hidden: "opacity-0 translate-y-[24px]",
    visible: "opacity-100 translate-y-0",
    timing: "duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
  },
  blur: {
    hidden: "opacity-0 translate-y-[20px] blur-[6px]",
    visible: "opacity-100 translate-y-0 blur-0",
    timing: "duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
  },
  card: {
    hidden: "opacity-0 translate-y-[56px]",
    visible: "opacity-100 translate-y-0",
    timing: "duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
  },
  pop: {
    hidden: "opacity-0 scale-[0.85] translate-y-[10px]",
    visible: "opacity-100 scale-100 translate-y-0",
    timing: "duration-[750ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
  },
};

/**
 * Scroll-triggered / mount-triggered reveal wrapper matching the
 * Framer expo-out ([0.22, 1, 0.36, 1]) & spring pop-in motion language.
 */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  immediate = false,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const v = VARIANT_STYLES[variant];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform,filter] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none motion-reduce:blur-0 ${v.timing} ${
        shown ? v.visible : v.hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}
