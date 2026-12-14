"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.55), transparent 75%)`;

  return (
    <motion.article
      className={`group/tilt relative overflow-hidden ${className}`}
      style={
        reduceMotion
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
      }
      onMouseMove={
        reduceMotion
          ? undefined
          : (event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const px = event.clientX - rect.left;
              const py = event.clientY - rect.top;
              const x = px / rect.width - 0.5;
              const y = py / rect.height - 0.5;
              rawX.set(-y * 5);
              rawY.set(x * 5);
              mouseX.set(px);
              mouseY.set(py);
            }
      }
      onMouseLeave={
        reduceMotion
          ? undefined
          : () => {
              rawX.set(0);
              rawY.set(0);
              mouseX.set(-300);
              mouseY.set(-300);
            }
      }
      whileHover={
        reduceMotion
          ? undefined
          : { y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }
      }
    >
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        />
      )}
      <div className="relative z-10 flex size-full flex-col justify-between">
        {children}
      </div>
    </motion.article>
  );
}

/**
 * Word-by-word masked slide-up reveal for headings without layout shift.
 */
export function AnimatedSplitText({
  text,
  className = "",
  delay = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const visible = immediate || inView;

  return (
    <span ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            animate={visible ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
            transition={{
              duration: 0.68,
              delay: delay + idx * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

/**
 * Interactive italic serif accent phrase with subtle hover lift and gradient highlight.
 */
export function InteractiveItalicText({
  children,
  className = "",
  delay = 0.16,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  const visible = immediate || inView;

  return (
    <motion.span
      ref={ref}
      className={`inline-block transition-colors duration-300 hover:text-[#3f3568] ${className}`}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      animate={
        visible
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 18, filter: "blur(6px)" }
      }
      whileHover={{ scale: 1.018, y: -1 }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.span>
  );
}

export function ImageReveal({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="size-full overflow-hidden"
      initial={
        reduceMotion
          ? false
          : { clipPath: "inset(10% 0 10% 0)", opacity: 0.6 }
      }
      whileInView={
        reduceMotion
          ? undefined
          : { clipPath: "inset(0% 0 0% 0)", opacity: 1 }
      }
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

export function ParallaxLayer({
  children,
  distance = 80,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <motion.div className={className} style={reduceMotion ? undefined : { y }}>
      {children}
    </motion.div>
  );
}
