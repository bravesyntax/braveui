'use client';

import {
  cloneElement,
  isValidElement,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import { cn } from '../lib/cn.js';

export interface TooltipProps {
  /** The tip text, referenced with `aria-describedby` while visible. */
  content: ReactNode;
  /** The trigger — must be focusable (button or link) to be reachable by keyboard. */
  children: ReactNode;
  placement?: 'top' | 'bottom';
  className?: string;
}

/**
 * A hover/focus tip. The trigger keeps its own name; the tip is attached as a
 * description only while it is shown, so it never litters the accessibility
 * tree.
 */
export function Tooltip({
  content,
  children,
  placement = 'top',
  className,
}: TooltipProps) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = !dismissed && (focused || hovered);

  const child = isValidElement(children)
    ? (children as ReactElement<{ 'aria-describedby'?: string }>)
    : null;
  const trigger = child
    ? cloneElement(
        child,
        open
          ? {
              'aria-describedby': [child.props['aria-describedby'], id]
                .filter(Boolean)
                .join(' '),
            }
          : {},
      )
    : children;

  return (
    <span
      className={cn('braveui-tooltip', `braveui-tooltip--${placement}`, className)}
      onMouseEnter={() => { setDismissed(false); setHovered(true); }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setFocused(false);
          setDismissed(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setDismissed(true);
      }}
    >
      {trigger}
      <span
        role="tooltip"
        id={id}
        aria-hidden={open ? undefined : 'true'}
        className={cn('braveui-tooltip__bubble', !open && 'braveui-tooltip__bubble--hidden')}
      >
        {content}
      </span>
    </span>
  );
}
