import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface PreviewProps {
  children: ReactNode;
  /** Small label above the frame, e.g. `Default`. */
  label?: ReactNode;
  /** Caption under the frame. */
  caption?: ReactNode;
  /** Render on a checkerboard so transparency is visible. */
  transparent?: boolean;
  /** Remove the frame's padding. */
  flush?: boolean;
  className?: string;
}

/** A framed stage for showing a live component next to its code. */
export function Preview({
  children,
  label,
  caption,
  transparent = false,
  flush = false,
  className,
}: PreviewProps) {
  return (
    <figure className={cn('braveui-preview', className)}>
      {label ? (
        <figcaption className="braveui-preview__label">{label}</figcaption>
      ) : null}
      <div
        className={cn(
          'braveui-preview__stage',
          transparent && 'braveui-preview__stage--transparent',
          flush && 'braveui-preview__stage--flush',
        )}
      >
        {children}
      </div>
      {caption ? <figcaption className="braveui-preview__caption">{caption}</figcaption> : null}
    </figure>
  );
}
