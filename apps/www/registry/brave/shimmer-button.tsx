import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface ShimmerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Colour of the travelling shimmer. */
  shimmerColor?: string;
  /** Button background. */
  background?: string;
  /** Seconds for one trip of the shimmer around the border. */
  duration?: number;
  /** Corner radius, any CSS length. */
  radius?: string;
  /** Render as a link instead of a button. */
  href?: string;
}

export function ShimmerButton({
  shimmerColor = "#ffffff",
  background = "rgb(9 9 11)",
  duration = 3,
  radius = "9999px",
  href,
  className,
  style,
  children,
  ...props
}: ShimmerButtonProps) {
  const Comp = (href ? "a" : "button") as "button";
  return (
    <Comp
      {...(href ? { href } : { type: "button" as const })}
      className={cn(
        "group relative inline-flex h-11 cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap px-6 text-sm font-medium text-white",
        "[background:var(--bg)] [border-radius:var(--radius)]",
        "shadow-[0_0_0_1px_rgb(255_255_255/0.08)_inset] transition-transform duration-200 active:translate-y-px",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      style={
        {
          "--shimmer": shimmerColor,
          "--bg": background,
          "--radius": radius,
          "--speed": `${duration}s`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {/* rotating conic highlight, masked down to a 1px ring */}
      <span aria-hidden className="absolute inset-0 overflow-hidden [border-radius:var(--radius)]">
        <span className="absolute left-1/2 top-1/2 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow motion-reduce:animate-none [animation-duration:var(--speed)] [background:conic-gradient(from_0deg,transparent_0_300deg,var(--shimmer)_360deg)]" />
      </span>
      <span aria-hidden className="absolute inset-px [background:var(--bg)] [border-radius:var(--radius)]" />
      {/* soft inner glow on hover */}
      <span
        aria-hidden
        className="absolute inset-px opacity-0 shadow-[inset_0_-8px_16px_rgb(255_255_255/0.12)] transition-opacity duration-300 [border-radius:var(--radius)] group-hover:opacity-100"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Comp>
  );
}
