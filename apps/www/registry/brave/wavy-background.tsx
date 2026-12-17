"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface WavyBackgroundProps {
  children?: ReactNode;
  className?: string;
  /** Wave colours, drawn back to front. */
  colors?: string[];
  /** Line width of each wave in px. */
  waveWidth?: number;
  /** Blur applied to the waves in px. */
  blur?: number;
  speed?: "slow" | "fast";
  /** Opacity of the waves, 0–1. */
  opacity?: number;
}

/** Layered, flowing sine waves drawn on a canvas. Smooth, light and dependency-free. */
export function WavyBackground({
  children,
  className,
  colors = ["#34d399", "#22d3ee", "#818cf8", "#c084fc", "#2dd4bf"],
  waveWidth = 48,
  blur = 10,
  speed = "slow",
  opacity = 0.5,
}: WavyBackgroundProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = speed === "fast" ? 0.004 : 0.0018;
    let t = 0;
    let frame = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      w = canvas.width = r.width;
      h = canvas.height = r.height;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = opacity;
      colors.forEach((color, i) => {
        ctx.beginPath();
        ctx.lineWidth = waveWidth;
        ctx.strokeStyle = color;
        for (let x = 0; x <= w; x += 6) {
          const y =
            Math.sin(x * 0.0035 + t * (1 + i * 0.25) + i) * 55 +
            Math.sin(x * 0.0012 - t * 0.7 + i * 2) * 35 +
            h * 0.55;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
      if (!reduce) {
        t += step * 10;
        frame = requestAnimationFrame(draw);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas.parentElement!);
    resize();
    draw();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [colors, waveWidth, speed, opacity]);

  return (
    <div className={cn("relative flex min-h-[26rem] w-full items-center justify-center overflow-hidden bg-background", className)}>
      <canvas ref={ref} aria-hidden className="absolute inset-0" style={{ filter: `blur(${blur}px)` }} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
