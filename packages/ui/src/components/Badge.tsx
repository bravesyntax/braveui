import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export type BadgeVariant = 'neutral' | 'brand' | 'success' | 'warning' | 'danger';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

/** A compact status or category label. Sentence case by convention. */
export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span className={cn('braveui-badge', `braveui-badge--${variant}`, className)}>
      {children}
    </span>
  );
}
