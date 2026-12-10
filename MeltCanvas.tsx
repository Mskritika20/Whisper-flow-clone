"use client";

import React, { useEffect, useRef } from "react";

interface MeltCanvasProps {
  palette?:
    | "warm"
    | "pine"
    | "sunset"
    | "portrait"
    | "sunlit-portrait"
    | "workspace-amber";
  className?: string;
  animate?: boolean;
}

const PALETTES: Record<
  NonNullable<MeltCanvasProps["palette"]>,
  Array<{ x: number; y: number; r: number; color: string }>
> = {
  warm: [
    { x: 0.2, y: 0.25, r: 0.65, color: "rgba(255, 108, 76, 0.72)" },
    { x: 0.78, y: 0.22, r: 0.6, color: "rgba(255, 169, 70, 0.7)" },
    { x: 0.55, y: 0.75, r: 0.72, color: "rgba(3, 79, 70, 0.85)" },
    { x: 0.15, y: 0.85, r: 0.55, color: "rgba(114, 50, 166, 0.55)" },
  ],
  pine: [
    { x: 0.22, y: 0.2, r: 0.68, color: "rgba(13, 114, 100, 0.8)" },
    { x: 0.8, y: 0.3, r: 0.58, color: "rgba(255, 169, 70, 0.45)" },
    { x: 0.62, y: 0.8, r: 0.7, color: "rgba(2, 46, 40, 0.92)" },
    { x: 0.12, y: 0.78, r: 0.52, color: "rgba(255, 108, 76, 0.38)" },
  ],
  sunset: [
    { x: 0.18, y: 0.28, r: 0.72, color: "rgba(255, 108, 76, 0.78)" },
    { x: 0.82, y: 0.24, r: 0.66, color: "rgba(114, 50, 166, 0.74)" },
    { x: 0.5, y: 0.72, r: 0.78, color: "rgba(20, 20, 20, 0.88)" },
    { x: 0.65, y: 0.48, r: 0.48, color: "rgba(255, 188, 242, 0.46)" },
  ],
  portrait: [
    { x: 0.35, y: 0.22, r: 0.65, color: "rgba(255, 152, 92, 0.55)" },
    { x: 0.76, y: 0.32, r: 0.6, color: "rgba(3, 79, 70, 0.8)" },
    { x: 0.48, y: 0.78, r: 0.72, color: "rgba(20, 20, 20, 0.94)" },
    { x: 0.14, y: 0.72, r: 0.52, color: "rgba(240, 214, 255, 0.28)" },
  ],
  "sunlit-portrait": [
    { x: 0.25, y: 0.18, r: 0.75, color: "rgba(35, 91, 126, 0.92)" },
    { x: 0.82, y: 0.25, r: 0.68, color: "rgba(56, 124, 163, 0.86)" },
    { x: 0.44, y: 0.42, r: 0.38, color: "rgba(92, 54, 34, 0.82)" },
    { x: 0.34, y: 0.84, r: 0.52, color: "rgba(232, 218, 192, 0.78)" },
    { x: 0.86, y: 0.78, r: 0.62, color: "rgba(158, 107, 59, 0.82)" },
    { x: 0.58, y: 0.95, r: 0.52, color: "rgba(28, 20, 14, 0.92)" },
  ],
  "workspace-amber": [
    { x: 0.76, y: 0.22, r: 0.78, color: "rgba(196, 125, 56, 0.88)" },
    { x: 0.42, y: 0.24, r: 0.68, color: "rgba(124, 68, 25, 0.9)" },
    { x: 0.16, y: 0.78, r: 0.65, color: "rgba(31, 110, 122, 0.85)" },
    { x: 0.78, y: 0.84, r: 0.66, color: "rgba(28, 22, 16, 0.92)" },
  ],
};

export function MeltCanvas({
  palette = "warm",
  className = "",
  animate = true,
}: MeltCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameId = 0;
    let t = 0;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = "#161B18";
      ctx.fillRect(0, 0, width, height);

      const blobs = PALETTES[palette];
      blobs.forEach((blob, idx) => {
        const dx = animate && !prefersReduced ? Math.sin(t * 0.7 + idx * 1.9) * 0.06 : 0;
        const dy = animate && !prefersReduced ? Math.cos(t * 0.55 + idx * 2.3) * 0.06 : 0;
        const cx = (blob.x + dx) * width;
        const cy = (blob.y + dy) * height;
        const radius = blob.r * Math.max(width, height);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, blob.color);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      if (animate && !prefersReduced) {
        t += 0.012;
        frameId = requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(240, Math.floor(rect.width * 0.5));
      canvas.height = Math.max(180, Math.floor(rect.height * 0.5));
      if (!animate || prefersReduced) {
        draw();
      }
    };

    resize();
    if (animate && !prefersReduced) {
      frameId = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
    };
  }, [palette, animate]);

  return (
    <canvas
      ref={canvasRef}
      className={`flow-melt-canvas pointer-events-none select-none w-full h-full object-cover ${className}`}
      aria-hidden="true"
    />
  );
}
