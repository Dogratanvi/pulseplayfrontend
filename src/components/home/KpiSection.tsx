"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ActionPill } from "./ActionPill";
import { CountUpNumber } from "./CountUpNumber";
import {
  AnimatedSplitText,
  InteractiveItalicText,
  ParallaxLayer,
} from "./PremiumMotion";
import { Reveal } from "./Reveal";

const KPIS = [
  { value: 6, label: "Line of Business" },
  { value: 250, label: "Global Clients" },
  { value: 2000, label: "Projects Delivered" },
  { value: 6, label: "Years in Business" },
];

export function KpiSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [initialInset, setInitialInset] = useState(40);

  useEffect(() => {
    const computeInset = () => {
      const vw = window.innerWidth;
      if (vw >= 1600) {
        setInitialInset(Math.round((vw - 1520) / 2));
      } else if (vw >= 768) {
        setInitialInset(40);
      } else {
        setInitialInset(24);
      }
    };
    computeInset();
    window.addEventListener("resize", computeInset);
    return () => window.removeEventListener("resize", computeInset);
  }, []);

  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ["start 88%", "start 18%"],
  });

  const smoothEnter = useSpring(enterProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  });

  const sideInset = useTransform(smoothEnter, [0, 1], [initialInset, 0]);
  const borderRadius = useTransform(smoothEnter, [0, 1], [32, 0]);
  const bgClipPath = useMotionTemplate`inset(0px ${sideInset}px 0px ${sideInset}px round ${borderRadius}px)`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="kpi-heading"
      className="w-full bg-white py-[72px] xl:py-[120px]"
    >
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                clipPath: bgClipPath,
              }
        }
        className="relative flex min-h-[620px] w-full flex-col items-center justify-center overflow-hidden border-y border-[rgba(17,17,17,0.05)] bg-gradient-to-b from-white via-white via-[35%] to-[#faf8f6] px-6 py-[80px] md:min-h-[756px] md:px-12"
      >
        {/* Pastel ambient glows */}
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -left-[200px] top-[180px] h-[520px] w-[720px] rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(207,232,218,0.85) 0%, rgba(207,232,218,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[12%] top-[240px] h-[500px] w-[720px] rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(249,220,196,0.85) 0%, rgba(249,220,196,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[35%] top-[180px] h-[520px] w-[720px] rounded-full opacity-85 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(220,214,244,0.8) 0%, rgba(220,214,244,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -right-[100px] top-[260px] h-[480px] w-[620px] rounded-full opacity-85 blur-3xl [animation-delay:3s]"
          style={{
            background:
              "radial-gradient(circle, rgba(211,231,242,0.85) 0%, rgba(211,231,242,0) 70%)",
          }}
        />

        {/* Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-[40px] flex justify-center overflow-hidden select-none md:-bottom-[75px]"
        >
          <ParallaxLayer distance={30}>
            <span className="font-inter text-[130px] font-semibold leading-[1] tracking-[-0.05em] text-[rgba(17,17,17,0.05)] md:text-[240px] xl:text-[300px]">
              Growth
            </span>
          </ParallaxLayer>
        </div>

        <div className="relative z-10 flex w-full max-w-[1200px] flex-col items-center gap-[36px] text-center">
          <Reveal variant="up" className="flex max-w-[900px] flex-col items-center gap-[15px]">
            <h2 id="kpi-heading" className="text-[#111111]">
              <AnimatedSplitText
                text="Creating Value."
                className="block text-[34px] font-bold leading-[1.15] md:text-[42px] xl:text-[48px]"
              />
              <InteractiveItalicText
                className="font-serif-italic block text-[36px] font-normal leading-[1.15] md:text-[44px] xl:text-[48px]"
              >
                Delivering Outcomes.
              </InteractiveItalicText>
            </h2>
            <p className="max-w-[760px] text-[18px] font-normal leading-[30px] text-[#6f6f6f]">
              Combining human ingenuity with intelligent AI to create smarter
              solutions, accelerate growth, and deliver outcomes that matter.
            </p>
          </Reveal>

          <div className="grid w-full grid-cols-2 gap-y-8 py-4 md:grid-cols-4 md:gap-y-0">
            {KPIS.map((kpi, idx) => (
              <Reveal
                key={kpi.label}
                variant="up"
                delay={idx * 90}
                className={`group flex flex-col items-center justify-center px-3 py-4 transition-transform duration-300 hover:-translate-y-1.5 md:min-h-[190px] lg:px-5 ${
                  idx > 0
                    ? "md:border-l md:border-[rgba(17,17,17,0.08)]"
                    : ""
                }`}
              >
                <div className="flex items-baseline gap-[5px] text-[40px] text-[#111111] transition-transform duration-300 group-hover:scale-[1.04] md:text-[46px] lg:text-[56px] xl:text-[64px]">
                  <CountUpNumber
                    target={kpi.value}
                    className="font-semibold leading-[1.15]"
                  />
                  <span className="font-serif-italic inline-block leading-[1] tracking-[-1.28px] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125">
                    +
                  </span>
                </div>
                <p className="mt-2 text-[16px] font-semibold leading-[normal] text-[#111111] transition-colors duration-200 group-hover:text-[#3f3568] md:text-[18px]">
                  {kpi.label}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={240}>
            <ActionPill href="#contact">Collaborate With Us</ActionPill>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}

