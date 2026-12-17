"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ParticlesProps {
  className?: string;
  /** Number of particles. */
  quantity?: number;
  /** How strongly particles drift away from the cursor (0 disables). */
  repel?: number;
  /** Particle colour. Defaults to the current text colour. */
  color?: string;
  /** Base particle size in px. */
  size?: number;
  /** Drift speed multiplier. */
  speed?: number;
}

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  targetAlpha: number;
  ox: number;
  oy: number;
}

export function Particles({
  className,
  quantity = 80,
  repel = 60,
  color,
  size = 1.2,
  speed = 0.25,
}: ParticlesProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let frame = 0;

    const fill = color ?? getComputedStyle(wrap).color;

    const spawn = (): Dot => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed,
      r: Math.random() * size + 0.4,
      alpha: 0,
      targetAlpha: Math.random() * 0.6 + 0.2,
      ox: 0,
      oy: 0,
    });

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: quantity }, spawn);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = fill;
      for (const d of dots) {
        if (!reduceMotion) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < -5) d.x = w + 5;
          if (d.x > w + 5) d.x = -5;
          if (d.y < -5) d.y = h + 5;
          if (d.y > h + 5) d.y = -5;
        }
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const push = repel > 0 && dist < repel * 2 ? (1 - dist / (repel * 2)) * repel * 0.35 : 0;
        d.ox += ((dist ? (dx / dist) * push : 0) - d.ox) * 0.1;
        d.oy += ((dist ? (dy / dist) * push : 0) - d.oy) * 0.1;
        d.alpha += (d.targetAlpha - d.alpha) * 0.02;
        ctx.globalAlpha = d.alpha;
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    window.addEventListener("pointermove", onMove);
    resize();
    draw();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [quantity, repel, color, size, speed]);

  return (
    <div ref={wrapRef} aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      <canvas ref={canvasRef} />
    </div>
  );
}
