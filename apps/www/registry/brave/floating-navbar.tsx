"use client";

import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FloatingNavItem {
  name: string;
  href: string;
  icon?: ReactNode;
}

export interface FloatingNavbarProps {
  items: FloatingNavItem[];
  className?: string;
  /** Optional element on the right, e.g. a CTA button. */
  action?: ReactNode;
  /** Keep it visible at all times instead of hiding on scroll down. */
  alwaysVisible?: boolean;
}

/** A pill navbar that hides when scrolling down and slides back in when scrolling up. */
export function FloatingNavbar({ items, className, action, alwaysVisible = false }: FloatingNavbarProps) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (y) => {
    if (alwaysVisible) return;
    const prev = scrollY.getPrevious() ?? 0;
    setVisible(y < 80 || y < prev);
  });

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible && (
          <motion.nav
            aria-label="Primary"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "fixed inset-x-0 top-5 z-50 mx-auto flex w-fit items-center gap-1 rounded-full border bg-background/80 py-1.5 pl-3 pr-1.5 shadow-lg backdrop-blur-xl",
              className,
            )}
          >
            {items.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {item.icon && <span className="sm:hidden">{item.icon}</span>}
                <span className={cn(item.icon && "hidden sm:inline")}>{item.name}</span>
              </a>
            ))}
            {action && <div className="ml-1">{action}</div>}
          </motion.nav>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
