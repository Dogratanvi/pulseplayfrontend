"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealVariant = "up" | "card" | "pop" | "blur";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

const VARIANTS = {
  up: {
    hidden: { opacity: 0, y: 38, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, y: 24, filter: "blur(10px)", scale: 0.99 },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 },
  },
  card: {
    hidden: { opacity: 0, y: 56, rotateX: 8, transformPerspective: 1200 },
    visible: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1200 },
  },
  pop: {
    hidden: { opacity: 0, scale: 0.82, y: 14 },
    visible: { opacity: 1, scale: 1, y: 0 },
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
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : "hidden"}
      animate={immediate && !reduceMotion ? "visible" : undefined}
      whileInView={!immediate && !reduceMotion ? "visible" : undefined}
      viewport={
        !immediate
          ? { once: true, amount: 0.14, margin: "0px 0px -40px 0px" }
          : undefined
      }
      variants={reduceMotion ? undefined : VARIANTS[variant]}
      transition={{
        duration:
          variant === "pop"
            ? 0.75
            : variant === "card"
            ? 1.15
            : 0.95,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformOrigin: "center bottom" }}
    >
      {children}
    </motion.div>
  );
}
