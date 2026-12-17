import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface RetroGridProps {
  /** Perspective tilt of the floor in degrees. */
  angle?: number;
  /** Size of one grid cell in px. */
  cellSize?: number;
  /** Line colour, any CSS colour. Defaults to the foreground at low opacity. */
  lineColor?: string;
  className?: string;
}

export function RetroGrid({ angle = 65, cellSize = 60, lineColor, className }: RetroGridProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden [perspective:200px]", className)}
      style={{ "--grid-angle": `${angle}deg`, "--cell": `${cellSize}px` } as CSSProperties}
    >
      <div className="absolute inset-0 [transform:rotateX(var(--grid-angle))]">
        <div
          className="animate-retro-grid motion-reduce:animate-none [height:300vh] [inset:0%_0px] [margin-left:-200%] [transform-origin:100%_0_0] [width:600vw]"
          style={{
            backgroundImage: `linear-gradient(to right, ${lineColor ?? "color-mix(in oklab, var(--foreground) 25%, transparent)"} 1px, transparent 0), linear-gradient(to bottom, ${lineColor ?? "color-mix(in oklab, var(--foreground) 25%, transparent)"} 1px, transparent 0)`,
            backgroundRepeat: "repeat",
            backgroundSize: "var(--cell) var(--cell)",
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent to-90%" />
    </div>
  );
}
