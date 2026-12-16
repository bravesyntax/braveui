"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface FlickeringGridProps {
  className?: string;
  /** Size of each square in px. */
  squareSize?: number;
  /** Gap between squares in px. */
  gap?: number;
  /** Chance per frame that a square changes, 0–1. */
  flickerChance?: number;
  /** Square colour. Any CSS colour; `currentColor` follows the text colour. */
  color?: string;
  /** Maximum square opacity, 0–1. */
  maxOpacity?: number;
}

/** A canvas grid of tiny squares that randomly flicker — a subtle, techy texture. */
export function FlickeringGrid({
  className,
  squareSize = 4,
  gap = 6,
  flickerChance = 0.3,
  color = "currentColor",
  maxOpacity = 0.3,
}: FlickeringGridProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cols = 0;
    let rows = 0;
    let cells = new Float32Array(0);
    let frame = 0;
    let last = 0;
    let fill = "#888";

    const setup = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      cols = Math.ceil(r.width / (squareSize + gap));
      rows = Math.ceil(r.height / (squareSize + gap));
      cells = new Float32Array(cols * rows).map(() => Math.random() * maxOpacity);
      fill = color === "currentColor" ? getComputedStyle(canvas).color : color;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = fill;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          ctx.globalAlpha = cells[i * rows + j]!;
          ctx.fillRect(i * (squareSize + gap) * dpr, j * (squareSize + gap) * dpr, squareSize * dpr, squareSize * dpr);
        }
      }
    };

    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      for (let k = 0; k < cells.length; k++) {
        if (Math.random() < flickerChance * dt) cells[k] = Math.random() * maxOpacity;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      setup();
      draw();
    });
    ro.observe(canvas);
    setup();
    draw();
    if (!reduce) frame = requestAnimationFrame((t) => ((last = t), tick(t)));
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [squareSize, gap, flickerChance, color, maxOpacity]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
