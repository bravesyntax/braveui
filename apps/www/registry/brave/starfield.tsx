"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface StarfieldProps {
  className?: string;
  /** Number of stars. */
  count?: number;
  /** Travel speed multiplier. */
  speed?: number;
  /** Star colour. */
  color?: string;
}

/** Stars flying towards the viewer — a warp-speed hero background on canvas. */
export function Starfield({ className, count = 400, speed = 1, color = "#ffffff" }: StarfieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    const stars = Array.from({ length: count }, () => ({ x: 0, y: 0, z: 0 }));
    const reset = (s: { x: number; y: number; z: number }, z = Math.random()) => {
      s.x = (Math.random() - 0.5) * 2;
      s.y = (Math.random() - 0.5) * 2;
      s.z = z;
    };
    stars.forEach((s) => reset(s));

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = r.width;
      h = canvas.height = r.height;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (const s of stars) {
        if (!reduce) {
          s.z -= 0.0025 * speed;
          if (s.z <= 0.01) reset(s, 1);
        }
        const k = 0.5 / s.z;
        const x = s.x * k * w * 0.5 + w / 2;
        const y = s.y * k * h * 0.5 + h / 2;
        if (x < 0 || x > w || y < 0 || y > h) {
          reset(s, 1);
          continue;
        }
        const size = (1 - s.z) * 2.2;
        ctx.globalAlpha = Math.min(1, (1 - s.z) * 1.4);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) frame = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas);
    resize();
    draw();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [count, speed, color]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
