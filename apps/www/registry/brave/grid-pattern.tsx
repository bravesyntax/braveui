import { useId, type SVGProps } from "react";
import { cn } from "@/lib/utils";

export interface GridPatternProps extends SVGProps<SVGSVGElement> {
  /** Cell width in px. */
  width?: number;
  /** Cell height in px. */
  height?: number;
  x?: number;
  y?: number;
  /** Dash pattern for the grid lines, e.g. "4 2". */
  strokeDasharray?: string;
  /** Cells to fill, as [column, row] pairs. */
  squares?: Array<[x: number, y: number]>;
}

export function GridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = "0",
  squares,
  className,
  ...props
}: GridPatternProps) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-foreground/5 stroke-foreground/15",
        className,
      )}
      {...props}
    >
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
          <path d={`M.5 ${height}V.5H${width}`} fill="none" strokeDasharray={strokeDasharray} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([sx, sy]) => (
            <rect
              key={`${sx}-${sy}`}
              strokeWidth="0"
              width={width - 1}
              height={height - 1}
              x={sx * width + 1}
              y={sy * height + 1}
            />
          ))}
        </svg>
      )}
    </svg>
  );
}
