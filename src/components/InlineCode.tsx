import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface InlineCodeProps {
  children: ReactNode;
  className?: string;
}

/** Styled inline `<code>` for names, paths and values inside prose. */
export function InlineCode({ children, className }: InlineCodeProps) {
  return <code className={cn('braveui-inline-code', className)}>{children}</code>;
}
