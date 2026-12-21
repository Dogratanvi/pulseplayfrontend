"use client";

import { useEffect, useRef, useState } from "react";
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
      className="flex shrink-0 flex-col items-end gap-0.5"
      title={parts ? `${parts.formatted} (${timeZoneLabel})` : timeZoneLabel}
    >
      <svg
        width={40}
        height={40}
        viewBox="0 0 48 48"
        aria-label={
          parts
            ? `Local time ${parts.formatted} ${timeZoneLabel}`
            : `Local clock ${timeZoneLabel}`
        }
        className="block rounded-full shadow-[0_2px_8px_-2px_rgba(17,24,39,0.16)]"
      >
        <circle
          cx="24"
          cy="24"
          r="22.5"
          fill="#f8fafc"
          stroke="rgba(17,24,39,0.12)"
          strokeWidth="1.5"
        />

        {/* 12 hour tick marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const isMajor = i % 3 === 0;
          return (
            <line
              key={i}
              x1="24"
              y1={isMajor ? 4.5 : 5.5}
              x2="24"
              y2={isMajor ? 8.5 : 7.5}
              stroke={isMajor ? "#111827" : "rgba(17,24,39,0.35)"}
              strokeWidth={isMajor ? 1.7 : 1}
              strokeLinecap="round"
              transform={`rotate(${i * 30} 24 24)`}
            />
          );
        })}

        {parts && (
          <>
            {/* Hour hand */}
            <line
              x1="24"
              y1="24"
              x2="24"
              y2="13.5"
              stroke="#111827"
              strokeWidth="2.4"
              strokeLinecap="round"
              transform={`rotate(${hourAngle} 24 24)`}
            />

            {/* Minute hand */}
            <line
              x1="24"
              y1="24"
              x2="24"
              y2="9.5"
              stroke="#111827"
              strokeWidth="1.6"
              strokeLinecap="round"
              transform={`rotate(${minuteAngle} 24 24)`}
            />

            {/* Second hand */}
            <line
              x1="24"
              y1="27"
              x2="24"
              y2="8"
              stroke="#e8432e"
              strokeWidth="1"
              strokeLinecap="round"
              transform={`rotate(${secondAngle} 24 24)`}
            />
          </>
        )}

        <circle cx="24" cy="24" r="2" fill="#e8432e" />
        <circle cx="24" cy="24" r="0.8" fill="#ffffff" />
      </svg>

      <span className="whitespace-nowrap text-[10px] font-semibold leading-none tracking-[0.02em] text-[#555860] tabular-nums">
        {parts ? parts.formatted : `--:--`} {timeZoneLabel}
      </span>
    </div>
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

        {/* Crossfading panoramic image stack — all preloaded in DOM for instant hover transitions */}
        <div
          ref={mountRef}
          className="relative left-1/2 z-10 -mt-[1.4vw] w-[max(100%,780px)] -translate-x-1/2 md:-mb-[9vw] lg:-mb-[10vw]"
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
              className="pointer-events-auto mx-auto grid max-w-[1160px] grid-cols-[1fr_1.28fr_1fr_1fr] items-end gap-3.5"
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
