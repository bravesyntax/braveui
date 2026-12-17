"use client";

import { useRef, type InputHTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

export interface GlowInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Colour of the glow that follows the cursor. */
  glowColor?: string;
}

/** An input whose border lights up around the cursor and glows on focus. */
export function GlowInput({ glowColor = "#34d399", className, ...props }: GlowInputProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className="group relative rounded-xl p-px transition-shadow motion-reduce:transition-none focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--glow)_20%,transparent)]"
      style={
        {
          "--glow": glowColor,
          background:
            "radial-gradient(140px circle at var(--x, -200px) var(--y, -200px), var(--glow), transparent 70%), var(--border)",
        } as React.CSSProperties
      }
    >
      <input
        className={cn(
          "h-11 w-full rounded-[11px] bg-background px-4 text-sm outline-none placeholder:text-muted-foreground",
          className,
        )}
        {...props}
      />
    </div>
  );
}
