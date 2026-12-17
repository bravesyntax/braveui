"use client";

import { useRef, type ButtonHTMLAttributes, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export interface ConfettiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Pieces of confetti per burst. */
  particleCount?: number;
  colors?: string[];
}

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  w: number;
  h: number;
  color: string;
  life: number;
}

/** Fires a burst of canvas confetti from the click point. No dependencies. */
export function ConfettiButton({
  particleCount = 80,
  colors = ["#34d399", "#22d3ee", "#a78bfa", "#f472b6", "#fbbf24"],
  className,
  children,
  onClick,
  ...props
}: ConfettiButtonProps) {
  const raf = useRef(0);

  const burst = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: "9999" });
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);

    const origin = { x: e.clientX || window.innerWidth / 2, y: e.clientY || window.innerHeight / 2 };
    const pieces: Piece[] = Array.from({ length: particleCount }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9;
      const speed = Math.random() * 9 + 6;
      return {
        x: origin.x,
        y: origin.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        w: Math.random() * 6 + 5,
        h: Math.random() * 4 + 3,
        color: colors[Math.floor(Math.random() * colors.length)]!,
        life: 1,
      };
    });

    cancelAnimationFrame(raf.current);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.vy += 0.28;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life -= 0.009;
        if (p.life <= 0) continue;
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (alive) raf.current = requestAnimationFrame(draw);
      else canvas.remove();
    };
    draw();
  };

  return (
    <button
      type="button"
      onClick={burst}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform active:scale-95",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
