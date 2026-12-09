"use client";

import { useEffect, useRef } from "react";

type ShapeKind = 0 | 1 | 2; // 0 = triangle, 1 = square, 2 = circle

interface MatrixCell {
  x: number;
  y: number;
  col: number;
  row: number;
  isText: boolean;
  fadeY: number;
  energy: number;
  colorIdx: number;
}

// PulsePlay brand & 4-pillar colors (IMAGINE cyan-teal, DESIGN magenta-purple, BUILD green, PERFORM royal blue)
const HEADER_LOGO_COLORS: [number, number, number][] = [
  [0, 168, 214], // Imagine: cyan-teal
  [236, 0, 140], // Header Logo Magenta Pink
  [153, 86, 162], // Design: purple violet
  [0, 166, 81], // Build: emerald green
  [24, 72, 152], // Perform: royal blue
];

const LIGHT_INK: [number, number, number] = [17, 17, 17];

/**
 * Interactive shape-matrix footer wordmark:
 * starts soft/light like the original watermark and blooms into
 * PulsePlay Digital's header logo colors on hover across triangles,
 * squares, and circles aligned to the footer container.
 */
export function FooterShapeMatrixText({
  text = "PulsePlay Digital",
}: {
  text?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cells: MatrixCell[] = [];
    let rafId = 0;
    let disposed = false;
    let cellStep = 8;
    let baseRadius = 2.7;

    const pointer = { x: -9999, y: -9999, active: false };

    const buildMatrix = () => {
      if (disposed) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      if (!width || !height) return;

      cellStep = width < 640 ? 4.5 : width < 1024 ? 6.5 : 8;
      baseRadius = cellStep * 0.34;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen text mask canvas so "PulsePlay Digital" spans the full footer container width
      const maskCanvas = document.createElement("canvas");
      maskCanvas.width = width;
      maskCanvas.height = height;
      const mctx = maskCanvas.getContext("2d");
      if (!mctx) return;

      const fontFamily =
        getComputedStyle(document.body).fontFamily ||
        '"Manrope", Arial, sans-serif';
      const targetWidth = width * 0.96;

      mctx.font = `800 100px ${fontFamily}`;
      const refMeasured = mctx.measureText(text).width || 1;
      const fontSize = Math.min(
        height * 0.78,
        100 * (targetWidth / refMeasured)
      );

      mctx.clearRect(0, 0, width, height);
      mctx.fillStyle = "#000000";
      mctx.textAlign = "center";
      mctx.textBaseline = "bottom";
      mctx.font = `800 ${fontSize}px ${fontFamily}`;
      const baselineY = height - Math.max(8, height * 0.08);
      mctx.fillText(text, width / 2, baselineY);

      const imgData = mctx.getImageData(0, 0, width, height).data;

      const cols = Math.floor(width / cellStep);
      const rows = Math.floor(height / cellStep);
      const offsetX = (width - (cols - 1) * cellStep) / 2;
      const offsetY = (height - (rows - 1) * cellStep) / 2;

      const next: MatrixCell[] = [];
      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * cellStep;
        const py = Math.min(height - 1, Math.max(0, Math.round(y)));
        const normalizedY = r / Math.max(1, rows - 1);
        const fadeY = Math.min(1, Math.max(0, (normalizedY - 0.06) / 0.36));

        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * cellStep;
          const px = Math.min(width - 1, Math.max(0, Math.round(x)));
          const alpha = imgData[(py * width + px) * 4 + 3];
          const isText = alpha > 110;

          // Map left-to-right across the 5 PulsePlay header logo colors
          const colorBand = Math.floor(
            ((c / Math.max(1, cols)) * HEADER_LOGO_COLORS.length +
              Math.sin(r * 0.22) * 0.35 +
              HEADER_LOGO_COLORS.length) %
              HEADER_LOGO_COLORS.length
          );

          next.push({
            x,
            y,
            col: c,
            row: r,
            isText,
            fadeY,
            energy: 0,
            colorIdx: colorBand,
          });
        }
      }

      cells = next;
    };

    const drawShape = (
      kind: ShapeKind,
      cx: number,
      cy: number,
      size: number
    ) => {
      if (kind === 2) {
        ctx.beginPath();
        ctx.arc(cx, cy, size, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === 1) {
        const d = size * 1.72;
        ctx.fillRect(cx - d / 2, cy - d / 2, d, d);
      } else {
        const h = size * 1.1;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h);
        ctx.lineTo(cx + size * 1.02, cy + h * 0.85);
        ctx.lineTo(cx - size * 1.02, cy + h * 0.85);
        ctx.closePath();
        ctx.fill();
      }
    };

    const pickShape = (col: number, row: number, phase: number): ShapeKind => {
      const field =
        Math.sin(col * 0.14 + row * 0.09 + phase * 0.7) +
        Math.cos(col * 0.08 - row * 0.14 - phase * 0.45);
      if (field < -0.32) return 0; // triangle
      if (field > 0.32) return 2; // circle
      return 1; // square
    };

    const renderFrame = (time: number, staticOnly = false) => {
      ctx.clearRect(0, 0, width, height);

      const wavePhase = staticOnly ? 0 : time * 0.0012;
      const pointerRadius = Math.max(120, width * 0.14);

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        if (cell.fadeY <= 0.01 && !cell.isText) continue;

        let targetEnergy = 0;
        if (pointer.active && !staticOnly) {
          const dist = Math.hypot(pointer.x - cell.x, pointer.y - cell.y);
          if (dist < pointerRadius) {
            targetEnergy = Math.pow(1 - dist / pointerRadius, 0.85);
          }
        }

        if (!staticOnly) {
          cell.energy +=
            (targetEnergy - cell.energy) *
            (targetEnergy > cell.energy ? 0.32 : 0.04);
        }

        // Gentle rolling wave even while resting
        const wave =
          0.5 +
          0.5 *
            Math.sin(
              cell.col * 0.1 - cell.row * 0.08 - wavePhase * 1.55
            );
        const shapeKind = pickShape(cell.col, cell.row, wavePhase * 0.5);

        const [cr, cg, cb] = HEADER_LOGO_COLORS[cell.colorIdx];
        const [lr, lg, lb] = LIGHT_INK;

        if (cell.isText) {
          // Rest light/subtle grey; on hover fill vividly with PulsePlay header logo colors
          const colorMix = Math.min(1, cell.energy * 1.35);
          const r = Math.round(lr + (cr - lr) * colorMix);
          const g = Math.round(lg + (cg - lg) * colorMix);
          const b = Math.round(lb + (cb - lb) * colorMix);

          const baseLightAlpha = 0.075 + wave * 0.04;
          const alpha = Math.min(
            0.98,
            baseLightAlpha + cell.energy * 0.88
          );
          const scale = 0.94 + wave * 0.08 + cell.energy * 0.28;

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          drawShape(shapeKind, cell.x, cell.y, baseRadius * scale);
        } else {
          // Subtle light matrix outside text, gently tinted along hovered edges
          const baseBgAlpha = (0.026 + wave * 0.018) * cell.fadeY;
          const hoverBoost = cell.energy * 0.28 * cell.fadeY;

          if (cell.energy > 0.04) {
            const mix = Math.min(1, cell.energy * 1.2);
            const r = Math.round(lr + (cr - lr) * mix);
            const g = Math.round(lg + (cg - lg) * mix);
            const b = Math.round(lb + (cb - lb) * mix);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(baseBgAlpha + hoverBoost).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(${lr}, ${lg}, ${lb}, ${baseBgAlpha.toFixed(3)})`;
          }

          const scale = 0.72 + wave * 0.08 + cell.energy * 0.35;
          drawShape(shapeKind, cell.x, cell.y, baseRadius * scale);
        }
      }

      if (!staticOnly) {
        rafId = requestAnimationFrame((t) => renderFrame(t, false));
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    buildMatrix();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        buildMatrix();
        if (reduceMotion) renderFrame(0, true);
      });
    }

    const ro = new ResizeObserver(() => {
      buildMatrix();
      if (reduceMotion) renderFrame(0, true);
    });
    ro.observe(canvas);

    if (reduceMotion) {
      renderFrame(0, true);
    } else {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
      rafId = requestAnimationFrame((t) => renderFrame(t, false));
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [text]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-6 h-[100px] w-full max-w-[1520px] select-none overflow-hidden px-6 sm:h-[145px] md:px-10 lg:h-[185px] xl:h-[225px]"
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
