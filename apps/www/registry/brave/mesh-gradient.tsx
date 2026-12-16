import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface MeshGradientProps extends HTMLAttributes<HTMLDivElement> {
  /** Four blob colours. */
  colors?: [string, string, string, string];
  /** Seconds for one drift cycle. */
  duration?: number;
  /** Add a subtle film-grain texture. */
  grain?: boolean;
}

/** Soft, slowly drifting colour blobs — a modern mesh gradient in pure CSS. */
export function MeshGradient({
  colors = ["#34d399", "#22d3ee", "#a78bfa", "#f472b6"],
  duration = 18,
  grain = true,
  className,
  children,
  style,
  ...props
}: MeshGradientProps) {
  const positions = ["left-[-10%] top-[-20%]", "right-[-10%] top-[-10%]", "bottom-[-25%] left-[10%]", "bottom-[-20%] right-[5%]"];
  return (
    <div className={cn("relative isolate overflow-hidden bg-background", className)} style={style} {...props}>
      <div aria-hidden className="absolute inset-0 -z-10">
        {colors.map((c, i) => (
          <div
            key={i}
            className={cn("absolute size-[60%] animate-mesh rounded-full opacity-60 blur-3xl motion-reduce:animate-none dark:opacity-45", positions[i])}
            style={{ background: c, animationDuration: `${duration}s`, animationDelay: `${-i * (duration / 4)}s` } as CSSProperties}
          />
        ))}
        {grain && (
          <svg className="absolute inset-0 size-full opacity-[0.15] mix-blend-overlay">
            <filter id="mesh-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#mesh-grain)" />
          </svg>
        )}
      </div>
      {children}
    </div>
  );
}
