"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ActionPill } from "@/components/home/ActionPill";
import { AmbientPastelBg } from "@/components/shared/AmbientPastelBg";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: 6, suffix: "+", label: "Line of Business" },
  { value: 250, suffix: "+", label: "Global Clients" },
  { value: 2000, suffix: "+", label: "Projects Delivered" },
  { value: 6, suffix: "+", label: "Years in Business" },
];

interface ValueItem {
  id: string;
  title: string;
  description: string;
  image: string;
  activeBg: string;
  activeBorder: string;
  accentDot: string;
}

const VALUES: ValueItem[] = [
  {
    id: "people",
    title: "People",
    description:
      "PulsePlay Digital is a people-first company. Our company is established to advance people-first principles to grow people- our teams, our customers, our communities",
    image: "/images/people.png",
    activeBg: "bg-gradient-to-r from-[#efeafd] via-[#f6f2fe] to-[#eae4fc]",
    activeBorder: "border-[#d8cff8]",
    accentDot: "#7C3AED",
  },
  {
    id: "purpose",
    title: "Purpose",
    description:
      "PulsePlay Digital's purpose is to advance overall development of the Himalayan region in a sustainable and scalable way by empowering people, brands and communities",
    image: "/images/Purpose.png",
    activeBg: "bg-gradient-to-r from-[#eef7f2] via-[#f4fbf7] to-[#e4f2eb]",
    activeBorder: "border-[#c7e4d4]",
    accentDot: "#059669",
  },
  {
    id: "principles",
    title: "Principles",
    description:
      "PulsePlay Digital's principles focus on character, capabilities, capacity, creativity, content, conversations compassion, communities and meaning commerce",
    image: "/images/Principle.png",
    activeBg: "bg-gradient-to-r from-[#eef4fb] via-[#f5f9fe] to-[#e5effa]",
    activeBorder: "border-[#c9ddf4]",
    accentDot: "#2563EB",
  },
  {
    id: "promise",
    title: "Promise",
    description:
      "PulsePlay Digital's promise is to consistently iterate, optimize and be focused on positive outcomes for our teams, customers and communities",
    image: "/images/Promise.png",
    activeBg: "bg-gradient-to-r from-[#fdf4ec] via-[#fef9f4] to-[#fae8d7]",
    activeBorder: "border-[#f1d5b9]",
    accentDot: "#D97706",
  },
  {
    id: "performance",
    title: "Performance",
    description:
      "PulsePlay Digital endeavours to learn and perform on an ongoing basis to deliver results driven growth for our teams, customers and communities",
    image: "/images/Performance.png",
    activeBg: "bg-gradient-to-r from-[#f3f6f4] via-[#f7f3fb] to-[#efeafd]",
    activeBorder: "border-[#dad2f2]",
    accentDot: "#111111",
  },
];

const FUNCTIONS = [
  {
    id: "imagine",
    title: "Imagine",
    subtitle: "Inspire. Ideate. Imagine",
    keywords: ["INSPIRE", "IDEATE", "IMAGINE"],
    waveFrom: "#FFF4C2",
    waveTo: "#FFF9DB",
    backWave: "#F4DE7B",
    border: "border-[#F4DE7B]",
    iconColor: "#111111",
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    id: "design",
    title: "Design",
    subtitle: "Draw. Decipher. Design",
    keywords: ["DRAW", "DECIPHER", "DESIGN"],
    waveFrom: "#C9F8DF",
    waveTo: "#DDFCEB",
    backWave: "#8CE8B9",
    border: "border-[#8CE8B9]",
    iconColor: "#111111",
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
  {
    id: "build",
    title: "Build",
    subtitle: "Base. Budget. Build",
    keywords: ["BASE", "BUDGET", "BUILD"],
    waveFrom: "#C4ECFF",
    waveTo: "#D9F4FF",
    backWave: "#86D8FA",
    border: "border-[#86D8FA]",
    iconColor: "#111111",
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: "perform",
    title: "Perform",
    subtitle: "Prepare. Perceive. Perform",
    keywords: ["PREPARE", "PERCEIVE", "PERFORM"],
    waveFrom: "#FFD6E9",
    waveTo: "#FFE6F1",
    backWave: "#F7A8CC",
    border: "border-[#F7A8CC]",
    iconColor: "#111111",
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    ),
  },
];

interface SamrafStep {
  key: string;
  label: string;
  title: string;
  description: string;
  textColor: string;
  petalFrom: string;
  petalTo: string;
  angle: number;
  arrowColor: string;
}

const SAMRAF_STEPS: SamrafStep[] = [
  {
    key: "simplify",
    label: "Simplify",
    title: "S - 'Simplify' complexity",
    description:
      "We observe, listen, collaborate, ideate, articulate and SIMPLIFY to break complex into simple",
    textColor: "#2563EB",
    petalFrom: "#38BDF8",
    petalTo: "#2563EB",
    angle: 0,
    arrowColor: "#2563EB",
  },
  {
    key: "apply",
    label: "Apply",
    title: "A - 'Apply' comprehensively",
    description:
      "We bring ideas to life at speed and scale to APPLY for specific outcomes",
    textColor: "#059669",
    petalFrom: "#34D399",
    petalTo: "#059669",
    angle: 60,
    arrowColor: "#059669",
  },
  {
    key: "modify",
    label: "Modify",
    title: "M - 'Modify' iteratively",
    description:
      "We learn from data and combine intuition to continuously optimise, iterate and MODIFY",
    textColor: "#334155",
    petalFrom: "#94A3B8",
    petalTo: "#475569",
    angle: 120,
    arrowColor: "#475569",
  },
  {
    key: "reapply",
    label: "Re-Apply",
    title: "R - 'Re-apply' rapidly",
    description: "We adapt quickly and RE-APPLY and align to desired outcomes",
    textColor: "#7C3AED",
    petalFrom: "#C084FC",
    petalTo: "#7C3AED",
    angle: 180,
    arrowColor: "#7C3AED",
  },
  {
    key: "amplify",
    label: "Amplify",
    title: "A - 'Amplify' seamlessly",
    description:
      "We constantly communicate, monitor, learn and AMPLIFY what works across channels and platforms",
    textColor: "#D97706",
    petalFrom: "#FDE047",
    petalTo: "#F59E0B",
    angle: 240,
    arrowColor: "#F59E0B",
  },
  {
    key: "fly",
    label: "Fly",
    title: "F - 'Fly' exponentially",
    description:
      "We work with our clients and brands to help to discover new reach, audience, markets. We help brands FLY and Soar High",
    textColor: "#E11D48",
    petalFrom: "#F9A8D4",
    petalTo: "#EC4899",
    angle: 300,
    arrowColor: "#EC4899",
  },
];

const JOURNEY_MILESTONES = [
  {
    id: "whats-next",
    eyebrow: "WHAT'S NEXT",
    lines: [
      "Provide value to national and international brands",
      "Value creation and teams",
    ],
    ringColor: "#A855F7",
    ringBg: "rgba(168,85,247,0.12)",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: "present",
    eyebrow: "PRESENT",
    lines: ["We are Growing"],
    ringColor: "#38BDF8",
    ringBg: "rgba(56,189,248,0.12)",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: "launch",
    eyebrow: "LAUNCH - 29 APRIL 2021",
    lines: ["Open For Business"],
    ringColor: "#22C55E",
    ringBg: "rgba(34,197,94,0.12)",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    id: "registration",
    eyebrow: "REGISTRATION - JANUARY 2021",
    lines: ["Private Limited Company"],
    ringColor: "#EC4899",
    ringBg: "rgba(236,72,153,0.12)",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

const HEART_ITEMS = [
  {
    id: "himalayas",
    title: "Himalayas",
    description:
      "Himalayas is in our DNA. Living immersed in the Himalayas and mother nature inspires us in life and work",
    bg: "bg-[#FFF9DB]",
    border: "border-[#F4DE7B]",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 19l6-11 4 7 3-5 5 9H3z" />
      </svg>
    ),
  },
  {
    id: "high-velocity",
    title: "High Velocity",
    description:
      "Basis use case, as fast as 4 weeks to imagine, design, build and perform",
    bg: "bg-[#DDFCEB]",
    border: "border-[#8CE8B9]",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
  {
    id: "hassle-free",
    title: "Hassle-Free",
    description:
      "PulsePlayers are ego-free and embrace empathy in everything we do",
    bg: "bg-[#D9F4FF]",
    border: "border-[#86D8FA]",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
  {
    id: "happiness",
    title: "Happiness",
    description:
      "We endeavour to work with only happy associates, brands, client teams for life. We have experienced awesome meaningful work and productivity working with happy teams",
    bg: "bg-[#FFE6F1]",
    border: "border-[#F7A8CC]",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 20h18" />
        <path d="M6 16v-3" />
        <path d="M12 16V9" />
        <path d="M18 16V5" />
        <circle cx="6" cy="10" r="1.5" />
        <circle cx="12" cy="6" r="1.5" />
        <circle cx="18" cy="3" r="1.5" />
      </svg>
    ),
  },
];

function AnimatedStat({ item }: { item: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setCount(item.value);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * item.value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, item.value, reduceMotion]);

  return (
    <div ref={ref} className="flex flex-col items-center px-4 py-3 text-center">
      <div className="flex items-baseline gap-0.5 text-[40px] font-bold leading-none tracking-[-0.02em] text-[#111111] md:text-[48px]">
        <span>{inView ? count : 0}</span>
        <span className="text-[28px] font-normal text-[#4b5563] md:text-[32px]">
          {item.suffix}
        </span>
      </div>
      <p className="mt-2.5 text-[13.5px] font-medium text-[#4b5563]">
        {item.label}
      </p>
    </div>
  );
}

function SamrafScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 30%"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.55,
  });

  const imageRotate = useTransform(smoothScroll, [0, 1], [-8, 8]);
  const imageScale = useTransform(smoothScroll, [0, 0.5, 1], [0.95, 1.02, 0.98]);

  useMotionValueEvent(smoothScroll, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * SAMRAF_STEPS.length);
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const activeStep = SAMRAF_STEPS[activeIdx];

  return (
    <section
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-[1440px] px-6 py-14 md:px-10 md:py-20"
    >
      <motion.div
        className="mx-auto flex max-w-[740px] flex-col items-center text-center"
        initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <span className="mb-4 inline-flex items-center rounded-full border border-black/[0.06] bg-white px-4 py-1 text-[11.5px] font-medium text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
          Approach
        </span>
        <h2 className="text-[#111111]">
          <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px]">
            PulsePlay Digital&apos;s
          </span>
          <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px]">
            SAMRAF Digital Framework
          </span>
        </h2>
        <p className="mt-3 text-[12px] font-semibold tracking-[0.1em] text-[#6f6f6f] uppercase">
          SIMPLIFY. APPLY. MODIFY. RE-APPLY. AMPLIFY. FLY.
        </p>
      </motion.div>

      <div className="mx-auto mt-12 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        {/* Left: Animated SAMRAF Digital Image */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 28 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE_OUT }}
          className="relative mx-auto flex w-full max-w-[540px] items-center justify-center"
        >
          {/* Subtle animated ambient aura matching active step */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
            animate={{
              background: `radial-gradient(circle, ${activeStep.petalFrom}30 0%, transparent 70%)`,
            }}
            transition={{ duration: 0.5 }}
          />

          <motion.div
            style={
              reduceMotion
                ? undefined
                : {
                  rotate: imageRotate,
                  scale: imageScale,
                }
            }
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative z-10 w-full"
          >
            <img
              src="/images/samraf-digital.png"
              alt="PulsePlay Digital SAMRAF Digital Framework"
              className="mx-auto h-auto w-full object-contain drop-shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
            />
          </motion.div>
        </motion.div>

        {/* Right: Scroll-Animated Stacked Framework Cards */}
        <div className="flex flex-col gap-3">
          {SAMRAF_STEPS.map((step, idx) => {
            const isActive = activeIdx === idx;
            return (
              <motion.div
                key={step.key}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                initial={reduceMotion ? undefined : { opacity: 0, x: 28 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                      x: isActive ? -6 : 0,
                      scale: isActive ? 1.012 : 1,
                    }
                }
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: EASE_OUT,
                }}
                className={`relative cursor-pointer overflow-hidden rounded-[14px] border px-5 py-4 transition-all duration-300 ${isActive
                  ? "border-black/15 bg-white shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
                  : "border-black/[0.07] bg-white/75 hover:border-black/15 hover:bg-white"
                  }`}
              >
                {/* Animated Left Accent Bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3.5px] transition-all duration-300"
                  style={{
                    backgroundColor: step.textColor,
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "scaleY(1)" : "scaleY(0.3)",
                  }}
                />
                <h3
                  className="text-[15px] font-bold"
                  style={{ color: step.textColor }}
                >
                  {step.title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-[21px] text-[#555555]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ValuesScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [initialInset, setInitialInset] = useState(40);

  useEffect(() => {
    const computeInset = () => {
      const vw = window.innerWidth;
      if (vw >= 1520) {
        setInitialInset(Math.round((vw - 1440) / 2));
      } else if (vw >= 768) {
        setInitialInset(40);
      } else {
        setInitialInset(16);
      }
    };
    computeInset();
    window.addEventListener("resize", computeInset);
    return () => window.removeEventListener("resize", computeInset);
  }, []);

  // Scroll progress through the sticky Values steps
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Scroll progress for expanding the section background from container width -> full width on entry
  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ["start 88%", "start 14%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.6,
    restDelta: 0.0005,
  });

  const smoothEnter = useSpring(enterProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  const sideInset = useTransform(smoothEnter, [0, 1], [initialInset, 0]);
  const borderRadius = useTransform(smoothEnter, [0, 1], [28, 0]);
  const bgClipPath = useMotionTemplate`inset(0px ${sideInset}px 0px ${sideInset}px round ${borderRadius}px)`;
  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * VALUES.length);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const handleSelectValue = (idx: number) => {
    setActiveIndex(idx);
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.5) / VALUES.length;
    window.scrollTo({
      top: sectionTop + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full py-8 lg:min-h-[280vh]"
    >
      <div className="lg:sticky lg:top-[84px]">
        <motion.div
          style={
            reduceMotion
              ? undefined
              : {
                clipPath: bgClipPath,
              }
          }
          className="relative w-full overflow-hidden bg-[#FAF4EE]"
        >
          {/* Subtle animated ambient tint that follows the active value */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35 transition-colors duration-700"
            animate={{
              background: `radial-gradient(ellipse 65% 55% at 50% 0%, ${VALUES[activeIndex].accentDot}18 0%, transparent 72%)`,
            }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-12 md:px-10 md:py-16">
            <motion.div
              className="mx-auto flex max-w-[760px] flex-col items-center text-center"
              initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <span className="mb-3.5 inline-flex items-center rounded-full border border-black/[0.06] bg-white px-4 py-1 text-[11.5px] font-medium text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                Values
              </span>
              <h2 className="text-[#111111]">
                <span className="block text-[30px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[40px]">
                  The Values That Drive Us,
                </span>
                <span className="font-serif-italic mt-1 block text-[32px] font-normal leading-[1.15] md:text-[42px]">
                  The Principles That Define Us.
                </span>
              </h2>
              <p className="mt-3 max-w-[640px] text-[14px] leading-[23px] text-[#555555]">
                Our values shape how we think, work, and grow. They bring our
                people together, guide our decisions, and define the impact we
                create for our teams, customers, and communities.
              </p>
            </motion.div>

            {/* Wide Animated Progress Bar Matching Website Obsidian Theme */}
            <div className="mx-auto mt-8 hidden w-full max-w-[960px] flex-col items-center gap-3.5 lg:flex">
              <div className="relative h-[8px] w-full rounded-full bg-black/[0.08] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]">
                <motion.div
                  style={{ width: progressWidth }}
                  className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#3a3a3a] via-[#1f1f1f] to-[#111111]"
                >
                  {/* Continuous subtle glossy sheen sweep */}
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-28 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      animate={{ x: ["-120%", "850%"] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </motion.div>

                {/* Animated obsidian node riding at the leading edge */}
                <motion.span
                  aria-hidden="true"
                  style={{ left: progressWidth }}
                  className="pointer-events-none absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#111111] shadow-[0_0_0_5px_rgba(17,17,17,0.12)]"
                  animate={reduceMotion ? undefined : { scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>

              {/* Interactive Milestone Labels */}
              <div className="flex w-full items-center justify-between px-1">
                {VALUES.map((val, idx) => {
                  const isActive = activeIndex === idx;
                  const isPassed = idx <= activeIndex;
                  return (
                    <button
                      key={`step-${val.id}`}
                      type="button"
                      onClick={() => handleSelectValue(idx)}
                      className={`cursor-pointer text-[12px] tracking-[0.02em] transition-all duration-300 ${isActive
                        ? "scale-105 font-bold text-[#111111]"
                        : isPassed
                          ? "font-medium text-[#4b5563] hover:text-[#111111]"
                          : "font-medium text-[#9ca3af] hover:text-[#4b5563]"
                        }`}
                    >
                      {val.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Original Stacked 5-Row Design — Zero-Jerk Smooth Scroll Accordion */}
            <div className="mx-auto mt-10 flex w-full flex-col gap-1">
              {VALUES.map((val, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={val.id}
                    onClick={() => handleSelectValue(idx)}
                    className={`relative cursor-pointer overflow-hidden rounded-[20px] border px-5 transition-[background-color,border-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-7 ${isActive
                      ? `py-5 text-[#111111] shadow-[0_18px_44px_rgba(15,23,42,0.08)] md:py-6 ${val.activeBg} ${val.activeBorder}`
                      : "border-transparent bg-transparent py-5 text-[#111111] hover:bg-white/45"
                      }`}
                  >
                    {/* Subtle bottom divider when inactive (fades out cleanly without border jump) */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-5 bottom-0 h-px bg-black/12 transition-opacity duration-400 md:inset-x-7 ${isActive ? "opacity-0" : "opacity-100"
                        }`}
                    />

                    {/* Stable 2-column grid — zero flex/grid switch, zero horizontal jump */}
                    <div className="grid grid-cols-1 items-center md:grid-cols-[280px_1fr] md:gap-x-8">
                      {/* Left Column: Title (inactive) smoothly crossfades into Thumbnail (active) */}
                      <div className="relative">
                        {/* Collapsed Left Title */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                            ? "grid-rows-[0fr] opacity-0"
                            : "grid-rows-[1fr] opacity-100"
                            }`}
                        >
                          <div className="overflow-hidden">
                            <h3 className="text-[16.5px] font-bold text-[#111111]">
                              {val.title}
                            </h3>
                          </div>
                        </div>

                        {/* Expanded Left Thumbnail */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                            }`}
                        >
                          <div className="overflow-hidden">
                            <img
                              src={val.image}
                              alt={val.title}
                              className={`aspect-[774/400] w-full rounded-[14px] object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? "scale-100" : "scale-95"
                                }`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Active Title expands above Description smoothly */}
                      <div className="mt-2 md:mt-0">
                        <div
                          className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                            ? "mb-2 grid-rows-[1fr] opacity-100"
                            : "mb-0 grid-rows-[0fr] opacity-0"
                            }`}
                        >
                          <div className="overflow-hidden">
                            <div className="flex items-center gap-2.5">
                              <span
                                className="inline-block size-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: val.accentDot }}
                              />
                              <h3 className="text-[19px] font-bold text-[#111111]">
                                {val.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <p
                          className={`transition-colors duration-400 ${isActive
                            ? "text-[14.5px] leading-[24px] text-[#374151]"
                            : "text-[14px] leading-[22px] text-[#555555]"
                            }`}
                        >
                          {val.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FunctionWaveCard({
  fn,
  index,
  scrollActive,
}: {
  fn: (typeof FUNCTIONS)[number];
  index: number;
  scrollActive: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const isExpanded = hovered || scrollActive;

  return (
    <motion.div
      style={{ perspective: 1000 }}
      initial={
        reduceMotion
          ? undefined
          : { opacity: 0, y: 42, scale: 0.94, rotateX: 10 }
      }
      whileInView={
        reduceMotion
          ? undefined
          : { opacity: 1, y: 0, scale: 1, rotateX: 0 }
      }
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_OUT }}
      animate={
        reduceMotion
          ? undefined
          : {
            y: isExpanded ? -10 : 0,
          }
      }
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => setHovered((prev) => !prev)}
      className={`group relative h-[310px] cursor-pointer overflow-hidden rounded-[22px] border bg-white transition-shadow duration-400 ${isExpanded
        ? "shadow-[0_24px_52px_rgba(15,23,42,0.12)]"
        : "shadow-[0_14px_38px_rgba(15,23,42,0.06)]"
        } ${fn.border}`}
    >
      {/* Top White Area: Icon + Resting Title */}
      <div className="relative z-10 flex flex-col items-center pt-7 text-center">
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                y: isExpanded ? -4 : 0,
                scale: isExpanded ? 1.08 : 1,
              }
          }
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="flex size-14 items-center justify-center rounded-2xl bg-[#f8fafc] shadow-[0_4px_14px_rgba(15,23,42,0.05)]"
          style={{ color: fn.iconColor }}
        >
          {fn.icon}
        </motion.div>

        <motion.h3
          animate={{
            opacity: isExpanded ? 0 : 1,
            y: isExpanded ? -10 : 0,
          }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="mt-4 text-[18px] font-bold tracking-[-0.01em] text-[#1f2937]"
        >
          {fn.title}
        </motion.h3>
      </div>

      {/* Animated Rising Dual-Layer Liquid Wave */}
      <motion.div
        initial={false}
        animate={{
          top: isExpanded ? "28%" : "48%",
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.55,
          ease: EASE_OUT,
        }}
        className="absolute inset-x-0 bottom-0 z-20"
      >
        {/* Back Translucent Wave */}
        <motion.svg
          viewBox="0 0 360 56"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -top-[34px] left-0 h-[44px] w-[120%]"
          animate={
            reduceMotion
              ? undefined
              : { x: isExpanded ? ["-10%", "0%", "-10%"] : ["0%", "-8%", "0%"] }
          }
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M0,26 C75,4 145,48 225,22 C285,4 325,32 360,18 L360,56 L0,56 Z"
            fill={fn.backWave}
            fillOpacity="0.65"
          />
        </motion.svg>

        {/* Front Main Gradient Wave */}
        <svg
          viewBox="0 0 360 48"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -top-[28px] left-0 h-[36px] w-full"
        >
          <path
            d="M0,22 C85,46 165,0 250,24 C295,36 330,20 360,14 L360,48 L0,48 Z"
            fill={fn.waveFrom}
          />
        </svg>

        {/* Wave Fill Body */}
        <div
          className="relative flex h-full w-full flex-col items-center justify-center px-5 pb-6 pt-3 text-center text-[#111111]"
          style={{
            background: `linear-gradient(180deg, ${fn.waveFrom} 0%, ${fn.waveTo} 100%)`,
          }}
        >
          {/* Resting Keywords Row (Visible when not expanded) */}
          <motion.div
            animate={{
              opacity: isExpanded ? 0 : 1,
              y: isExpanded ? 12 : 0,
            }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 flex-wrap items-center justify-center gap-x-4 gap-y-2"
          >
            {fn.keywords.map((word) => (
              <span
                key={word}
                className="flex flex-col items-center text-[11px] font-semibold tracking-[0.08em] text-[#111111]/85"
              >
                {word}
                <span className="mt-1 h-[1.5px] w-4 rounded-full bg-[#111111]/30" />
              </span>
            ))}
          </motion.div>

          {/* Expanded Content (Title + Subtitle, no arrow) */}
          <motion.div
            animate={{
              opacity: isExpanded ? 1 : 0,
              y: isExpanded ? 0 : 18,
            }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            className="flex flex-col items-center"
          >
            <h3 className="text-[20px] font-bold tracking-[-0.01em] text-[#111111]">
              {fn.title}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-[23px] text-[#374151]">
              {fn.subtitle}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FunctionsScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [scrollActiveIdx, setScrollActiveIdx] = useState<number>(-1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 30%"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.5,
  });

  useMotionValueEvent(smoothScroll, "change", (latest) => {
    if (latest <= 0.08 || latest >= 0.96) {
      setScrollActiveIdx(-1);
      return;
    }
    const normalized = (latest - 0.08) / 0.88;
    const nextIdx = Math.min(
      FUNCTIONS.length - 1,
      Math.max(0, Math.floor(normalized * FUNCTIONS.length))
    );
    setScrollActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  return (
    <section
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20"
    >
      <motion.div
        className="mx-auto flex max-w-[700px] flex-col items-center text-center"
        initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <span className="mb-4 inline-flex items-center rounded-full border border-black/[0.06] bg-white px-4 py-1 text-[11.5px] font-medium text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
          Functions
        </span>
        <h2 className="text-[#111111]">
          <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px]">
            Imagine the Possibilities.
          </span>
          <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px]">
            Deliver the Extraordinary.
          </span>
        </h2>
        <p className="mt-3.5 max-w-[520px] text-[14.5px] leading-[24px] text-[#6f6f6f]">
          We bring together human insight, creative thinking, technology and AI to turn ideas into meaningful outcomes. From building brands and digital experiences to connecting audiences, creating intelligent solutions and driving business growth, we help businesses move forward in an ever-evolving digital world.
        </p>
      </motion.div>

      <div className="mx-auto mt-12 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FUNCTIONS.map((fn, idx) => (
          <FunctionWaveCard
            key={fn.id}
            fn={fn}
            index={idx}
            scrollActive={scrollActiveIdx === idx}
          />
        ))}
      </div>
    </section>
  );
}

interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  image: string;
  pinColor: string;
}

const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: "2021",
    title: "The Beginning",
    description: "Register as a Private Limited Company",
    image: "/images/about/pulseplay.png",
    pinColor: "#EB572A",
  },
  {
    year: "2021",
    title: "Partnership with India Mobile Congress",
    description:
      "Serving as the Official Digital Marketing Partner for India Mobile Congress since 2021.",
    image: "/images/about/imc-dark-logo.png",
    pinColor: "#3B1E17",
  },
  {
    year: "2022",
    title: "Himalayas Digital",
    description: "Free classified ads across Himachal Pradesh",
    image: "/images/about/himalaya-digital.png",
    pinColor: "#FACC15",
  },
  {
    year: "2022",
    title: "PulsePlay Films",
    description: "AI-powered cinematic storytelling",
    image: "/images/about/PulsePlayFilms.png",
    pinColor: "#111111",
  },
  {
    year: "2023",
    title: "PulsePlay Academy",
    description: "Live, project-based digital skills courses.",
    image: "/images/about/pulseplayacademy.png",
    pinColor: "#EB572A",
  },
  {
    year: "2023",
    title: "Thrico",
    description: "White-label community platform.",
    image: "/images/about/thrico-header-logo.png",
    pinColor: "#111111",
  },
  {
    year: "2025",
    title: "Selected for IIT Mandi Catalyst",
    description:
      "Recognised and selected for IIT Mandi Catalyst, a technology business incubator.",
    image: "/images/about/catalyst1.png",
    pinColor: "#EB572A",
  },
  {
    year: "2026",
    title: "NVIDIA Inception Program",
    description:
      "Selected for the NVIDIA Inception Program to accelerate AI innovation and technology development.",
    image: "/images/about/nvidia.png",
    pinColor: "#111111",
  },
  {
    year: "2026",
    title: "Thriving Communities",
    description:
      "Launched a podcast network and community platform empowering creators to connect and grow.",
    image: "/images/about/thriving-community.png",
    pinColor: "#EB572A",
  },
  {
    year: "2026",
    title: "Pulse100X Launched",
    description:
      "Became a full-stack delivery partner, helping digital agencies scale their capabilities and deliver more.",
    image: "/images/about/Pulse100X.png",
    pinColor: "#111111",
  },
];

function HistoryTimelineSlider() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const manualLockRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const syncActiveDot = () => {
      const halfWidth = el.scrollWidth / 2;
      if (halfWidth <= 0) return;
      const itemWidth = halfWidth / HISTORY_MILESTONES.length;
      if (itemWidth <= 0) return;
      const normalized = ((el.scrollLeft % halfWidth) + halfWidth) % halfWidth;
      const nextIdx =
        Math.round(normalized / itemWidth) % HISTORY_MILESTONES.length;
      setActiveDot((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    el.addEventListener("scroll", syncActiveDot, { passive: true });
    return () => el.removeEventListener("scroll", syncActiveDot);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 52;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const el = trackRef.current;
      if (el && !pausedRef.current && !manualLockRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += speedPxPerSec * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, [reduceMotion]);

  const handleStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const step = 348;

    manualLockRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);

    if (direction === -1 && el.scrollLeft <= step && halfWidth > 0) {
      el.scrollLeft += halfWidth;
    } else if (direction === 1 && el.scrollLeft >= halfWidth - step && halfWidth > 0) {
      el.scrollLeft -= halfWidth;
    }

    el.scrollBy({ left: direction * step, behavior: "smooth" });
    lockTimerRef.current = setTimeout(() => {
      manualLockRef.current = false;
    }, 550);
  };

  const handleGoToMilestone = (targetIdx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const itemWidth = halfWidth / HISTORY_MILESTONES.length;
    if (itemWidth <= 0) return;

    manualLockRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    setActiveDot(targetIdx);
    el.scrollTo({ left: targetIdx * itemWidth, behavior: "smooth" });
    lockTimerRef.current = setTimeout(() => {
      manualLockRef.current = false;
    }, 700);
  };

  const loopItems = [...HISTORY_MILESTONES, ...HISTORY_MILESTONES];

  return (
    <section className="relative z-10 w-full overflow-hidden py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mx-auto flex max-w-[740px] flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center rounded-full border border-black/[0.06] bg-white px-4 py-1 text-[11.5px] font-medium text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
            Journey
          </span>
          <h2 className="text-[#111111]">
            <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px]">
              Our Story,
            </span>
            <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px]">
              Evolving with Every Milestone.
            </span>
          </h2>
          <p className="mt-3.5 max-w-[620px] text-[14px] leading-[23px] text-[#6f6f6f] md:text-[15px] md:leading-[25px]">
            Every milestone has been part of our learning and growth. From new ideas to meaningful partnerships, each step has helped shape who we are and where we're headed.
          </p>
        </div>
      </div>

      {/* Slider Wrapper with Left/Right Arrows & Hover Pause */}
      <div
        className="relative mt-12 w-full"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
      >
        {/* Horizontal Timeline Wire */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14px] z-0 h-px bg-black/[0.08]"
        />

        {/* Left Arrow Button (Desktop/Tablet only) */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Previous milestone"
          className="absolute left-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/[0.1] bg-white/95 text-[#111111] shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-sm transition hover:scale-105 hover:bg-[#111111] hover:text-white md:left-6 md:flex"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M12.5 5L7.5 10L12.5 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Right Arrow Button (Desktop/Tablet only) */}
        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Next milestone"
          className="absolute right-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/[0.1] bg-white/95 text-[#111111] shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-sm transition hover:scale-105 hover:bg-[#111111] hover:text-white md:right-6 md:flex"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M7.5 5L12.5 10L7.5 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Scrollable Track */}
        <div
          ref={trackRef}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            pausedRef.current = false;
          }}
          className="flex items-stretch gap-7 overflow-x-auto px-6 pb-6 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-9 md:px-14"
        >
          {loopItems.map((item, idx) => (
            <article
              key={`${item.year}-${item.title}-${idx}`}
              className="relative flex w-[290px] shrink-0 flex-col items-center sm:w-[316px]"
            >
              {/* Hanging Clip / Pin */}
              <div
                className="relative z-10 flex h-8 w-6 items-start justify-center rounded-t-[3px] pt-1.5 shadow-xs"
                style={{ backgroundColor: item.pinColor }}
              >
                <span className="size-2 rounded-full bg-white" />
              </div>

              {/* Cream Milestone Card */}
              <div className="flex w-full flex-1 flex-col rounded-[12px] border border-black/[0.05] bg-[#F5EED8] p-5 shadow-[0_10px_28px_-14px_rgba(17,17,17,0.14)] transition-transform duration-300 hover:-translate-y-1">
                <p className="text-[36px] font-extrabold leading-none tracking-[-0.03em] text-[#0E2A1A]">
                  {item.year}
                </p>

                <h3 className="mt-2 text-[13px] font-medium leading-[18px] text-[#2f3632]">
                  {item.title}
                </h3>

                {/* Subtle vertical tick marks matching Figma */}
                <div
                  aria-hidden="true"
                  className="my-4 flex items-center justify-between px-0.5 opacity-25"
                >
                  {Array.from({ length: 12 }).map((_, tIdx) => (
                    <span
                      key={tIdx}
                      className="h-3.5 w-px bg-[#8c8266]"
                    />
                  ))}
                </div>

                <p className="mb-4 text-[12px] leading-[18px] text-[#4b4e54]">
                  {item.description}
                </p>

                <div className="mt-auto aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-black/[0.05] bg-white p-3">
                  <img
                    src={item.image}
                    alt={`${item.title} (${item.year})`}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Indicator Dots */}
        <div
          aria-label="Milestone pagination"
          className="mt-3 flex flex-wrap items-center justify-center gap-1.5 px-6"
        >
          {HISTORY_MILESTONES.map((item, idx) => (
            <button
              key={`${item.year}-${item.title}`}
              type="button"
              aria-label={`Go to ${item.title} (${item.year})`}
              onClick={() => handleGoToMilestone(idx)}
              className={`h-[6px] cursor-pointer rounded-full transition-all duration-300 ${idx === activeDot
                ? "w-[22px] bg-[#111111]"
                : "w-[6px] bg-[#111111]/25 hover:bg-[#111111]/55"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutUsClient() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <AmbientPastelBg />

      {/* 1. Top Hero Section — We're PulsePlay Digital + Video + Founded in 2021 */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <h1 className="text-[36px] font-bold leading-[1.15] tracking-[-0.025em] text-[#111111] md:text-[48px] xl:text-[54px]">
            We&apos;re PulsePlay Digital
          </h1>
        </motion.div>

        {/* Full-Width Hero Video Banner */}
        <motion.div
          className="relative mt-7 w-full overflow-hidden rounded-[22px] border border-black/[0.08] bg-[#0f172a] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)]"
          initial={reduceMotion ? undefined : { opacity: 0, y: 28, scale: 0.99 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT }}
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[16/8.8]">
            <video
              ref={videoRef}
              src="/images/hero-section-video.mp4"
              poster="/images/about-team.png"
              autoPlay
              muted
              loop
              playsInline
              className="size-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            {/* Video Playback Controls */}
            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/55 px-3.5 text-[12px] font-medium text-white backdrop-blur-md transition hover:bg-black/75"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/55 px-3.5 text-[12px] font-medium text-white backdrop-blur-md transition hover:bg-black/75"
              >
                {isMuted ? "Unmute" : "Mute"}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Two-Column Story + Founded in 2021 + Bottom-Aligned Staggered Photos */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 md:mt-20 lg:grid-cols-2 lg:gap-14">
          {/* Left Column: Founded in 2021 + Taller Left Photo */}
          <motion.div
            className="flex h-full flex-col items-start"
            initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <span className="inline-flex items-center rounded-[10px] bg-[#FFD426] px-4 py-2 text-[17px] font-bold leading-none text-[#111111] md:text-[20px]">
              Founded in 2021
            </span>
            <p className="mb-10 mt-4 text-[14.5px] leading-[25px] text-[#4b4e54] md:mb-12 md:text-[15.5px] md:leading-[27px]">
              PulsePlay Digital helps brands, businesses, organisations and individuals build lasting digital capital through human-first, AI-powered, digital-first strategies. We help you launch, grow and stay relevant in the always-on digital economy by identifying the right audiences, building meaningful connections, strengthening engagement and turning relationships into long-term growth.
            </p>

            <div className="mt-auto w-full overflow-hidden rounded-[20px] border border-black/[0.06] bg-[#f4f5f7] shadow-[0_14px_40px_-18px_rgba(15,23,42,0.12)]">
              <img
                src="/images/nature.png"
                alt="PulsePlay Digital team in the Himalayan mountains"
                className="aspect-[10/9] w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column: Narrative + Hire Us CTA + Shorter Landscape Right Photo */}
          <motion.div
            className="flex h-full flex-col items-start"
            initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
          >
            <p className="text-[14.5px] leading-[25px] text-[#4b4e54] md:text-[15.5px] md:leading-[27px]">
              Combining human insight, creative thinking, technology and AI-driven innovation, we deliver tailored digital solutions that bring individual ambitions and business objectives to life. From startups and MSMEs to growing businesses, enterprise brands, organisations and personal brands, we help every ambition move forward with the right strategy, capabilities and technology.
            </p>

            <div className="mb-10 mt-6">
              <ActionPill href="/contact" className="h-[42px] px-6 text-[13.5px]">
                Hire Us
              </ActionPill>
            </div>

            <div className="mt-auto w-full overflow-hidden rounded-[20px] border border-black/[0.06] bg-white shadow-[0_14px_40px_-18px_rgba(15,23,42,0.12)]">
              <img
                src="/images/about/about-team-2nd-sec-image.webp"
                alt="PulsePlay Digital team and culture"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1B. History Timeline Slider — Our Story, One Milestone at a Time */}
      <HistoryTimelineSlider />

      {/* 2. Functions Section (Scroll-Animated Rising-Wave Pastel Cards) */}
      <FunctionsScrollSection />

      {/* 3. Values Section (Scroll-Driven 5 P's with Home Page Theme Colors) */}
      <ValuesScrollSection />

      {/* 4. Approach — SAMRAF Digital Framework (hidden) */}
      {/* <SamrafScrollSection /> */}

      {/* 5. Heart of Hearts Section (4H 2x2 Grid) */}
      <section className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <motion.div
          className="mx-auto flex max-w-[700px] flex-col items-center text-center"
          initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <span className="mb-4 inline-flex items-center rounded-full border border-black/[0.06] bg-white px-4 py-1 text-[11.5px] font-medium text-[#333333] shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
            Heart of Hearts
          </span>
          <h2 className="text-[#111111]">
            <span className="block text-[32px] font-bold leading-[1.15] tracking-[-0.015em] md:text-[42px]">
              What Makes Us, Us.
            </span>
            <span className="font-serif-italic mt-1 block text-[34px] font-normal leading-[1.15] md:text-[44px]">
              The Values Behind Everything We Do.

            </span>
          </h2>
          <p className="mt-3.5 max-w-[520px] text-[14.5px] leading-[24px] text-[#6f6f6f]">
            Our work is shaped by where we come from, how we think and the people we work with. We believe in staying curious, moving with purpose, embracing technology and AI thoughtfully, and making every collaboration meaningful.
          </p>
        </motion.div>

        <div className="mx-auto mt-10 grid w-full grid-cols-1 gap-5 md:grid-cols-2">
          {HEART_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: EASE_OUT,
              }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className={`flex items-start gap-4 rounded-[18px] border p-6 transition-shadow hover:shadow-[0_16px_34px_rgba(0,0,0,0.06)] ${item.bg} ${item.border}`}
            >
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
                {item.icon}
              </div>
              <div>
                <h3 className="text-[16.5px] font-bold text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[21px] text-[#4b5563]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

