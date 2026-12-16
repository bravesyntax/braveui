import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export type TableCaption = Exclude<ReactNode, null | undefined | boolean>;

interface TableBaseProps {
  /** `thead` and `tbody` elements. */
  children: ReactNode;
  /** Visible caption; also names the table for screen readers. */
  caption?: ReactNode;
  /** Hide the caption visually while keeping it for screen readers. */
  hideCaption?: boolean;
  className?: string;
}

export type TableProps = TableBaseProps & (
  | { caption: TableCaption; label?: string }
  | { caption?: null | undefined; label: string }
);

/**
 * A data table in a horizontally scrollable region, so wide tables never
 * break the page layout on small screens.
 */
export function Table({
  children,
  caption,
  label,
  hideCaption = false,
  className,
}: TableProps) {
  const hasCaption = caption !== undefined && caption !== null && caption !== false;
  return (
    <div className={cn('braveui-table-wrap', className)}>
      <table
        className="braveui-table"
        aria-label={!hasCaption ? label : undefined}
      >
        {hasCaption ? (
          <caption className={cn('braveui-table__caption', hideCaption && 'braveui-sr-only')}>
            {caption}
          </caption>
        ) : null}
        {children}
      </table>
    </div>
  );
}
