import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface CardProps {
  title: ReactNode;
  description?: ReactNode;
  /** Optional leading glyph, rendered above the title. */
  icon?: ReactNode;
  /** Renders the whole card as a link. */
  href?: string;
  /** Open `href` in a new tab (adds `target` and `rel`). */
  external?: boolean;
  /** Row under the body, e.g. meta or actions. */
  footer?: ReactNode;
  /** Extra body content between description and footer. */
  children?: ReactNode;
  /** Heading element for the title. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/** A link or display card for grids of related pages. */
export function Card({
  title,
  description,
  icon,
  href,
  external = false,
  footer,
  children,
  headingLevel = 3,
  className,
}: CardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

  const body = (
    <>
      {icon ? (
        <span className="braveui-card__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <Heading className="braveui-card__title">{title}</Heading>
      {description ? <p className="braveui-card__description">{description}</p> : null}
      {children}
      {footer ? <div className="braveui-card__footer">{footer}</div> : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
        className={cn('braveui-card', 'braveui-card--link', className)}
      >
        {body}
      </a>
    );
  }

  return <div className={cn('braveui-card', className)}>{body}</div>;
}

export interface CardGridProps {
  children: ReactNode;
  className?: string;
}

/** An auto-fitting grid of cards: `repeat(auto-fill, minmax(16rem, 1fr))`. */
export function CardGrid({ children, className }: CardGridProps) {
  return <div className={cn('braveui-card-grid', className)}>{children}</div>;
}
