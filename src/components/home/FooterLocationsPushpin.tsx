"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export interface FooterOfficeLocation {
  city: string;
  accentColor: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
  email?: string;
  isHeadOffice?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Exact GSAP bounce.out(x) easing curve for authentic gravity pin drop
function bounceOut(t: number): number {
  const n1 = 7.5625;
  const d1 = 2.75;
  if (t < 1 / d1) {
    return n1 * t * t;
  } else if (t < 2 / d1) {
    return n1 * (t -= 1.5 / d1) * t + 0.75;
  } else if (t < 2.5 / d1) {
    return n1 * (t -= 2.25 / d1) * t + 0.9375;
  } else {
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  }
}

export function FooterMountainScene({
  offices,
}: {
  offices: FooterOfficeLocation[];
}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Matches HTML ScrollTrigger: trigger: ".pp-mount", start: "top 55%", toggleActions: "play none none reverse"
  const isMountInView = useInView(mountRef, {
    once: false,
    amount: 0.25,
  });

  // Scrubbed wordmark rise: yPercent 85 -> 0 as user scrolls into the mountain scene
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start 92%", "start 12%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001,
  });

  const wordY = useTransform(smoothProgress, [0, 1], ["55%", "-8%"]);
  const wordOpacity = useTransform(smoothProgress, [0, 0.3, 1], [0.45, 0.92, 1]);

  const active = Boolean(reduceMotion || isMountInView);

  return (
    <div ref={sceneRef} className="relative w-full overflow-x-clip">
      {/* Compact Wordmark + Mountain + Bouncing Pin (fits in a single laptop viewport) */}
      <div className="relative w-full pt-4 sm:pt-6 md:pt-8">
        {/* Giant white wordmark rising behind the Dhauladhar peak */}
        <motion.p
          aria-hidden="true"
          style={
            reduceMotion
              ? undefined
              : {
                  y: wordY,
                  opacity: wordOpacity,
                }
          }
          className="pointer-events-none relative z-0 select-none text-center text-[8.8vw] font-extrabold leading-[1] tracking-[-0.055em] whitespace-nowrap text-white [text-shadow:0_10px_42px_rgba(17,17,17,0.16)]"
        >
          PulsePlay Digital
        </motion.p>

        {/* Dhauladhar Mountain Range overlapping the lower wordmark (excess bottom tucked under z-30 bottom bar) */}
        <div
          ref={mountRef}
          className="relative left-1/2 z-10 -mt-[1.4vw] w-[max(100%,780px)] -translate-x-1/2 md:-mb-[9vw] lg:-mb-[10vw]"
        >
          <img
            src="/images/dhauladhar.webp"
            width={1080}
            height={499}
            alt="The Dhauladhar mountain range above Dharamshala"
            loading="lazy"
            className="block h-auto w-full select-none object-cover [filter:saturate(1.08)_contrast(1.05)]"
          />

          {/* Subtle mist fade blending right into the white bottom bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[9vw] h-[16%] bg-gradient-to-b from-transparent via-white/40 to-white lg:bottom-[10vw]"
          />

          {/* Exact HTML Pin Position: left 48.1%, top 5.6% with bounce.out drop -> tag pop */}
          <motion.div
            initial={false}
            animate={
              active
                ? { y: 0, opacity: 1 }
                : { y: -220, opacity: 0 }
            }
            transition={
              active
                ? {
                    y: { duration: 0.9, ease: bounceOut },
                    opacity: { duration: 0.2 },
                  }
                : { duration: 0.25, ease: "easeIn" }
            }
            className="pointer-events-none absolute left-[48.1%] top-[5.6%] z-20 -ml-[20px] -mt-[52px] w-[40px]"
          >
            {/* Dark pill label popping in right after pin lands (delay 0.85s like HTML timeline) */}
            <motion.span
              initial={false}
              animate={
                active
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.6, opacity: 0 }
              }
              transition={
                active
                  ? {
                      delay: 0.82,
                      duration: 0.35,
                      ease: [0.34, 1.56, 0.64, 1],
                    }
                  : { duration: 0.15 }
              }
              className="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#111827] px-3.5 py-1.5 text-[11.5px] font-semibold tracking-[0.01em] text-white shadow-[0_8px_20px_rgba(0,0,0,0.28)] sm:text-[12px]"
            >
              We are here, Dharamshala
            </motion.span>

            {/* Red map pin SVG */}
            <svg
              viewBox="0 0 24 32"
              aria-hidden="true"
              className="block h-[52px] w-[40px] drop-shadow-[0_6px_6px_rgba(0,0,0,0.35)]"
            >
              <path
                d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0Z"
                fill="#e8432e"
              />
              <circle cx="12" cy="11.5" r="4.5" fill="#fff" />
            </svg>
          </motion.div>

          {/* 4 Office Cards sitting DIRECTLY ON TOP of the lower mountain slope (matches screenshot) */}
          <div className="pointer-events-none relative z-20 hidden w-full px-6 md:absolute md:inset-x-0 md:bottom-[calc(9vw+20px)] md:block lg:bottom-[calc(10vw+22px)]">
            <div className="pointer-events-auto mx-auto grid max-w-[1160px] grid-cols-[1fr_1.28fr_1fr_1fr] items-end gap-3.5">
              {offices.map((office, idx) => {
                const isHq = Boolean(office.isHeadOffice);
                return (
                  <motion.address
                    key={office.city}
                    initial={false}
                    animate={
                      active
                        ? { y: 0, opacity: 1 }
                        : { y: 50, opacity: 0 }
                    }
                    transition={
                      active
                        ? {
                            duration: 0.6,
                            delay: reduceMotion ? 0 : 0.85 + idx * 0.08,
                            ease: EASE_OUT,
                          }
                        : { duration: 0.2 }
                    }
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    className={`not-italic flex flex-col justify-between rounded-[18px] transition-shadow duration-300 ${
                      isHq
                        ? "border-2 border-[#e8432e] bg-white px-6 py-6 shadow-[0_24px_48px_-18px_rgba(8,24,44,0.45)]"
                        : "border border-white/95 bg-white/95 px-5 py-4.5 shadow-[0_20px_42px_-20px_rgba(8,24,44,0.42)] backdrop-blur-sm hover:shadow-[0_24px_48px_-18px_rgba(8,24,44,0.5)]"
                    }`}
                  >
                    <div>
                      <h3
                        className={`font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] ${
                          isHq ? "text-[23px]" : "text-[17px]"
                        }`}
                      >
                        {office.city}
                      </h3>

                      {isHq && (
                        <p className="mt-1 text-[12px] font-semibold text-[#111111]">
                          Head office
                        </p>
                      )}

                      <div
                        className={`text-[12px] leading-[17.5px] text-[#555860] ${
                          isHq ? "mt-1.5" : "mt-1.5"
                        }`}
                      >
                        {office.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={isHq ? "mt-3 flex flex-col gap-0.5" : "mt-2.5"}>
                      <a
                        href={office.phoneHref}
                        className="inline-block w-fit text-[12.5px] font-bold text-[#111111] underline-offset-4 transition-colors hover:text-[#e8432e] hover:underline"
                      >
                        {office.phone}
                      </a>
                      {isHq && office.email && (
                        <a
                          href={`mailto:${office.email}`}
                          className="inline-block w-fit text-[12.5px] font-bold text-[#111111] underline-offset-4 transition-colors hover:text-[#e8432e] hover:underline"
                        >
                          {office.email}
                        </a>
                      )}
                    </div>
                  </motion.address>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Small Tablet stacked Office Cards below mountain */}
      <div className="relative z-20 bg-white px-5 pb-8 pt-4 md:hidden">
        <div className="mx-auto grid max-w-[540px] grid-cols-1 gap-4 sm:grid-cols-2">
          {offices.map((office) => {
            const isHq = Boolean(office.isHeadOffice);
            return (
              <address
                key={`mob-${office.city}`}
                className={`not-italic flex flex-col justify-between rounded-[20px] ${
                  isHq
                    ? "order-first border-2 border-[#e8432e] bg-white px-6 py-6 shadow-[0_16px_36px_-18px_rgba(17,17,17,0.22)] sm:col-span-2"
                    : "border border-black/[0.08] bg-[#faf9f7] px-5 py-5"
                }`}
              >
                <div>
                  <h3
                    className={`font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] ${
                      isHq ? "text-[23px]" : "text-[18px]"
                    }`}
                  >
                    {office.city}
                  </h3>
                  {isHq && (
                    <p className="mt-1 text-[12px] font-semibold text-[#111111]">
                      Head office
                    </p>
                  )}
                  <div className="mt-2 text-[12.5px] leading-[19px] text-[#555860]">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex flex-col gap-1">
                  <a
                    href={office.phoneHref}
                    className="w-fit text-[13px] font-bold text-[#111111]"
                  >
                    {office.phone}
                  </a>
                  {isHq && office.email && (
                    <a
                      href={`mailto:${office.email}`}
                      className="w-fit text-[13px] font-bold text-[#111111]"
                    >
                      {office.email}
                    </a>
                  )}
                </div>
              </address>
            );
          })}
        </div>
      </div>
    </div>
  );
}
