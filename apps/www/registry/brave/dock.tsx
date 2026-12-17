"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, useRef, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";

interface DockContextValue {
  mouseX: MotionValue<number>;
  size: number;
  magnification: number;
  distance: number;
}

const DockContext = createContext<DockContextValue | null>(null);

export interface DockProps {
  children: ReactNode;
  className?: string;
  /** Resting icon size in px. */
  size?: number;
  /** Icon size in px directly under the cursor. */
  magnification?: number;
  /** Distance in px over which neighbours are magnified. */
  distance?: number;
}

export function Dock({ children, className, size = 40, magnification = 64, distance = 140 }: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();

  return (
    <DockContext.Provider value={{ mouseX, size, magnification: reduce ? size : magnification, distance }}>
      <motion.nav
        aria-label="Dock"
        onPointerMove={(e) => mouseX.set(e.clientX)}
        onPointerLeave={() => mouseX.set(Infinity)}
        className={cn(
          "mx-auto flex h-16 w-max items-end gap-3 rounded-2xl border bg-background/70 px-3 pb-3 backdrop-blur-md",
          className,
        )}
      >
        {children}
      </motion.nav>
    </DockContext.Provider>
  );
}

export interface DockItemProps {
  children: ReactNode;
  /** Accessible name and tooltip text. */
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function DockItem({ children, label, href, onClick, className }: DockItemProps) {
  const ctx = useContext(DockContext);
  if (!ctx) throw new Error("DockItem must be used inside <Dock>");
  const ref = useRef<HTMLElement>(null);

  const dist = useTransform(ctx.mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return x - r.x - r.width / 2;
  });
  const target = useTransform(dist, [-ctx.distance, 0, ctx.distance], [ctx.size, ctx.magnification, ctx.size]);
  const s = useSpring(target, { mass: 0.1, stiffness: 160, damping: 12 });

  const inner = (
    <>
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-0.5 text-xs text-popover-foreground opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
      </span>
    </>
  );
  const cls = cn(
    "group relative flex aspect-square items-center justify-center rounded-full bg-muted text-foreground [&_svg]:size-1/2",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    className,
  );

  return href ? (
    <motion.a ref={ref as Ref<HTMLAnchorElement>} href={href} aria-label={label} style={{ width: s }} className={cls}>
      {inner}
    </motion.a>
  ) : (
    <motion.button
      ref={ref as Ref<HTMLButtonElement>}
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{ width: s }}
      className={cls}
    >
      {inner}
    </motion.button>
  );
}
