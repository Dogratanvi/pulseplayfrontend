"use client";

import { useState, type MouseEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * Interactive normal-text footer watermark:
 * renders light "PulsePlay Digital" text at rest and illuminates ONLY the
 * hovered area under the pointer with PulsePlay Digital's logo colors.
 */
export function FooterShapeMatrixText({
  text = "PulsePlay Digital",
}: {
  text?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.35 });
  const smoothY = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.35 });

  // Spotlight radial gradient directly in backgroundImage (no mask-image seam)
  const spotlightGradient = useMotionTemplate`radial-gradient(230px circle at ${smoothX}px ${smoothY}px, #EC008C 0%, #9956A2 26%, #00BDF2 52%, #00A651 74%, rgba(24, 72, 152, 0.45) 88%, transparent 100%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-8 flex w-full max-w-[1520px] justify-center overflow-hidden px-6 pb-3 pt-1 select-none md:px-10"
    >
      <div
        onMouseEnter={(e) => {
          handleMouseMove(e);
          setHovered(true);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHovered(false)}
        className="relative inline-flex cursor-default justify-center"
      >
        {/* Base subtle light watermark text */}
        <span className="whitespace-nowrap text-center text-[clamp(36px,9.4vw,166px)] font-bold leading-[1.12] tracking-[-0.04em] text-[rgba(17,17,17,0.055)]">
          {text}
        </span>

        {/* Localized cursor-spotlight color reveal using PulsePlay logo colors */}
        <motion.span
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.25, ease: "easeOut" }}
          style={{
            backgroundImage: reduceMotion
              ? "linear-gradient(90deg, #00BDF2 0%, #EC008C 28%, #9956A2 52%, #00A651 76%, #184898 100%)"
              : spotlightGradient,
          }}
          className="pointer-events-none absolute inset-0 whitespace-nowrap bg-clip-text text-center text-[clamp(36px,9.4vw,166px)] font-bold leading-[1.12] tracking-[-0.04em] text-transparent"
        >
          {text}
        </motion.span>
      </div>
    </div>
  );
}
