import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface RippleBackgroundProps {
  className?: string;
  /** Size of the innermost circle in px. */
  baseSize?: number;
  /** Number of rings. */
  rings?: number;
}

/** Concentric rings pulsing outwards from the centre — great behind a logo or CTA. */
export function RippleBackground({ className, baseSize = 180, rings = 8 }: RippleBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 select-none [mask-image:linear-gradient(to_bottom,white,transparent)]",
        className,
      )}
    >
      {Array.from({ length: rings }, (_, i) => {
        const size = baseSize + i * 70;
        return (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 animate-ripple-ring rounded-full border bg-foreground/[0.03] shadow-xl motion-reduce:animate-none"
            style={
              {
                width: size,
                height: size,
                opacity: 0.3 - i * 0.03,
                animationDelay: `${i * 0.06}s`,
                borderColor: `color-mix(in oklab, var(--foreground) ${Math.max(5, 25 - i * 3)}%, transparent)`,
                translate: "-50% -50%",
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
