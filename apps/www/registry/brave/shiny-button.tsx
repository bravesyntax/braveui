import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Common = { children: ReactNode; className?: string };
export type ShinyButtonProps = Common &
  (({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>));

const base =
  "group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-xl border bg-background px-6 text-sm font-medium text-foreground shadow-sm transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** A clean button with a glint of light that sweeps across it. */
export function ShinyButton({ children, className, ...props }: ShinyButtonProps) {
  const inner = (
    <>
      <span
        aria-hidden
        className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 animate-shiny bg-gradient-to-r from-transparent via-foreground/15 to-transparent motion-reduce:hidden"
      />
      <span className="relative flex items-center gap-2">{children}</span>
    </>
  );
  if ("href" in props && props.href) {
    return (
      <a className={cn(base, className)} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cn(base, className)} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  );
}
