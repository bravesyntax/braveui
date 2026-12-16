import { useId, type SVGProps } from "react";
import { cn } from "@/lib/utils";

export interface DotPatternProps extends SVGProps<SVGSVGElement> {
  /** Distance between dots in px. */
  gap?: number;
  /** Dot radius in px. */
  radius?: number;
  /** Fade the pattern out from the centre. */
  fade?: boolean;
}

export function DotPattern({ gap = 18, radius = 1, fade = true, className, ...props }: DotPatternProps) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-foreground/25",
        fade && "[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]",
        className,
      )}
      {...props}
    >
      <defs>
        <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse">
          <circle cx={gap / 2} cy={gap / 2} r={radius} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
