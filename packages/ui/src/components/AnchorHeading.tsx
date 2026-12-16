import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface AnchorHeadingProps {
  /** Target id the permalink points at; also the heading's own id. */
  id: string;
  children: ReactNode;
  /** Heading level. Defaults to 2. */
  level?: 2 | 3 | 4;
  /** Accessible label for the permalink, appended to the heading text. */
  permalinkLabel?: string;
  className?: string;
}

/**
 * A heading with a permalink. The link is part of the server-rendered markup —
 * no scroll listeners, no JavaScript — and stays hidden until it is hovered or
 * focused.
 */
export function AnchorHeading({
  id,
  children,
  level = 2,
  permalinkLabel = 'Permalink to this section',
  className,
}: AnchorHeadingProps) {
  const Heading = `h${level}` as 'h2' | 'h3' | 'h4';

  return (
    <Heading id={id} className={cn('braveui-anchor-heading', className)}>
      <span className="braveui-anchor-heading__text">{children}</span>
      <a
        href={`#${id}`}
        className="braveui-anchor-heading__link"
        aria-label={permalinkLabel}
      >
        <span aria-hidden="true">#</span>
      </a>
    </Heading>
  );
}
