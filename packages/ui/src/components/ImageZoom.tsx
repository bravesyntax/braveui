'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../lib/cn.js';

export interface ImageZoomProps {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  zoomLabel?: string;
}

/** Click-to-zoom documentation image using the browser's native modal dialog. */
export function ImageZoom({
  src, alt, caption, width, height, sizes, className, zoomLabel,
}: ImageZoomProps) {
  const [open, setOpen] = useState(false);
  const dialogId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function closeDialog() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn('braveui-image-zoom__trigger', className)}
        aria-label={zoomLabel ?? `Enlarge image: ${alt}`}
        aria-controls={dialogId}
        onClick={() => setOpen(true)}
      >
        <img src={src} alt={alt} width={width} height={height} sizes={sizes} loading="lazy" />
        <span className="braveui-image-zoom__hint" aria-hidden="true">Click to enlarge</span>
      </button>
      <dialog
        ref={dialogRef}
        id={dialogId}
        className="braveui-image-zoom"
        aria-label={caption || alt || 'Enlarged image'}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
      >
        <button type="button" className="braveui-image-zoom__close" onClick={closeDialog} aria-label="Close enlarged image">
          Close
        </button>
        <figure>
          <img src={src} alt={alt} width={width} height={height} />
          {caption ? <figcaption>{caption}</figcaption> : null}
        </figure>
      </dialog>
    </>
  );
}
