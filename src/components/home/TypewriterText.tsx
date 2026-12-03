"use client";

import { useEffect, useState } from "react";

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  pauseMs?: number;
  loop?: boolean;
  className?: string;
}

/**
 * Types out text character-by-character with a blinking cursor,
 * looping smoothly by default while keeping the full string accessible.
 */
export function TypewriterText({
  text,
  speedMs = 45,
  startDelayMs = 200,
  pauseMs = 1800,
  loop = true,
  className = "",
}: TypewriterTextProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setCount(text.length);
      setDone(true);
      return;
    }

    let timerId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    let current = 0;
    let phase: "typing" | "pausing" | "deleting" = "typing";

    const deleteSpeed = Math.max(22, Math.floor(speedMs * 0.55));

    const tick = () => {
      if (cancelled) return;

      if (phase === "typing") {
        current += 1;
        setCount(current);
        if (current >= text.length) {
          if (!loop) {
            setDone(true);
            return;
          }
          phase = "pausing";
          timerId = setTimeout(tick, pauseMs);
        } else {
          timerId = setTimeout(tick, speedMs);
        }
      } else if (phase === "pausing") {
        phase = "deleting";
        timerId = setTimeout(tick, deleteSpeed);
      } else {
        current -= 1;
        setCount(current);
        if (current <= 0) {
          phase = "typing";
          timerId = setTimeout(tick, 350);
        } else {
          timerId = setTimeout(tick, deleteSpeed);
        }
      }
    };

    timerId = setTimeout(tick, startDelayMs);

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [text, speedMs, startDelayMs, pauseMs, loop]);

  return (
    <span className={`relative inline-flex items-center whitespace-nowrap ${className}`}>
      <span className="sr-only">{text}</span>
      {/* Invisible placeholder preserves exact pill width during typing */}
      <span aria-hidden="true" className="invisible select-none whitespace-nowrap">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0 flex items-center whitespace-nowrap">
        <span>{text.slice(0, count)}</span>
        <span
          className={`ml-[1px] inline-block h-[13px] w-[1.5px] shrink-0 bg-[#1e1e1e] transition-opacity duration-300 ${
            done ? "opacity-0" : "animate-pulse opacity-80"
          }`}
        />
      </span>
    </span>
  );
}
