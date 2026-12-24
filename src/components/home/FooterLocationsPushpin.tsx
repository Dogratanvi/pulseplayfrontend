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
  countryCode?: "IN" | "AE" | "US";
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

function CountryFlag({ code }: { code?: "IN" | "AE" | "US" }) {
  if (!code) return null;

  if (code === "IN") {
    return (
      <span
        aria-label="India"
        title="India"
        className="inline-flex h-[15px] w-[22px] shrink-0 overflow-hidden rounded-[3px] border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
      >
        <svg viewBox="0 0 22 15" className="h-full w-full" aria-hidden="true">
          <rect width="22" height="5" fill="#FF9933" />
          <rect y="5" width="22" height="5" fill="#FFFFFF" />
          <rect y="10" width="22" height="5" fill="#138808" />
          <circle cx="11" cy="7.5" r="1.7" fill="none" stroke="#000080" strokeWidth="0.6" />
          <circle cx="11" cy="7.5" r="0.45" fill="#000080" />
        </svg>
      </span>
    );
  }

  if (code === "AE") {
    return (
      <span
        aria-label="United Arab Emirates"
        title="United Arab Emirates"
        className="inline-flex h-[15px] w-[22px] shrink-0 overflow-hidden rounded-[3px] border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
      >
        <svg viewBox="0 0 22 15" className="h-full w-full" aria-hidden="true">
          <rect x="6" width="16" height="5" fill="#00732F" />
          <rect x="6" y="5" width="16" height="5" fill="#FFFFFF" />
          <rect x="6" y="10" width="16" height="5" fill="#000000" />
          <rect width="6" height="15" fill="#FF0000" />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-label="United States"
      title="United States"
      className="inline-flex h-[15px] w-[22px] shrink-0 overflow-hidden rounded-[3px] border border-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
    >
      <svg viewBox="0 0 22 15" className="h-full w-full" aria-hidden="true">
        <rect width="22" height="15" fill="#FFFFFF" />
        <rect width="22" height="1.5" y="0" fill="#B22234" />
        <rect width="22" height="1.5" y="3" fill="#B22234" />
        <rect width="22" height="1.5" y="6" fill="#B22234" />
        <rect width="22" height="1.5" y="9" fill="#B22234" />
        <rect width="22" height="1.5" y="12" fill="#B22234" />
        <rect width="10" height="8" fill="#3C3B6E" />
        <g fill="#FFFFFF">
          <circle cx="2" cy="2" r="0.55" />
          <circle cx="4.5" cy="2" r="0.55" />
          <circle cx="7" cy="2" r="0.55" />
          <circle cx="3.2" cy="4" r="0.55" />
          <circle cx="5.8" cy="4" r="0.55" />
          <circle cx="8.2" cy="4" r="0.55" />
          <circle cx="2" cy="6" r="0.55" />
          <circle cx="4.5" cy="6" r="0.55" />
          <circle cx="7" cy="6" r="0.55" />
        </g>
      </svg>
    </span>
  );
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
  accentColor,
}: {
  now: Date | null;
  timeZone: string;
  timeZoneLabel: string;
  accentColor: string;
}) {
  const parts = now ? getTimePartsForZone(now, timeZone) : null;

  const hourAngle = parts ? ((parts.hours24 % 12) + parts.minutes / 60) * 30 : 0;
  const minuteAngle = parts ? (parts.minutes + parts.seconds / 60) * 6 : 0;
  const secondAngle = parts ? parts.seconds * 6 : 0;

  return (
    <div
      className="flex shrink-0 flex-col items-center gap-1.5"
      title={parts ? `${parts.formatted} (${timeZoneLabel})` : timeZoneLabel}
    >
      <div className="flex size-[44px] items-center justify-center rounded-full border border-black/[0.08] bg-white/95 shadow-[0_6px_16px_-6px_rgba(17,24,39,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]">
        <svg
          width={40}
          height={40}
          viewBox="0 0 40 40"
          aria-label={
            parts
              ? `Local time ${parts.formatted} ${timeZoneLabel}`
              : `Local clock ${timeZoneLabel}`
          }
          className="block"
        >
          {/* Minimalist Braun-inspired tick marks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const isCardinal = i % 3 === 0;
            return (
              <line
                key={i}
                x1="20"
                y1={isCardinal ? "3.2" : "4.2"}
                x2="20"
                y2={isCardinal ? "6.6" : "5.8"}
                stroke={isCardinal ? "#111827" : "rgba(17,24,39,0.28)"}
                strokeWidth={isCardinal ? "1.35" : "0.9"}
                strokeLinecap="round"
                transform={`rotate(${i * 30} 20 20)`}
              />
            );
          })}

          {parts && (
            <>
              {/* Clean capsule hour hand */}
              <line
                x1="20"
                y1="20"
                x2="20"
                y2="11.2"
                stroke="#111827"
                strokeWidth="2.1"
                strokeLinecap="round"
                transform={`rotate(${hourAngle} 20 20)`}
              />

              {/* Clean capsule minute hand */}
              <line
                x1="20"
                y1="20"
                x2="20"
                y2="7.6"
                stroke="#111827"
                strokeWidth="1.45"
                strokeLinecap="round"
                transform={`rotate(${minuteAngle} 20 20)`}
              />

              {/* Refined accent second hand */}
              <line
                x1="20"
                y1="23.2"
                x2="20"
                y2="6.2"
                stroke={accentColor}
                strokeWidth="0.9"
                strokeLinecap="round"
                transform={`rotate(${secondAngle} 20 20)`}
              />
            </>
          )}

          {/* Subtle center pin */}
          <circle cx="20" cy="20" r="1.9" fill={accentColor} />
          <circle cx="20" cy="20" r="0.7" fill="#ffffff" />
        </svg>
      </div>

      {/* Crisp light frosted live time pill */}
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-black/[0.07] bg-white/90 px-2 py-[3px] text-[9.5px] font-semibold leading-none tracking-[0.02em] text-[#111827] shadow-[0_2px_6px_rgba(17,24,39,0.08)] tabular-nums">
        {parts ? parts.formatted : "--:--"}
        <span className="text-[8.5px] font-medium text-[#6b7280]">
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

  const defaultOffice =
    offices.find((office) => office.isHeadOffice) ?? offices[0];
  const defaultCity = defaultOffice?.city ?? "";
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
            {defaultOffice && (
              <img
                src={defaultOffice.image}
                width={1920}
                height={887}
                alt={defaultOffice.imageAlt}
                loading="eager"
                className="absolute inset-0 block h-full w-full select-none object-cover object-bottom [filter:saturate(1.06)_contrast(1.04)]"
              />
            )}
          </div>

          {/* Subtle mist fade blending right into the white bottom bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[9vw] h-[16%] bg-gradient-to-b from-transparent via-white/40 to-white lg:bottom-[10vw]"
          />

          {/* 4 Office Cards sitting DIRECTLY ON TOP of the lower scene */}
          <div className="pointer-events-none relative z-20 hidden w-full px-6 md:absolute md:inset-x-0 md:bottom-[calc(9vw+20px)] md:block md:px-10 lg:bottom-[calc(10vw+22px)]">
            <div
              onMouseLeave={() => setHoveredCity(null)}
              className="pointer-events-auto mx-auto grid max-w-[1440px] grid-cols-4 items-stretch gap-3.5"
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
                    className={`not-italic flex h-full cursor-pointer flex-col justify-between rounded-[18px] border-2 px-6 py-5 backdrop-blur-md outline-none transition-all duration-300 ${isActiveCard
                        ? "bg-white/90 shadow-[0_24px_48px_-18px_rgba(8,24,44,0.28)]"
                        : "border-white/75 bg-white/78 shadow-[0_20px_42px_-20px_rgba(8,24,44,0.2)] hover:bg-white/90 hover:shadow-[0_24px_48px_-18px_rgba(8,24,44,0.3)]"
                      }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="mb-2 flex items-center gap-2">
                            <CountryFlag code={office.countryCode} />
                            {isHq && (
                              <span className="rounded-full bg-[#111111]/[0.06] px-2 py-[2px] text-[10px] font-semibold text-[#333333]">
                                Head office
                              </span>
                            )}
                          </div>
                          <h3 className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111]">
                            {office.city}
                          </h3>
                        </div>

                        <OfficeAnalogClock
                          now={now}
                          timeZone={office.timeZone}
                          timeZoneLabel={office.timeZoneLabel}
                          accentColor={office.accentColor}
                        />
                      </div>

                      <div className="mt-2.5 text-[12px] leading-[18px] text-[#3f444d]">
                        {office.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-0.5">
                      <a
                        href={office.phoneHref}
                        className="inline-block w-fit text-[12.5px] font-bold text-[#111111] underline-offset-4 transition-colors hover:text-[#e8432e] hover:underline"
                      >
                        {office.phone}
                      </a>
                      {office.email && (
                        <a
                          href={`mailto:${office.email}`}
                          className="inline-block w-fit text-[12.5px] font-semibold text-[#374151] underline-offset-4 transition-colors hover:text-[#111111] hover:underline"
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
                className={`not-italic flex h-full cursor-pointer flex-col justify-between rounded-[20px] border-2 px-6 py-6 transition-colors ${isHq
                    ? "order-first bg-white shadow-[0_16px_36px_-18px_rgba(17,17,17,0.22)]"
                    : "border-black/[0.08] bg-[#faf9f7]"
                  }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="mb-2 flex items-center gap-2">
                        <CountryFlag code={office.countryCode} />
                        {isHq && (
                          <span className="rounded-full bg-[#111111]/[0.06] px-2 py-[2px] text-[10px] font-semibold text-[#333333]">
                            Head office
                          </span>
                        )}
                      </div>
                      <h3 className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111]">
                        {office.city}
                      </h3>
                    </div>
                    <OfficeAnalogClock
                      now={now}
                      timeZone={office.timeZone}
                      timeZoneLabel={office.timeZoneLabel}
                      accentColor={office.accentColor}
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
                  {office.email && (
                    <a
                      href={`mailto:${office.email}`}
                      className="w-fit text-[12.5px] font-semibold text-[#374151]"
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
