import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface KbdProps {
  children: ReactNode;
  className?: string;
}

/** Renders a keyboard shortcut, e.g. `<Kbd>⌘</Kbd><Kbd>K</Kbd>`. */
export function Kbd({ children, className }: KbdProps) {
  return <kbd className={cn('braveui-kbd', className)}>{children}</kbd>;
}
