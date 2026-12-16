import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface BorderBeamProps {
  className?: string;
  /** Seconds for one lap around the border. */
  duration?: number;
  /** Delay before the beam starts, in seconds. */
  delay?: number;
  /** Border thickness in px. */
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  /** Run the beam anti-clockwise. */
  reverse?: boolean;
}

/**
 * A light that travels around the border of its parent.
 * The parent needs `relative` and a border radius; the beam inherits the radius.
 */
export function BorderBeam({
  className,
  duration = 6,
  delay = 0,
  borderWidth = 1.5,
  colorFrom = "#22c55e",
  colorTo = "#06b6d4",
  reverse = false,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] [border:var(--bw)_solid_transparent]",
        className,
      )}
      style={
        {
          "--bw": `${borderWidth}px`,
          mask: "linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0) border-box",
        } as CSSProperties
      }
    >
      <div
        className="absolute inset-[-200%] m-auto aspect-square w-[50%] animate-spin-slow motion-reduce:animate-none"
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${-delay}s`,
          animationDirection: reverse ? "reverse" : "normal",
          background: `conic-gradient(from 0deg, transparent 0 75%, ${colorFrom} 88%, ${colorTo} 100%)`,
        }}
      />
    </div>
  );
}
