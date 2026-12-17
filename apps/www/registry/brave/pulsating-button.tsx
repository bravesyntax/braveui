import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface PulsatingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Colour of the pulse ring. */
  pulseColor?: string;
}

/** A button that gently pulses to draw attention — great for a single primary action. */
export function PulsatingButton({ pulseColor = "#34d399", className, children, style, ...props }: PulsatingButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex h-11 items-center justify-center rounded-xl bg-emerald-500 px-6 text-sm font-medium text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      style={{ "--pulse": pulseColor, ...style } as CSSProperties}
      {...props}
    >
      <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-[inherit] motion-reduce:animate-none" />
      <span className="relative">{children}</span>
    </button>
  );
}
