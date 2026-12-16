import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightProps {
  className?: string;
  /** Colour of the light beam. */
  color?: string;
  /** Beam rotation in degrees. 0 points straight down. */
  angle?: number;
}

/**
 * A soft stage-light beam that fades and slides in on mount.
 * Place it inside a `relative overflow-hidden` container.
 */
export function Spotlight({ className, color = "rgb(255 255 255 / 0.22)", angle = -35 }: SpotlightProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute -top-40 left-0 z-[1] h-[150%] w-full", className)}
      style={{ "--beam": color, "--beam-angle": `${angle}deg` } as CSSProperties}
    >
      <div
        className="absolute left-[10%] top-0 h-full w-[45%] origin-top animate-spotlight opacity-0 motion-reduce:animate-none motion-reduce:opacity-100 blur-3xl"
        style={{
          transform: "rotate(var(--beam-angle))",
          background:
            "radial-gradient(50% 70% at 50% 0%, var(--beam) 0%, transparent 70%), conic-gradient(from 180deg at 50% 0%, transparent 160deg, var(--beam) 180deg, transparent 200deg)",
        }}
      />
    </div>
  );
}
