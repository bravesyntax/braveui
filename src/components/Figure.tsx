import type { ReactNode } from 'react';

import { cn } from '../lib/cn.js';

export interface FigureProps {
  src: string;
  /** Required — screenshots without alt text are unusable in a doc. */
  alt: string;
  caption?: ReactNode;
  /** Intrinsic dimensions, reserved to prevent layout shift. */
  width?: number;
  height?: number;
  /** `sizes` attribute for responsive `srcset` supplied by the caller. */
  sizes?: string;
  className?: string;
}

/** An image with its caption, loaded lazily and sized to avoid reflow. */
export function Figure({
  src,
  alt,
  caption,
  width,
  height,
  sizes,
  className,
}: FigureProps) {
  return (
    <figure className={cn('braveui-figure', className)}>
      <img
        src={src}
        alt={alt}
        {...(width !== undefined ? { width } : null)}
        {...(height !== undefined ? { height } : null)}
        {...(sizes !== undefined ? { sizes } : null)}
        loading="lazy"
        decoding="async"
        className="braveui-figure__img"
      />
      {caption ? (
        <figcaption className="braveui-figure__caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
