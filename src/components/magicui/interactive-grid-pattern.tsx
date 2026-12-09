"use client";

import React from "react";

interface InteractiveGridPatternProps extends React.SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  squares?: [number, number]; // [horizontal, vertical]
  className?: string;
  squaresClassName?: string;
  showCrosshairs?: boolean;
}

const PASTEL_HOVER_CLASSES = [
  "hover:fill-[#818cf8]/55 hover:stroke-[#6366f1]/45", // indigo / lavender
  "hover:fill-[#fb923c]/45 hover:stroke-[#f97316]/40", // warm peach
  "hover:fill-[#34d399]/45 hover:stroke-[#10b981]/40", // mint emerald
  "hover:fill-[#38bdf8]/50 hover:stroke-[#0ea5e9]/40", // sky blue
  "hover:fill-[#f472b6]/45 hover:stroke-[#ec4899]/40", // soft rose
];

const AMBIENT_BOX_CLASSES = [
  "fill-[#dcd6f4]/35",
  "fill-[#f9dcc4]/35",
  "fill-[#cfe8da]/35",
  "fill-[#d3e7f2]/35",
  "fill-[#fae2ec]/35",
];

/**
 * Interactive architectural box-grid pattern for PulsePlay hero.
 * Combines subtle pre-tinted ambient boxes, intersection crosshairs,
 * and a zero-JS multi-pastel hover trail that smoothly fades out.
 */
export function InteractiveGridPattern({
  width = 44,
  height = 44,
  squares = [48, 18],
  className = "",
  squaresClassName = "",
  showCrosshairs = true,
  ...props
}: InteractiveGridPatternProps) {
  const [horizontal, vertical] = squares;

  return (
    <svg
      width={width * horizontal}
      height={height * vertical}
      className={`pointer-events-auto absolute inset-0 ${className}`}
      {...props}
    >
      {Array.from({ length: horizontal * vertical }).map((_, index) => {
        const col = index % horizontal;
        const row = Math.floor(index / horizontal);
        const x = col * width;
        const y = row * height;

        // Deterministic sparse ambient boxes so the grid has depth before hovering
        const hash = (col * 13 + row * 29 + col * row * 3) % 37;
        const isAmbient =
          hash === 3 || hash === 14 || hash === 26;
        const paletteIdx = (col * 7 + row * 11) % PASTEL_HOVER_CLASSES.length;

        const baseFillClass = isAmbient
          ? AMBIENT_BOX_CLASSES[paletteIdx]
          : "fill-transparent";

        const hoverClass =
          squaresClassName || PASTEL_HOVER_CLASSES[paletteIdx];

        return (
          <rect
            key={index}
            x={x}
            y={y}
            width={width}
            height={height}
            rx={4}
            className={`stroke-[rgba(17,17,17,0.055)] transition-all duration-150 ease-out [&:not(:hover)]:duration-[1100ms] ${baseFillClass} ${hoverClass}`}
          />
        );
      })}

      {/* Subtle architectural + crosshairs at every 4th intersection */}
      {showCrosshairs &&
        Array.from({ length: horizontal * vertical }).map((_, index) => {
          const col = index % horizontal;
          const row = Math.floor(index / horizontal);
          if (col === 0 || row === 0 || col % 4 !== 0 || row % 4 !== 0) {
            return null;
          }
          const cx = col * width;
          const cy = row * height;
          return (
            <path
              key={`cross-${col}-${row}`}
              d={`M${cx - 3.5} ${cy}H${cx + 3.5}M${cx} ${cy - 3.5}V${cy + 3.5}`}
              className="pointer-events-none stroke-[rgba(17,17,17,0.16)]"
              strokeWidth={1}
              strokeLinecap="round"
            />
          );
        })}
    </svg>
  );
}
