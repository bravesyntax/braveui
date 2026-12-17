"use client";

import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Colour of the light that follows the cursor. */
  spotlightColor?: string;
  /** Radius of the light in px. */
  size?: number;
}

export function SpotlightCard({
  spotlightColor = "rgb(34 197 94 / 0.18)",
  size = 320,
  className,
  style,
  children,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card p-6 text-card-foreground",
        className,
      )}
      style={{ "--spot": spotlightColor, "--size": `${size}px`, ...style } as CSSProperties}
      {...props}
    >
      {/* light that fills the card */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity motion-reduce:transition-none duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(var(--size) circle at var(--x) var(--y), var(--spot), transparent 70%)" }}
      />
      {/* brighter light on the border only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent opacity-0 transition-opacity motion-reduce:transition-none duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(calc(var(--size) / 1.5) circle at var(--x) var(--y), color-mix(in oklab, var(--spot) 100%, white 40%), transparent 70%) border-box",
          mask: "linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0) border-box",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
