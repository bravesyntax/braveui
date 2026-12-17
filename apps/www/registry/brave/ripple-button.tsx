"use client";

import { useState, type ButtonHTMLAttributes, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Colour of the ripple. */
  rippleColor?: string;
  /** Ripple duration in ms. */
  duration?: number;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export function RippleButton({
  rippleColor = "rgb(255 255 255 / 0.45)",
  duration = 600,
  className,
  children,
  onClick,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const ripple = { id: Date.now(), x: e.clientX - r.left - size / 2, y: e.clientY - r.top - size / 2, size };
    setRipples((rs) => [...rs, ripple]);
    setTimeout(() => setRipples((rs) => rs.filter((x) => x.id !== ripple.id)), duration);
    onClick?.(e);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground",
        "transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden
          className="pointer-events-none absolute animate-ripple rounded-full motion-reduce:hidden"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size, background: rippleColor, animationDuration: `${duration}ms` }}
        />
      ))}
    </button>
  );
}
