import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BeamsBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  /** Number of falling light beams. */
  beams?: number;
  /** Beam colour. */
  color?: string;
}

// Deterministic pseudo-random so server and client render the same beams.
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Thin beams of light falling down vertical grid lines. Pure CSS. */
export function BeamsBackground({ beams = 10, color = "#34d399", className, children, ...props }: BeamsBackgroundProps) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_7%,transparent)_1px,transparent_1px)] bg-[size:64px_100%] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
      >
        {Array.from({ length: beams }, (_, i) => (
          <span
            key={i}
            className="absolute top-0 h-32 w-px animate-beam-drop motion-reduce:hidden"
            style={
              {
                left: `${Math.floor(rand(i, 1) * 24) * 64}px`,
                animationDelay: `${(rand(i, 2) * 6).toFixed(2)}s`,
                animationDuration: `${(3 + rand(i, 3) * 4).toFixed(2)}s`,
                background: `linear-gradient(to bottom, transparent, ${color})`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      {children}
    </div>
  );
}
