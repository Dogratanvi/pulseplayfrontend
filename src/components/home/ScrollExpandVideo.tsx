"use client";

import { useEffect, useRef, useState } from "react";

/**
 * GPU-composited, lerp-smoothed full-width video expansion on scroll.
 * Updates DOM transform directly via ref (zero React re-renders, zero layout reflow)
 * so scrolling is completely jerk-free and expands smoothly to 100% viewport width.
 */
export function ScrollExpandVideo() {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playBtnRef = useRef<HTMLButtonElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      card.style.transform = "scale(1)";
      card.style.borderRadius = "0px";
      return;
    }

    let current = 0;
    let target = 0;
    let rafId = 0;

    const getInitialScale = () => {
      const vw = window.innerWidth || 1440;
      // Visually ~504px wide on desktop, ~88% on mobile
      return Math.min(Math.max(504 / vw, 0.35), 0.88);
    };

    const applyTransform = (p: number) => {
      const minScale = getInitialScale();
      const scale = minScale + p * (1 - minScale);
      // Compensate border radius so it looks like ~20px when scaled down and 0px at full width
      const radius = Math.round(((1 - p) * 20) / scale);

      card.style.transform = `scale(${scale.toFixed(4)})`;
      card.style.borderRadius = `${radius}px`;

      if (playBtnRef.current) {
        // Keep play button visually consistent while scaling
        const btnScale = (0.75 / scale) * (1 + p * 0.15);
        playBtnRef.current.style.transform = `translate(-50%, -50%) scale(${btnScale.toFixed(4)})`;
      }
    };

    const tick = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      target = Math.min(Math.max(scrollY / 420, 0), 1);

      // Smooth exponential lerp eliminates mouse-wheel stepping/jerk
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.0005) {
        current = target;
      }

      applyTransform(current);

      if (Math.abs(target - current) > 0.0005) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Set initial state immediately
    applyTransform(0);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative flex w-full justify-center overflow-hidden">
      <div
        ref={cardRef}
        style={{
          transformOrigin: "top center",
          transform: "scale(0.36)",
          borderRadius: "48px",
        }}
        className="group relative h-[380px] w-full overflow-hidden border border-[#1e1e1e] bg-black shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28)] will-change-transform sm:h-[520px] md:h-[660px] xl:h-[800px]"
      >
        <video
          ref={videoRef}
          src="/images/hero-section-video.mp4"
          poster="/images/home/9a985.png"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onClick={togglePlayback}
          className="absolute inset-0 size-full cursor-pointer object-cover"
        />
        <button
          ref={playBtnRef}
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause overview video" : "Play overview video"}
          style={{
            transform: "translate(-50%, -50%)",
          }}
          className={`absolute left-1/2 top-1/2 size-[56px] cursor-pointer transition-opacity duration-200 will-change-transform ${isPlaying ? "opacity-0 group-hover:opacity-90" : "opacity-100"
            }`}
        >

        </button>
      </div>
    </div>
  );
}
