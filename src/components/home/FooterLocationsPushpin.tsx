"use client";

import { useEffect, useRef, useState } from "react";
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

export interface FooterOfficeLocation {
  city: string;
  accentColor: string;
  image: string;
  imageAlt: string;
  timeZone: string;
  timeZoneLabel: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
  email?: string;
  isHeadOffice?: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TimeParts {
  hours24: number;
  minutes: number;
  seconds: number;
  formatted: string;
}

function getTimePartsForZone(date: Date, timeZone: string): TimeParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);

  const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const hours24 = rawHour === 24 ? 0 : rawHour;
  const minutes = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const seconds = Number(parts.find((p) => p.type === "second")?.value ?? 0);

  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return {
    hours24,
    minutes,
    seconds,
    formatted,
  };
}

function OfficeAnalogClock({
  now,
  timeZone,
  timeZoneLabel,
}: {
  now: Date | null;
  timeZone: string;
  timeZoneLabel: string;
}) {
  const parts = now ? getTimePartsForZone(now, timeZone) : null;

  const hourAngle = parts ? ((parts.hours24 % 12) + parts.minutes / 60) * 30 : 0;
  const minuteAngle = parts ? (parts.minutes + parts.seconds / 60) * 6 : 0;
  const secondAngle = parts ? parts.seconds * 6 : 0;

  return (
    <div
      className="flex shrink-0 flex-col items-center gap-1"
      title={parts ? `${parts.formatted} (${timeZoneLabel})` : timeZoneLabel}
    >
      <svg
        width={52}
        height={50}
        viewBox="0 0 56 54"
        aria-label={
          parts
            ? `Local time ${parts.formatted} ${timeZoneLabel}`
            : `Local clock ${timeZoneLabel}`
        }
        className="block drop-shadow-[0_4px_10px_rgba(17,24,39,0.18)]"
      >
        {/* Minimal wristwatch crown on 3 o'clock side */}
        <rect x="49.5" y="24" width="3.5" height="6" rx="1.2" fill="#1f2937" />
        <rect x="48" y="25.2" width="2" height="3.6" fill="#4b5563" />

        {/* Outer sculpted dark bezel */}
        <circle cx="26" cy="27" r="23.5" fill="#111827" />
        <circle
          cx="26"
          cy="27"
          r="21"
          fill="#ffffff"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
        />
        {/* Subtle inner chapter ring */}
        <circle
          cx="26"
          cy="27"
          r="19.2"
          fill="none"
          stroke="rgba(17,24,39,0.08)"
          strokeWidth="0.75"
        />

        {/* 12 crisp hour markers (skip 12, 3, 6, 9 where bold numerals sit) */}
        {Array.from({ length: 12 }).map((_, i) => {
          if (i % 3 === 0) return null;
          return (
            <line
              key={i}
              x1="26"
              y1="9"
              x2="26"
              y2="11.6"
              stroke="rgba(17,24,39,0.45)"
              strokeWidth="1.2"
              strokeLinecap="round"
              transform={`rotate(${i * 30} 26 27)`}
            />
          );
        })}

        {/* Bold cardinal numerals */}
        <text
          x="26"
          y="14.2"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          fill="#111827"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          12
        </text>
        <text
          x="40.8"
          y="29.3"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          fill="#111827"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          3
        </text>
        <text
          x="26"
          y="44.2"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          fill="#111827"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          6
        </text>
        <text
          x="11.2"
          y="29.3"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          fill="#111827"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          9
        </text>

        {parts && (
          <>
            {/* Tapered hour hand */}
            <g transform={`rotate(${hourAngle} 26 27)`}>
              <path
                d="M24.6 28.5 L25.3 16.5 L26 15.4 L26.7 16.5 L27.4 28.5 Z"
                fill="#111827"
              />
            </g>

            {/* Tapered minute hand */}
            <g transform={`rotate(${minuteAngle} 26 27)`}>
              <path
                d="M25.1 29 L25.55 12.6 L26 11.4 L26.45 12.6 L26.9 29 Z"
                fill="#111827"
              />
            </g>

            {/* Coral-red sweeping second hand with counterweight */}
            <g transform={`rotate(${secondAngle} 26 27)`}>
              <line
                x1="26"
                y1="32"
                x2="26"
                y2="10.2"
                stroke="#e8432e"
                strokeWidth="1.05"
                strokeLinecap="round"
              />
              <circle cx="26" cy="31.5" r="1.15" fill="#e8432e" />
            </g>
          </>
        )}

        {/* Center pinion cap */}
        <circle cx="26" cy="27" r="2.2" fill="#e8432e" />
        <circle cx="26" cy="27" r="0.9" fill="#ffffff" />
      </svg>

      {/* High-contrast live time pill badge */}
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#111827] px-2 py-[3px] text-[10px] font-bold leading-none tracking-[0.02em] text-white shadow-[0_2px_6px_rgba(17,24,39,0.2)] tabular-nums">
        {parts ? parts.formatted : "--:--"}
        <span className="text-[8.5px] font-semibold text-white/75">
          {timeZoneLabel}
        </span>
      </span>
    </div>
  );
}

const BRAND_GRADIENT =
  "linear-gradient(100deg, #00BDF2 0%, #EC008C 22%, #9956A2 44%, #00A651 68%, #184898 86%, #00BDF2 100%)";

function InteractiveFooterWordmark({
  wordY,
  wordOpacity,
  reduceMotion,
}: {
  wordY: ReturnType<typeof useTransform<number, string>>;
  wordOpacity: ReturnType<typeof useTransform<number, number>>;
  reduceMotion: boolean | null;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const revealSize = useMotionValue(0);

  const smoothX = useSpring(cursorX, { stiffness: 160, damping: 24, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 160, damping: 24, mass: 0.45 });
  const smoothSize = useSpring(revealSize, { stiffness: 110, damping: 20, mass: 0.55 });

  // Tight glowing circle spotlight showing the brand gradient only around the cursor
  const colorMask = useMotionTemplate`radial-gradient(circle ${smoothSize}px at ${smoothX}px ${smoothY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 42%, rgba(0,0,0,0.4) 74%, rgba(0,0,0,0) 100%)`;
  const circleHaloBg = useMotionTemplate`radial-gradient(circle at ${smoothX}px ${smoothY}px, rgba(236,0,140,0.18) 0%, rgba(0,189,242,0.14) 38%, rgba(0,166,81,0.08) 64%, rgba(0,0,0,0) 100%)`;

  useEffect(() => {
    revealSize.set(isHovered ? 240 : 0);
  }, [isHovered, revealSize]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const wordmarkTextClass =
    "pb-[0.22em] text-center text-[8.8vw] font-extrabold leading-[1] tracking-[-0.055em] whitespace-nowrap";

  return (
    <motion.div
      ref={wrapRef}
      onPointerEnter={(e) => {
        if (wrapRef.current) {
          const rect = wrapRef.current.getBoundingClientRect();
          cursorX.jump(e.clientX - rect.left);
          cursorY.jump(e.clientY - rect.top);
        }
        setIsHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setIsHovered(false)}
      style={
        reduceMotion
          ? undefined
          : {
              y: wordY,
              opacity: wordOpacity,
            }
      }
      className="relative z-0 mx-auto -mb-[0.22em] w-fit cursor-default select-none px-4"
    >
      {/* Subtle circular ambient halo/shadow following cursor behind the letters */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            background: circleHaloBg,
            opacity: isHovered ? 1 : 0,
          }}
          className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full blur-2xl transition-opacity duration-300"
        />
      )}

      {/* Base crisp white wordmark (always visible) */}
      <p
        aria-hidden="true"
        className={`${wordmarkTextClass} text-white [text-shadow:0_10px_42px_rgba(17,17,17,0.16)]`}
      >
        PulsePlay Digital
      </p>

      {/* Circle-masked PulsePlay Digital brand gradient reveal on hover */}
      <motion.p
        aria-hidden="true"
        animate={
          isHovered && !reduceMotion
            ? { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
            : { backgroundPosition: "0% 50%" }
        }
        transition={
          isHovered && !reduceMotion
            ? { duration: 4.5, ease: "easeInOut", repeat: Infinity }
            : { duration: 0.4 }
        }
        style={{
          backgroundImage: BRAND_GRADIENT,
          backgroundSize: "200% 100%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          ...(reduceMotion
            ? { opacity: isHovered ? 1 : 0, transition: "opacity 350ms ease" }
            : {
                WebkitMaskImage: colorMask,
                maskImage: colorMask,
              }),
        }}
        className={`pointer-events-none absolute inset-0 px-4 ${wordmarkTextClass}`}
      >
        PulsePlay Digital
      </motion.p>
    </motion.div>
  );
}

export function FooterMountainScene({
  offices,
}: {
  offices: FooterOfficeLocation[];
}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const defaultCity =
    offices.find((office) => office.isHeadOffice)?.city ?? offices[0]?.city ?? "";
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  // Live 1-second tick for all city analog clocks (client-only to avoid hydration mismatch)
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const activeCity = hoveredCity ?? defaultCity;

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
      {/* Compact Wordmark + Swappable Panoramic Location Scene */}
      <div className="relative w-full pt-4 sm:pt-6 md:pt-8">
        {/* Giant white wordmark rising behind the active location silhouette */}
        <InteractiveFooterWordmark
          wordY={wordY}
          wordOpacity={wordOpacity}
          reduceMotion={reduceMotion}
        />

        {/* Crossfading panoramic image stack — pointer-events-none lets upper wordmark stay hoverable through transparent sky */}
        <div
          ref={mountRef}
          className="pointer-events-none relative left-1/2 z-10 -mt-[1.4vw] w-[max(100%,780px)] -translate-x-1/2 md:-mb-[9vw] lg:-mb-[10vw]"
        >
          <div className="relative aspect-[1920/887] w-full overflow-hidden">
            {offices.map((office) => {
              const isCurrent = office.city === activeCity;
              return (
                <img
                  key={office.city}
                  src={office.image}
                  width={1920}
                  height={887}
                  alt={office.imageAlt}
                  aria-hidden={!isCurrent}
                  loading={office.city === defaultCity ? "eager" : "lazy"}
                  className={`absolute inset-0 block h-full w-full select-none object-cover object-bottom transition-all duration-700 ease-out [filter:saturate(1.06)_contrast(1.04)] ${
                    isCurrent
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-[1.03] opacity-0"
                  }`}
                />
              );
            })}
          </div>

          {/* Subtle mist fade blending right into the white bottom bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[9vw] h-[16%] bg-gradient-to-b from-transparent via-white/40 to-white lg:bottom-[10vw]"
          />

          {/* 4 Office Cards sitting DIRECTLY ON TOP of the lower scene */}
          <div className="pointer-events-none relative z-20 hidden w-full px-6 md:absolute md:inset-x-0 md:bottom-[calc(9vw+20px)] md:block lg:bottom-[calc(10vw+22px)]">
            <div
              onMouseLeave={() => setHoveredCity(null)}
              className="pointer-events-auto mx-auto grid max-w-[1160px] grid-cols-[1.28fr_1fr_1fr_1fr] items-end gap-3.5"
            >
              {offices.map((office, idx) => {
                const isHq = Boolean(office.isHeadOffice);
                const isActiveCard = office.city === activeCity;
                return (
                  <motion.address
                    key={office.city}
                    tabIndex={0}
                    onMouseEnter={() => setHoveredCity(office.city)}
                    onFocus={() => setHoveredCity(office.city)}
                    onBlur={() => setHoveredCity(null)}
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
                    style={{
                      borderColor: isActiveCard
                        ? office.accentColor
                        : undefined,
                    }}
                    className={`not-italic flex cursor-pointer flex-col justify-between rounded-[18px] outline-none transition-all duration-300 ${
                      isHq
                        ? "border-2 bg-white px-6 py-6 shadow-[0_24px_48px_-18px_rgba(8,24,44,0.45)]"
                        : "border-2 border-white/95 bg-white/95 px-5 py-4.5 shadow-[0_20px_42px_-20px_rgba(8,24,44,0.42)] backdrop-blur-sm hover:shadow-[0_24px_48px_-18px_rgba(8,24,44,0.5)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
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
                        </div>

                        <OfficeAnalogClock
                          now={now}
                          timeZone={office.timeZone}
                          timeZoneLabel={office.timeZoneLabel}
                        />
                      </div>

                      <div className="mt-2 text-[12px] leading-[17.5px] text-[#555860]">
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

      {/* Mobile / Small Tablet stacked Office Cards below scene */}
      <div className="relative z-20 bg-white px-5 pb-8 pt-4 md:hidden">
        <div className="mx-auto grid max-w-[540px] grid-cols-1 gap-4 sm:grid-cols-2">
          {offices.map((office) => {
            const isHq = Boolean(office.isHeadOffice);
            const isActiveCard = office.city === activeCity;
            return (
              <address
                key={`mob-${office.city}`}
                onClick={() =>
                  setHoveredCity((prev) =>
                    prev === office.city ? null : office.city
                  )
                }
                style={{
                  borderColor: isActiveCard ? office.accentColor : undefined,
                }}
                className={`not-italic flex cursor-pointer flex-col justify-between rounded-[20px] transition-colors ${
                  isHq
                    ? "order-first border-2 bg-white px-6 py-6 shadow-[0_16px_36px_-18px_rgba(17,17,17,0.22)] sm:col-span-2"
                    : "border-2 border-black/[0.08] bg-[#faf9f7] px-5 py-5"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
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
                    </div>
                    <OfficeAnalogClock
                      now={now}
                      timeZone={office.timeZone}
                      timeZoneLabel={office.timeZoneLabel}
                    />
                  </div>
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
