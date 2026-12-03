"use client";

import type { ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useScroll, useTransform } from "framer-motion";

export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });

  return (
    <motion.article
      className={className}
      style={reduceMotion ? undefined : { transformPerspective: 1000, rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={reduceMotion ? undefined : (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        rawX.set(-y * 5);
        rawY.set(x * 5);
        rotateX.set(rawX.get());
        rotateY.set(rawY.get());
      }}
      onMouseLeave={reduceMotion ? undefined : () => {
        rotateX.set(0);
        rotateY.set(0);
      }}
      whileHover={reduceMotion ? undefined : { y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
    >
      {children}
    </motion.article>
  );
}

export function ImageReveal({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="size-full overflow-hidden"
      initial={reduceMotion ? false : { clipPath: "inset(10% 0 10% 0)", opacity: 0.6 }}
      whileInView={reduceMotion ? undefined : { clipPath: "inset(0% 0 0% 0)", opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        className={className}
        initial={reduceMotion ? false : { scale: 1.12 }}
        whileInView={reduceMotion ? undefined : { scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
}

export function ParallaxLayer({ children, distance = 80, className = "" }: { children: ReactNode; distance?: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <motion.div className={className} style={reduceMotion ? undefined : { y }}>
      {children}
    </motion.div>
  );
}
