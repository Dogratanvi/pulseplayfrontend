"use client";

import { useEffect, useRef } from "react";

interface DotNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  glow: number;
  colorIdx: number;
}

// PulsePlay brand & pillar colors (IMAGINE cyan-teal, DESIGN magenta-purple, BUILD green, PERFORM royal blue)
const NODE_COLORS = [
  [0, 168, 214], // Imagine: cyan-teal
  [184, 61, 149], // Design: magenta-purple
  [0, 166, 81], // Build: emerald green
  [24, 72, 152], // Perform: royal blue
];

/**
 * Interactive Neural Dot Constellation background (non-box pattern).
 * Renders a crisp micro-dot field that ripples, glows in PulsePlay pastel accents,
 * and forms delicate hairline constellation links around the pointer.
 */
export function InteractiveNeuralDots({
  className = "",
}: {
  className?: string;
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
    let nodes: DotNode[] = [];
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const spacing = 32;
    const influenceRadius = 185;
    const linkRadius = 74;

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      const next: DotNode[] = [];
      for (let r = 0; r < rows; r++) {
        // Stagger odd rows slightly for an organic hexagonal dot lattice (no square boxes)
        const stagger = r % 2 === 1 ? spacing * 0.5 : 0;
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing + stagger;
          const by = offsetY + r * spacing;
          next.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            glow: 0,
            colorIdx: (c * 5 + r * 9) % NODE_COLORS.length,
          });
        }
      }
      nodes = next;
    };

    const getCenterSoftener = (x: number, y: number) => {
      const normDx = (x - width * 0.5) / Math.max(220, width * 0.25);
      const normDy = (y - height * 0.28) / 145;
      const dist = Math.hypot(normDx, normDy);
      return 0.26 + 0.74 * Math.min(1, Math.pow(dist, 1.35));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        const soften = getCenterSoftener(n.baseX, n.baseY);
        ctx.beginPath();
        ctx.arc(n.baseX, n.baseY, 1.4 + 0.4 * soften, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(17, 17, 17, ${(0.17 * soften).toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle ambient wave center orbiting softly around the outer flanks
      const waveX =
        width * 0.5 + Math.cos(time * 0.00055) * Math.min(width * 0.3, 360);
      const waveY = height * 0.38 + Math.sin(time * 0.00075) * 110;

      const activeX = pointer.active ? pointer.x : waveX;
      const activeY = pointer.active ? pointer.y : waveY;
      const activeRadius = pointer.active ? influenceRadius : 175;
      const activeStrength = pointer.active ? 1 : 0.68;

      const litNodes: DotNode[] = [];

      for (const n of nodes) {
        const dx = activeX - n.baseX;
        const dy = activeY - n.baseY;
        const dist = Math.hypot(dx, dy);

        let targetGlow = 0;
        let targetX = n.baseX;
        let targetY = n.baseY;

        if (dist < activeRadius) {
          const factor = 1 - dist / activeRadius;
          targetGlow = factor * activeStrength;
          // Subtle magnetic drift away from cursor / wave
          const push = factor * (pointer.active ? 7 : 3);
          const angle = Math.atan2(dy, dx);
          targetX = n.baseX - Math.cos(angle) * push;
          targetY = n.baseY - Math.sin(angle) * push;
        }

        n.glow += (targetGlow - n.glow) * (targetGlow > n.glow ? 0.24 : 0.06);
        n.x += (targetX - n.x) * 0.14;
        n.y += (targetY - n.y) * 0.14;

        if (n.glow > 0.08) {
          litNodes.push(n);
        }
      }

      // Delicate neural constellation hairlines between glowing nearby nodes
      ctx.lineWidth = 1.1;
      for (let i = 0; i < litNodes.length; i++) {
        const a = litNodes[i];
        const [r, g, b] = NODE_COLORS[a.colorIdx];
        const aSoften = getCenterSoftener(a.x, a.y);
        for (let j = i + 1; j < litNodes.length; j++) {
          const bNode = litNodes[j];
          const d = Math.hypot(a.x - bNode.x, a.y - bNode.y);
          if (d < linkRadius) {
            const alpha =
              Math.min(a.glow, bNode.glow) *
              (1 - d / linkRadius) *
              0.52 *
              (0.45 + 0.55 * aSoften);
            if (alpha > 0.015) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(bNode.x, bNode.y);
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
              ctx.stroke();
            }
          }
        }
      }

      // Render micro-dots (lighter in center behind headline text, richer around outer flanks & on hover)
      for (const n of nodes) {
        const soften = getCenterSoftener(n.x, n.y);
        const radius = 1.4 + 0.4 * soften + n.glow * 2.1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);

        if (n.glow > 0.03) {
          const [r, g, b] = NODE_COLORS[n.colorIdx];
          const glowOpacity = (0.2 + n.glow * 0.65) * (0.45 + 0.55 * soften);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${glowOpacity.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(17, 17, 17, ${(0.17 * soften).toFixed(3)})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: MouseEvent) => {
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

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    buildGrid();
    const ro = new ResizeObserver(buildGrid);
    ro.observe(canvas);

    if (reduceMotion) {
      drawStatic();
    } else {
      window.addEventListener("mousemove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    />
  );
}

